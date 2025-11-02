# Copilot Studio Terminal App# Copilot Studio Terminal App# Copilot Studio Terminal App



A simple Node.js terminal application that integrates with Microsoft Copilot Studio agents using the Direct Line API.



## FeaturesA simple Node.js terminal application that integrates with Microsoft Copilot Studio agents using the Direct Line API.



- 🤖 Interactive terminal chat with Copilot Studio agents

- 🔐 Simple authentication using Direct Line secret

- 💡 Support for suggested actions from the agent## FeaturesA simple Node.js terminal application that integrates with Microsoft Copilot Studio agents using the Direct Line API.

- 🎯 Simple command interface with help and exit commands

- 🌐 Direct connection to Copilot Studio agents via Direct Line API



## Prerequisites- 🤖 Interactive terminal chat with Copilot Studio agents



1. **Node.js** version 20 or higher- 🔐 Simple authentication using Direct Line secret

   ```bash

   node --version- 💡 Support for suggested actions from the agent## FeaturesA simple Node.js terminal application that integrates with Microsoft Bot Framework bots using the Direct Line API.A simple Node.js terminal application that integrates with Microsoft Copilot Studio using the `@microsoft/agents-copilotstudio-client` package.

   ```

- 🎯 Simple command interface with help and exit commands

2. **A Copilot Studio Agent**

   - An agent created in Microsoft Copilot Studio- 🌐 Direct connection to Copilot Studio agents via Direct Line API

   - Agent must be published and accessible



3. **Direct Line Secret**

   - Agent must have Web Channel Security configured in Copilot Studio## Prerequisites- 🤖 Interactive terminal chat with Copilot Studio agents



## Setup Instructions



### 1. Get Direct Line Secret from Copilot Studio1. **Node.js** version 20 or higher- 🔐 Simple authentication using Direct Line secret



1. Go to [Copilot Studio](https://copilotstudio.microsoft.com/)   ```bash

2. Select your agent

3. Navigate to **Settings** > **Security** > **Web Channel Security**   node --version- 💡 Support for suggested actions from the agent## Features## Features

4. Copy one of the **secret keys**

   ```

### 2. Configure the Application

- 🎯 Simple command interface with help and exit commands

1. Copy the environment template:

   ```bash2. **A Copilot Studio Agent**

   cp .env.template .env

   ```   - An agent created in Microsoft Copilot Studio- 🌐 Works with any Copilot Studio agent that supports Direct Line



2. Edit `.env` with your configuration:   - Agent must be published and accessible

   ```bash

   DIRECT_LINE_SECRET="your_direct_line_secret_here"

   DIRECT_LINE_BASE_URL="https://directline.botframework.com"

   USER_ID="dl_terminal_user"3. **Direct Line Secret**

   ```

   - Agent must have Web Channel Security configured in Copilot Studio## Prerequisites- 🤖 Interactive terminal chat with any Bot Framework bot- 🤖 Interactive terminal chat with your Copilot Studio agent

#### Configuration Options:



- **DIRECT_LINE_SECRET** (Required): Secret key from Copilot Studio Web Channel Security

- **DIRECT_LINE_BASE_URL** (Optional): API endpoint - use regional for better performance:## Setup Instructions

  - Global: `https://directline.botframework.com` (default)

  - Europe: `https://europe.directline.botframework.com`

  - India: `https://india.directline.botframework.com`

- **USER_ID** (Optional): Unique user identifier (auto-generated if not provided)### 1. Get Direct Line Secret from Copilot Studio1. **Node.js** version 20 or higher- 🔐 Simple authentication using Direct Line secret or token- 🔐 Secure authentication using Azure AD/Entra ID client credentials flow



## Installation and Usage



1. **Install dependencies:**1. Go to [Copilot Studio](https://copilotstudio.microsoft.com/)   ```bash

   ```bash

   npm install2. Select your agent

   ```

3. Navigate to **Settings** > **Security** > **Web Channel Security**   node --version- 💡 Support for suggested actions from the bot- 💡 Support for suggested actions from the agent

2. **Build the application:**

   ```bash4. Copy one of the **secret keys**

   npm run build

   ```   ```



3. **Start the application:**### 2. Configure the Application

   ```bash

   npm start- 🎯 Simple command interface with help and exit commands- 🎯 Simple command interface with help and exit commands

   ```

1. Copy the environment template:

4. **For development (build + start):**

   ```bash   ```bash2. **A Copilot Studio Agent** - You need:

   npm run dev

   ```   cp .env.template .env



## Usage   ```   - An agent created in Microsoft Copilot Studio- 🌐 Works with any bot that supports Direct Line channel- 🏢 App-only authentication (no user interaction required)



Once started, the application will:



1. Load configuration from your `.env` file2. Edit `.env` with your configuration:   - Access to the agent's security settings

2. Authenticate using Direct Line secret

3. Start a new conversation with your Copilot Studio agent   ```bash

4. Display any welcome messages and suggested actions

5. Enter an interactive chat session   DIRECT_LINE_SECRET="your_direct_line_secret_here"



### Available Commands   DIRECT_LINE_BASE_URL="https://directline.botframework.com"



- `help` - Show available commands   USER_ID="dl_terminal_user"3. **Direct Line Secret** - Your agent must have Web Channel Security configured

- `exit` - Exit the application

- Any other text will be sent to your Copilot Studio agent   ```



### Example Session## Prerequisites## Prerequisites



```#### Configuration Options:

🚀 Starting Direct Line Bot Terminal...

## Setup Instructions

Base URL: https://directline.botframework.com

User ID: dl_terminal_user- **DIRECT_LINE_SECRET** (Required): Secret key from Copilot Studio Web Channel Security

🚀 Starting conversation...

✅ Conversation started!- **DIRECT_LINE_BASE_URL** (Optional): API endpoint - use regional for better performance:



🎉 Connected to bot via Direct Line!  - Global: `https://directline.botframework.com` (default)

Conversation ID: abc123-def456-ghi789

  - Europe: `https://europe.directline.botframework.com`### 1. Get Direct Line Secret from Copilot Studio

Type "help" for available commands or "exit" to quit.

  - India: `https://india.directline.botframework.com`

🤖 Welcome message:

🤖 Hello! I'm here to help you. What can I do for you today?- **USER_ID** (Optional): Unique user identifier (auto-generated if not provided)1. **Node.js** version 20 or higher1. **Node.js** version 20 or higher



💡 Suggested actions:

  • Get started

  • Learn more## Installation and Usage1. Go to [Copilot Studio](https://copilotstudio.microsoft.com/)

  • Contact support



>>>: Hello

1. **Install dependencies:**2. Select your agent   ```bash   ```bash

🤖 Thinking...

   ```bash

🤖 Hi there! How can I assist you today?

   npm install3. Go to **Settings** > **Security** > **Web Channel Security**

>>>: exit

   ```

Goodbye! 👋

```4. Copy one of the **secret keys**   node --version   node --version



## Troubleshooting2. **Build the application:**



### Authentication Issues   ```bash



#### 401 Unauthorized   npm run build

- **Cause**: Invalid or expired Direct Line secret

- **Solution**:    ```### 2. Configure the Application   ```   ```

  1. Verify your Direct Line secret is correct

  2. Check Copilot Studio > Settings > Security > Web Channel Security

  3. Generate a new secret if the current one has expired

3. **Start the application:**

#### 403 Forbidden  

- **Cause**: Direct Line channel not enabled or insufficient permissions   ```bash

- **Solution**:

  1. Ensure Web Channel Security is configured in Copilot Studio   npm start1. Copy the environment template:

  2. Verify the secret has the required permissions

  3. Check if there are any regional restrictions   ```



### Connection Issues   ```bash



#### Agent Not Responding4. **For development (build + start):**

- **Cause**: Agent is not published or not accessible

- **Solution**:   ```bash   cp .env.template .env2. **A Bot Framework Bot** - You need either:2. **A Copilot Studio Agent** - You need either:

  1. Verify your Copilot Studio agent is properly published

  2. Check agent logs for any errors in Copilot Studio   npm run dev

  3. Test the agent using the built-in test chat in Copilot Studio first

   ```   ```

#### Regional Agent Issues

- **Cause**: Using global endpoint for a regional agent

- **Solution**: Update `DIRECT_LINE_BASE_URL` to match your agent's region:

  - Europe: `https://europe.directline.botframework.com`## Usage   - A bot created in Azure Bot Service, OR   - An agent created in Microsoft Copilot Studio, OR

  - India: `https://india.directline.botframework.com`



### Configuration Issues

Once started, the application will:2. Edit `.env` with your configuration:

- Ensure all required environment variables are set in your `.env` file

- Verify your Direct Line secret is not expired

- Check that your Copilot Studio agent has Web Channel Security enabled

1. Load configuration from your `.env` file   ```bash   - A Copilot Studio agent with Direct Line channel enabled, OR     - Access to an existing agent

### Build/Runtime Issues

2. Authenticate using Direct Line secret

- Ensure you're using Node.js 20 or higher

- Make sure all dependencies are installed with `npm install`3. Start a new conversation with your Copilot Studio agent   DIRECT_LINE_SECRET="your_direct_line_secret_here"

- Check that your `.env` file is properly configured

4. Display any welcome messages and suggested actions

## Project Structure

5. Enter an interactive chat session   DIRECT_LINE_BASE_URL="https://directline.botframework.com"   - Any other Bot Framework-compatible bot

```

repository-root/

├── src/

│   └── index.ts              # Main application entry point### Available Commands   USER_ID="dl_terminal_user"

├── dist/                     # Compiled JavaScript (generated)

├── package.json              # Project dependencies and scripts

├── tsconfig.json             # TypeScript configuration

├── .env.template             # Environment variables template- `help` - Show available commands   ```3. **Azure App Registration** - A Web Application Registration with:

├── .env                      # Your actual environment config (not committed)

└── README.md                 # This file- `exit` - Exit the application

```

- Any other text will be sent to your Copilot Studio agent

## How Direct Line API Works



This application uses the Direct Line API 3.0 to communicate with your Copilot Studio agent:

### Example Session#### Configuration Options:3. **Direct Line Channel** - Your bot must have the Direct Line channel configured with a secret key   - `CopilotStudio.Copilots.Invoke` API permission

1. **Authentication**: Uses a secret from Copilot Studio Web Channel Security

2. **Conversation**: Starts a new conversation and gets a conversation ID

3. **Messaging**: Sends user messages and polls for agent responses

4. **Activities**: Handles different types of activities (messages, suggested actions, etc.)```



### API Flow:🚀 Starting Direct Line Bot Terminal...

```

Terminal App → Direct Line API → Copilot Studio Agent- **DIRECT_LINE_SECRET** (Required): The secret key from Copilot Studio Web Channel Security   - A client secret configured in "Certificates & secrets"

     ↑                                    ↓

     ← Direct Line API ← Agent ResponseBase URL: https://directline.botframework.com

```

User ID: dl_terminal_user- **DIRECT_LINE_BASE_URL** (Optional): API endpoint. Use regional endpoints for better performance:

## Dependencies

🚀 Starting conversation...

- `axios` - HTTP client for Direct Line API calls

- `readline` - Built-in Node.js module for terminal input✅ Conversation started!  - Global: `https://directline.botframework.com` (default)## Setup Instructions



## Supported Agent Types



This application works with:🎉 Connected to bot via Direct Line!  - Europe: `https://europe.directline.botframework.com`



- ✅ Copilot Studio agents with Web Channel Security enabledConversation ID: abc123-def456-ghi789

- ✅ Azure Bot Service bots with Direct Line channel

- ✅ Bot Framework SDK bots (v4) with Direct Line support  - India: `https://india.directline.botframework.com`## Setup Instructions

- ✅ Custom bots implementing Bot Framework protocol

Type "help" for available commands or "exit" to quit.

## Security Considerations

- **USER_ID** (Optional): Unique identifier for the user (auto-generated if not provided)

- **Secrets**: Keep your Direct Line secret secure and don't commit it to version control

- **User IDs**: The application generates unique user IDs with the `dl_` prefix for security🤖 Welcome message:

- **Tokens**: The application uses secrets for simplicity, but consider tokens for production

- **Regional**: Use regional endpoints when possible to keep data within geographical boundaries🤖 Hello! I'm here to help you. What can I do for you today?### 1. Enable Direct Line Channel for Your Bot



## License



This project is licensed under the MIT License.💡 Suggested actions:## Installation and Usage



## Additional Resources  • Get started



- [Direct Line API Documentation](https://learn.microsoft.com/azure/bot-service/rest-api/bot-framework-rest-direct-line-3-0-api-reference)  • Learn more### 1. Create an Agent in Copilot Studio

- [Copilot Studio Documentation](https://learn.microsoft.com/microsoft-copilot-studio/)

- [Bot Framework Documentation](https://docs.microsoft.com/azure/bot-service/)  • Contact support

- [Copilot Studio](https://copilotstudio.microsoft.com/)
1. **Install dependencies:**

>>>: Hello

   ```bash#### For Azure Bot Service:

🤖 Thinking...

   npm install

🤖 Hi there! How can I assist you today?

   ```1. Go to [Azure Portal](https://portal.azure.com/)1. Go to [Copilot Studio](https://copilotstudio.microsoft.com/)

>>>: exit



Goodbye! 👋

```2. **Build the application:**2. Navigate to your Bot Service resource2. Create a new agent (or use an existing one)



## Troubleshooting   ```bash



### Authentication Issues   npm run build3. Go to **Channels** in the left menu3. Publish your agent



#### 401 Unauthorized   ```

- **Cause**: Invalid or expired Direct Line secret

- **Solution**: 4. Click on **Direct Line** channel4. Navigate to **Settings** > **Advanced** > **Metadata**

  1. Verify your Direct Line secret is correct

  2. Check Copilot Studio > Settings > Security > Web Channel Security3. **Start the application:**

  3. Generate a new secret if the current one has expired

   ```bash5. Create a new site or select existing one5. Copy the following values for later use:

#### 403 Forbidden  

- **Cause**: Direct Line channel not enabled or insufficient permissions   npm start

- **Solution**:

  1. Ensure Web Channel Security is configured in Copilot Studio   ```6. Copy the **Secret key** (you'll need this for configuration)   - **Schema name** (this will be your `agentIdentifier`)

  2. Verify the secret has the required permissions

  3. Check if there are any regional restrictions



### Connection Issues4. **For development (build + start):**   - **Environment Id**



#### Agent Not Responding   ```bash

- **Cause**: Agent is not published or not accessible

- **Solution**:   npm run dev#### For Copilot Studio:

  1. Verify your Copilot Studio agent is properly published

  2. Check agent logs for any errors in Copilot Studio   ```

  3. Test the agent using the built-in test chat in Copilot Studio first

1. Go to [Copilot Studio](https://copilotstudio.microsoft.com/)### 2. Create an App Registration in Azure

#### Regional Agent Issues

- **Cause**: Using global endpoint for a regional agent## Usage

- **Solution**: Update `DIRECT_LINE_BASE_URL` to match your agent's region:

  - Europe: `https://europe.directline.botframework.com`2. Select your agent

  - India: `https://india.directline.botframework.com`

Once started, the application will:

### Configuration Issues

3. Go to **Settings** > **Channels**1. Open the [Azure Portal](https://portal.azure.com/)

- Ensure all required environment variables are set in your `.env` file

- Verify your Direct Line secret is not expired1. Load configuration from your `.env` file

- Check that your Copilot Studio agent has Web Channel Security enabled

2. Authenticate using Direct Line secret4. Add or configure the **Direct Line** channel2. Navigate to **Azure Active Directory** (or **Microsoft Entra ID**)

### Build/Runtime Issues

3. Start a new conversation with your Copilot Studio agent

- Ensure you're using Node.js 20 or higher

- Make sure all dependencies are installed with `npm install`4. Display any welcome messages and suggested actions5. Copy the **Secret key**3. Go to **App registrations** > **New registration**

- Check that your `.env` file is properly configured

5. Enter an interactive chat session

## Project Structure

4. Configure the registration:

```

copilot-studio-terminal/### Available Commands

├── src/

│   └── index.ts              # Main application entry point### 2. Configure the Application   - **Name**: Give it a descriptive name (e.g., "Copilot Studio Terminal")

├── dist/                     # Compiled JavaScript (generated)

├── package.json              # Project dependencies and scripts- `help` - Show available commands

├── tsconfig.json             # TypeScript configuration

├── .env.template             # Environment variables template- `exit` - Exit the application   - **Supported account types**: "Accounts in this organizational directory only"

├── .env                      # Your actual environment config (not committed)

└── README.md                 # This file- Any other text will be sent to your Copilot Studio agent

```

1. Copy the environment template:   - **Platform**: Select "Web" (not Public client)

## How Direct Line API Works

### Example Session

This application uses the Direct Line API 3.0 to communicate with your Copilot Studio agent:

   ```bash   - **Redirect URI**: Leave this blank (not needed for client credentials flow)

1. **Authentication**: Uses a secret from Copilot Studio Web Channel Security

2. **Conversation**: Starts a new conversation and gets a conversation ID```

3. **Messaging**: Sends user messages and polls for agent responses

4. **Activities**: Handles different types of activities (messages, suggested actions, etc.)🚀 Starting Direct Line Bot Terminal...   cp .env.template .env5. Click **Register**



### API Flow:

```

Terminal App → Direct Line API → Copilot Studio AgentBase URL: https://directline.botframework.com   ```6. From the **Overview** page, copy:

     ↑                                    ↓

     ← Direct Line API ← Agent ResponseUser ID: dl_terminal_user

```

🚀 Starting conversation...   - **Application (client) ID**

## Dependencies

✅ Conversation started!

- `axios` - HTTP client for Direct Line API calls

- `readline` - Built-in Node.js module for terminal input2. Edit `.env` with your configuration:   - **Directory (tenant) ID**



## Supported Agent Types🎉 Connected to bot via Direct Line!



This application works with:Conversation ID: abc123-def456-ghi789   ```bash



- ✅ Copilot Studio agents with Web Channel Security enabled

- ✅ Azure Bot Service bots with Direct Line channel

- ✅ Bot Framework SDK bots (v4) with Direct Line supportType "help" for available commands or "exit" to quit.   DIRECT_LINE_SECRET="your_direct_line_secret_here"### 3. Create a Client Secret

- ✅ Custom bots implementing Bot Framework protocol



## Security Considerations

🤖 Welcome message:   DIRECT_LINE_BASE_URL="https://directline.botframework.com"

- **Secrets**: Keep your Direct Line secret secure and don't commit it to version control

- **User IDs**: The application generates unique user IDs with the `dl_` prefix for security🤖 Hello! I'm here to help you. What can I do for you today?

- **Tokens**: The application uses secrets for simplicity, but consider tokens for production

- **Regional**: Use regional endpoints when possible to keep data within geographical boundaries   USER_ID="dl_terminal_user"1. In your App Registration, go to **Certificates & secrets**



## License💡 Suggested actions:



This project is licensed under the MIT License.  • Get started   ```2. Click **New client secret**



## Additional Resources  • Learn more



- [Direct Line API Documentation](https://learn.microsoft.com/azure/bot-service/rest-api/bot-framework-rest-direct-line-3-0-api-reference)  • Contact support3. Add a description and set expiration as needed

- [Copilot Studio Documentation](https://learn.microsoft.com/microsoft-copilot-studio/)

- [Bot Framework Documentation](https://docs.microsoft.com/azure/bot-service/)

- [Copilot Studio](https://copilotstudio.microsoft.com/)
>>>: Hello#### Configuration Options:4. Click **Add**



🤖 Thinking...5. **Important**: Copy the secret **Value** immediately (you won't be able to see it again)



🤖 Hi there! How can I assist you today?- **DIRECT_LINE_SECRET** (Required): The secret key from your bot's Direct Line channel6. Store this value securely - you'll need it for the `appClientSecret` environment variable



>>>: exit- **DIRECT_LINE_BASE_URL** (Optional): API endpoint. Use regional endpoints for better performance:



Goodbye! 👋  - Global: `https://directline.botframework.com` (default)### 4. Configure API Permissions

```

  - Europe: `https://europe.directline.botframework.com`

## Troubleshooting

  - India: `https://india.directline.botframework.com`1. In your App Registration, go to **API permissions**

### Authentication Issues

- **USER_ID** (Optional): Unique identifier for the user (auto-generated if not provided)2. Click **Add a permission**

#### 401 Unauthorized

- **Cause**: Invalid or expired Direct Line secret3. Go to the **APIs my organization uses** tab

- **Solution**: 

  1. Verify your Direct Line secret is correct## Installation and Usage4. Search for **Power Platform API**

  2. Check Copilot Studio > Settings > Security > Web Channel Security

  3. Ensure the secret hasn't expired and generate a new one if needed   - If not found, see the troubleshooting section below



#### 403 Forbidden  1. **Install dependencies:**5. Select **Delegated permissions**

- **Cause**: Direct Line channel not enabled or insufficient permissions

- **Solution**:   ```bash6. Check **CopilotStudio** > **CopilotStudio.Copilots.Invoke**

  1. Ensure Web Channel Security is configured in Copilot Studio

  2. Verify the secret has the required permissions   npm install7. Click **Add permissions**

  3. Check if there are any regional restrictions

   ```8. (Optional) Click **Grant admin consent**

### Connection Issues



#### Agent Not Responding

- **Cause**: Agent is not published or not accessible2. **Build the application:**### 5. Configure the Application

- **Solution**:

  1. Verify your Copilot Studio agent is properly published   ```bash

  2. Check agent logs for any errors in Copilot Studio

  3. Test the agent using the built-in test chat in Copilot Studio first   npm run build1. Copy the environment template:



#### Regional Agent Issues   ```   ```bash

- **Cause**: Using global endpoint for a regional agent

- **Solution**: Update `DIRECT_LINE_BASE_URL` to match your agent's region:   cp .env.template .env

  - Europe: `https://europe.directline.botframework.com`

  - India: `https://india.directline.botframework.com`3. **Start the application:**   ```



### Configuration Issues   ```bash



- Ensure all required environment variables are set in your `.env` file   npm start2. Edit `.env` with your configuration:

- Verify your Direct Line secret is not expired

- Check that your Copilot Studio agent has Web Channel Security enabled   ```   ```bash



### Build/Runtime Issues   tenantId="your-tenant-id"



- Ensure you're using Node.js 20 or higher4. **For development (build + start):**   appClientId="your-app-client-id"

- Make sure all dependencies are installed with `npm install`

- Check that your `.env` file is properly configured   ```bash   appClientSecret="your-app-client-secret"



## Project Structure   npm run dev   environmentId="your-environment-id"



```   ```   agentIdentifier="your-agent-schema-name"

copilot-studio-terminal/

├── src/   ```

│   └── index.ts              # Main application entry point

├── dist/                     # Compiled JavaScript (generated)## Usage

├── package.json              # Project dependencies and scripts

├── tsconfig.json             # TypeScript configuration## Installation and Usage

├── .env.template             # Environment variables template

├── .env                      # Your actual environment config (not committed)Once started, the application will:

└── README.md                 # This file

```1. **Install dependencies:**



## How Direct Line API Works1. Load configuration from your `.env` file   ```bash



This application uses the Direct Line API 3.0 to communicate with your Copilot Studio agent:2. Authenticate using Direct Line secret   npm install



1. **Authentication**: Uses a secret from Copilot Studio Web Channel Security3. Start a new conversation with your bot   ```

2. **Conversation**: Starts a new conversation and gets a conversation ID

3. **Messaging**: Sends user messages and polls for agent responses4. Display any welcome messages and suggested actions

4. **Activities**: Handles different types of activities (messages, suggested actions, etc.)

5. Enter an interactive chat session2. **Build the application:**

### API Flow:

```   ```bash

Terminal App → Direct Line API → Copilot Studio Agent

     ↑                                    ↓### Available Commands   npm run build

     ← Direct Line API ← Agent Response

```   ```



## Dependencies- `help` - Show available commands



- `axios` - HTTP client for Direct Line API calls- `exit` - Exit the application3. **Start the application:**

- `readline` - Built-in Node.js module for terminal input

- Any other text will be sent to your bot   ```bash

## Supported Agent Types

   npm start

This application works with:

### Example Session   ```

- ✅ Copilot Studio agents with Web Channel Security enabled

- ✅ Azure Bot Service bots with Direct Line channel

- ✅ Bot Framework SDK bots (v4) with Direct Line support

- ✅ Custom bots implementing Bot Framework protocol```4. **For development (build + start):**



## Security Considerations🚀 Starting Direct Line Bot Terminal...   ```bash



- **Secrets**: Keep your Direct Line secret secure and don't commit it to version control   npm run dev

- **User IDs**: The application generates unique user IDs with the `dl_` prefix for security

- **Tokens**: The application uses secrets for simplicity, but consider tokens for productionBase URL: https://directline.botframework.com   ```

- **Regional**: Use regional endpoints when possible to keep data within geographical boundaries

User ID: dl_terminal_user

## License

🚀 Starting conversation...## Usage

This project is licensed under the MIT License.

✅ Conversation started!

## Additional Resources

Once started, the application will:

- [Direct Line API Documentation](https://learn.microsoft.com/azure/bot-service/rest-api/bot-framework-rest-direct-line-3-0-api-reference)

- [Copilot Studio Documentation](https://learn.microsoft.com/microsoft-copilot-studio/)🎉 Connected to bot via Direct Line!

- [Bot Framework Documentation](https://docs.microsoft.com/azure/bot-service/)

- [Copilot Studio](https://copilotstudio.microsoft.com/)Conversation ID: abc123-def456-ghi7891. Load configuration from your `.env` file

2. Authenticate using client credentials (app-only authentication)

Type "help" for available commands or "exit" to quit.3. Connect to your Copilot Studio agent

4. Display available commands and suggested actions

🤖 Welcome message:5. Enter an interactive chat session

🤖 Hello! I'm here to help you. What can I do for you today?

**Note**: This uses client credentials flow, so no user authentication or browser interaction is required.

💡 Suggested actions:

  • Get started### Available Commands

  • Learn more

  • Contact support- `help` - Show available commands

- `exit` - Exit the application

>>>: Hello- Any other text will be sent to your Copilot Studio agent



🤖 Thinking...### Example Session



🤖 Hi there! How can I assist you today?```

🚀 Starting Copilot Studio Terminal...

>>>: exit

� Configuring client credentials authentication...

Goodbye! 👋   Client ID: your-client-id

```   Tenant ID: your-tenant-id

� Acquiring token using client credentials...

## Troubleshooting✅ Authentication successful!



### Authentication IssuesCopilot Studio Client Version: 1.0.15

Connected with settings: {...}

#### 401 Unauthorized

- **Cause**: Invalid or expired Direct Line secret🎉 Connected to Copilot Studio!

- **Solution**: 

  1. Verify your Direct Line secret is correctType "help" for available commands or "exit" to quit.

  2. Check if the secret has expired and generate a new one

  3. Ensure the Direct Line channel is properly configured💡 Suggested actions to get started:

  • Hello

#### 403 Forbidden    • What can you help me with?

- **Cause**: Direct Line channel not enabled or insufficient permissions

- **Solution**:>>>: Hello

  1. Ensure Direct Line channel is enabled for your bot

  2. Verify the secret has the required permissions🤖 Thinking...

  3. Check if there are any regional restrictions

🤖 Hello! I'm your Copilot Studio assistant. How can I help you today?

### Connection Issues

💡 Suggested actions:

#### Bot Not Responding  • Tell me about the weather

- **Cause**: Bot is not deployed or not accessible  • Help me with my tasks

- **Solution**:

  1. Verify your bot is properly deployed and running>>>: exit

  2. Check bot logs for any errors

  3. Test the bot using Web Chat in Azure Portal firstGoodbye! 👋

```

#### Regional Bot Issues

- **Cause**: Using global endpoint for a regional bot## Troubleshooting

- **Solution**: Update `DIRECT_LINE_BASE_URL` to match your bot's region:

  - Europe: `https://europe.directline.botframework.com`### Power Platform API Not Found

  - India: `https://india.directline.botframework.com`

If you don't see "Power Platform API" in your organization's API list:

### Configuration Issues

1. Follow the instructions in [Power Platform API Authentication](https://learn.microsoft.com/power-platform/admin/programmability-authentication-v2#step-2-configure-api-permissions)

- Ensure all required environment variables are set in your `.env` file2. Complete Step 2 to add the Power Platform Admin API to your tenant

- Verify your Direct Line secret is not expired

- Check that your bot supports the Direct Line channel### Authentication Issues



### Build/Runtime Issues- The app uses client credentials flow (app-only authentication)

- Ensure your app registration is configured as a "Web" application (not Public client)

- Ensure you're using Node.js 20 or higher- Verify your client secret is correct and not expired

- Make sure all dependencies are installed with `npm install`- Check that your tenant ID and client ID are correct

- Check that your `.env` file is properly configured- Ensure the appClientSecret environment variable is set



## Project Structure### Configuration Issues



```- Make sure all environment variables are set in your `.env` file

copilot-studio-terminal/- Verify your Copilot Studio agent is published and accessible

├── src/- Check that API permissions are granted and admin consent is provided

│   └── index.ts              # Main application entry point

├── dist/                     # Compiled JavaScript (generated)### Build/Runtime Issues

├── package.json              # Project dependencies and scripts

├── tsconfig.json             # TypeScript configuration- Ensure you're using Node.js 20 or higher

├── .env.template             # Environment variables template- Make sure all environment variables are set in your `.env` file

├── .env                      # Your actual environment config (not committed)- Check that your Copilot Studio agent is published and accessible

└── README.md                 # This file

```## Project Structure



## How Direct Line API Works```

copilot-studio-terminal/

This application uses the Direct Line API 3.0 to communicate with your bot:├── src/

│   ├── index.ts              # Main application entry point

1. **Authentication**: Uses a secret or token to authenticate with Direct Line│   └── msalCachePlugin.ts    # Token caching implementation

2. **Conversation**: Starts a new conversation and gets a conversation ID├── dist/                     # Compiled JavaScript (generated)

3. **Messaging**: Sends user messages and polls for bot responses├── package.json              # Project dependencies and scripts

4. **Activities**: Handles different types of activities (messages, suggested actions, etc.)├── tsconfig.json             # TypeScript configuration

├── .env.template             # Environment variables template

### API Flow:├── .env                      # Your actual environment config (not committed)

```└── README.md                 # This file

Terminal App → Direct Line API → Your Bot```

     ↑                              ↓

     ← Direct Line API ← Bot Response## Dependencies

```

- `@microsoft/agents-copilotstudio-client` - Copilot Studio client SDK

## Dependencies- `@azure/msal-node` - Azure authentication library

- `open` - Cross-platform URL opener for authentication flow

- `axios` - HTTP client for Direct Line API calls

- `readline` - Built-in Node.js module for terminal input## License



## Supported Bot TypesThis project is licensed under the MIT License - see the Microsoft Agents repository for details.



This application works with any bot that supports the Direct Line channel:## Additional Resources



- ✅ Azure Bot Service bots- [Microsoft Agents Repository](https://github.com/microsoft/Agents)

- ✅ Copilot Studio agents - [Copilot Studio Documentation](https://docs.microsoft.com/power-virtual-agents/)

- ✅ Bot Framework SDK bots (v4)- [Azure App Registrations Guide](https://docs.microsoft.com/azure/active-directory/develop/quickstart-register-app)
- ✅ Custom bots implementing Bot Framework protocol

## Security Considerations

- **Secrets**: Keep your Direct Line secret secure and don't commit it to version control
- **User IDs**: The application generates unique user IDs with the `dl_` prefix for security
- **Tokens**: Consider using tokens instead of secrets for production applications
- **Regional**: Use regional endpoints when possible to keep data within geographical boundaries

## License

This project is licensed under the MIT License.

## Additional Resources

- [Direct Line API Documentation](https://learn.microsoft.com/azure/bot-service/rest-api/bot-framework-rest-direct-line-3-0-api-reference)
- [Bot Framework Documentation](https://docs.microsoft.com/azure/bot-service/)
- [Azure Bot Service](https://azure.microsoft.com/services/bot-services/)
- [Copilot Studio](https://copilotstudio.microsoft.com/)