/**
 * Copyright (c) Microsoft Corporation. All rights reserved.
 * Licensed under the MIT License.
 */

import axios, { AxiosResponse } from 'axios'
import readline from 'readline'

// Direct Line API types
interface DirectLineToken {
  conversationId: string
  token: string
  expires_in: number
}

interface DirectLineConversation {
  conversationId: string
  eTag?: string
  expires_in?: number
  referenceGrammarId?: string
  streamUrl?: string
  token: string
}

interface DirectLineActivity {
  id?: string
  type: string
  from: {
    id: string
    name?: string
  }
  text?: string
  timestamp?: string
  channelId?: string
  conversation?: {
    id: string
  }
  suggestedActions?: {
    actions: Array<{
      type: string
      value: string
      title?: string
    }>
  }
}

interface DirectLineActivitySet {
  activities: DirectLineActivity[]
  watermark: string
}

interface DirectLineConfig {
  secret: string
  baseUrl: string
  userId: string
}

/**
 * Load Direct Line configuration from environment variables
 */
function loadDirectLineConfig(): DirectLineConfig {
  const secret = process.env.DIRECT_LINE_SECRET
  const baseUrl = process.env.DIRECT_LINE_BASE_URL || 'https://directline.botframework.com'
  const userId = process.env.USER_ID || `dl_${Date.now()}`
  
  if (!secret) {
    throw new Error('DIRECT_LINE_SECRET environment variable is required. Get this from Copilot Studio > Settings > Security > Web Channel Security.')
  }
  
  return { secret, baseUrl, userId }
}

/**
 * Generate a Direct Line token for a conversation
 */
async function generateToken(config: DirectLineConfig): Promise<DirectLineToken> {
  console.log('🔑 Generating Direct Line token...')
  
  try {
    const response: AxiosResponse<DirectLineToken> = await axios.post(
      `${config.baseUrl}/v3/directline/tokens/generate`,
      {
        user: {
          id: config.userId,
          name: 'Terminal User'
        }
      },
      {
        headers: {
          'Authorization': `Bearer ${config.secret}`,
          'Content-Type': 'application/json'
        }
      }
    )
    
    console.log('✅ Token generated successfully!')
    return response.data
    
  } catch (error: any) {
    console.error('❌ Failed to generate token:', error.response?.data || error.message)
    
    if (error.response?.status === 401) {
      console.error('\n🔧 Authentication failed - possible issues:')
      console.error('   1. Invalid Direct Line secret')
      console.error('   2. Secret may be expired or revoked')
      console.error('   3. Check Copilot Studio > Settings > Security > Web Channel Security')
    } else if (error.response?.status === 403) {
      console.error('\n🔧 Forbidden - possible issues:')
      console.error('   1. Direct Line channel not enabled for your Copilot Studio agent')
      console.error('   2. Secret doesn\'t have the required permissions')
    }
    
    throw error
  }
}

/**
 * Start a new conversation
 */
async function startConversation(config: DirectLineConfig): Promise<DirectLineConversation> {
  console.log('� Starting conversation...')
  
  try {
    const response: AxiosResponse<DirectLineConversation> = await axios.post(
      `${config.baseUrl}/v3/directline/conversations`,
      {
        user: {
          id: config.userId,
          name: 'Terminal User'
        }
      },
      {
        headers: {
          'Authorization': `Bearer ${config.secret}`,
          'Content-Type': 'application/json'
        }
      }
    )
    
    console.log('✅ Conversation started!')
    return response.data
    
  } catch (error: any) {
    console.error('❌ Failed to start conversation:', error.response?.data || error.message)
    throw error
  }
}

/**
 * Send a message to the bot
 */
async function sendMessage(config: DirectLineConfig, conversationId: string, token: string, text: string): Promise<void> {
  const activity: DirectLineActivity = {
    type: 'message',
    from: {
      id: config.userId,
      name: 'Terminal User'
    },
    text: text,
    timestamp: new Date().toISOString()
  }
  
  try {
    await axios.post(
      `${config.baseUrl}/v3/directline/conversations/${conversationId}/activities`,
      activity,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }
    )
    
  } catch (error: any) {
    console.error('❌ Failed to send message:', error.response?.data || error.message)
    throw error
  }
}

/**
 * Get activities from the conversation
 */
async function getActivities(config: DirectLineConfig, conversationId: string, token: string, watermark?: string): Promise<DirectLineActivitySet> {
  try {
    const url = watermark 
      ? `${config.baseUrl}/v3/directline/conversations/${conversationId}/activities?watermark=${watermark}`
      : `${config.baseUrl}/v3/directline/conversations/${conversationId}/activities`
    
    const response: AxiosResponse<DirectLineActivitySet> = await axios.get(url, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
    
    return response.data
    
  } catch (error: any) {
    console.error('❌ Failed to get activities:', error.response?.data || error.message)
    throw error
  }
}

/**
 * Poll for new messages from the bot
 */
async function pollForMessages(config: DirectLineConfig, conversationId: string, token: string, watermark: string, userId: string): Promise<string> {
  let currentWatermark = watermark
  let attempts = 0
  const maxAttempts = 30 // 30 seconds timeout
  
  while (attempts < maxAttempts) {
    try {
      const activitySet = await getActivities(config, conversationId, token, currentWatermark)
      
      // Filter activities to only show bot responses (not user messages)
      const botActivities = activitySet.activities.filter(activity => 
        activity.from.id !== userId && 
        activity.type === 'message' && 
        activity.text
      )
      
      if (botActivities.length > 0) {
        // Display bot responses
        botActivities.forEach(activity => {
          console.log(`\n🤖 ${activity.text}`)
          
          // Display suggested actions if available
          if (activity.suggestedActions?.actions && activity.suggestedActions.actions.length > 0) {
            console.log('\n💡 Suggested actions:')
            activity.suggestedActions.actions.forEach(action => 
              console.log(`  • ${action.value}`)
            )
          }
        })
        
        return activitySet.watermark
      }
      
      currentWatermark = activitySet.watermark
      
      // Wait 1 second before polling again
      await new Promise(resolve => setTimeout(resolve, 1000))
      attempts++
      
    } catch (error) {
      console.error('Error polling for messages:', error)
      break
    }
  }
  
  return currentWatermark
}

/**
 * Main conversation loop
 */
const askQuestion = async (config: DirectLineConfig, conversationId: string, token: string, watermark: string): Promise<void> => {
  rl.question('\n>>>: ', async (answer: string) => {
    if (answer.toLowerCase() === 'exit') {
      console.log('\nGoodbye! 👋')
      rl.close()
      return
    } else if (answer.toLowerCase() === 'help') {
      console.log(`
Available commands:
  help  - Show this help message
  exit  - Exit the application
  
Type your message to chat with the bot.
`)
    } else if (answer.length > 0) {
      try {
        console.log('\n🤖 Thinking...')
        
        // Send message to bot
        await sendMessage(config, conversationId, token, answer)
        
        // Poll for bot response
        const newWatermark = await pollForMessages(config, conversationId, token, watermark, config.userId)
        
        await askQuestion(config, conversationId, token, newWatermark)
        return
        
      } catch (error) {
        console.error('\n❌ Error sending message:', error)
      }
    }
    
    await askQuestion(config, conversationId, token, watermark)
  })
}

// Create readline interface for user input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

/**
 * Main application entry point
 */
const main = async () => {
  try {
    // Check for command line arguments
    const args = process.argv.slice(2)
    
    if (args.includes('--help')) {
      console.log(`
Direct Line Bot Terminal App

Usage:
  npm start              Start the application with Direct Line authentication
  npm start -- --help   Show this help message

Environment Variables:
  DIRECT_LINE_SECRET     Required: Direct Line secret from Copilot Studio
  DIRECT_LINE_BASE_URL   Optional: Direct Line API base URL (default: https://directline.botframework.com)
  USER_ID               Optional: User ID for the conversation (default: auto-generated)

Setup:
  1. Go to Copilot Studio > Your Agent
  2. Navigate to Settings > Security > Web Channel Security
  3. Copy one of the secret keys
  4. Set DIRECT_LINE_SECRET environment variable with this secret
`)
      process.exit(0)
    }

    console.log('🚀 Starting Direct Line Bot Terminal...\n')
    
    const config = loadDirectLineConfig()
    console.log(`Base URL: ${config.baseUrl}`)
    console.log(`User ID: ${config.userId}`)
    
    // Option 1: Use secret directly (simpler)
    const conversation = await startConversation(config)
    
    console.log('\n🎉 Connected to bot via Direct Line!')
    console.log(`Conversation ID: ${conversation.conversationId}`)
    console.log('\nType "help" for available commands or "exit" to quit.')
    
    // Get initial activities to see if there's a welcome message
    const initialActivities = await getActivities(config, conversation.conversationId, conversation.token)
    let watermark = initialActivities.watermark
    
    // Display any initial bot messages
    const initialBotMessages = initialActivities.activities.filter(activity => 
      activity.from.id !== config.userId && 
      activity.type === 'message' && 
      activity.text
    )
    
    if (initialBotMessages.length > 0) {
      console.log('\n🤖 Welcome message:')
      initialBotMessages.forEach(activity => {
        console.log(`🤖 ${activity.text}`)
        
        if (activity.suggestedActions?.actions && activity.suggestedActions.actions.length > 0) {
          console.log('\n💡 Suggested actions:')
          activity.suggestedActions.actions.forEach(action => 
            console.log(`  • ${action.value}`)
          )
        }
      })
    }
    
    await askQuestion(config, conversation.conversationId, conversation.token, watermark)
    
  } catch (error) {
    console.error('❌ Failed to start application:', error)
    console.log('\n💡 Setup instructions:')
    console.log('   1. Go to Copilot Studio > Your Agent')
    console.log('   2. Navigate to Settings > Security > Web Channel Security')
    console.log('   3. Copy one of the secret keys')
    console.log('   4. Set DIRECT_LINE_SECRET environment variable with this secret')
    console.log('   5. Ensure your agent is properly published and accessible')
    process.exit(1)
  }
}

main().catch(e => {
  console.error('❌ Unhandled error:', e)
  process.exit(1)
})