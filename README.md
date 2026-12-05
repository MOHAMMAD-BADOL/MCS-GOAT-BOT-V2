<div align="center">

# 🐐 MCS GOAT BOT V2 - By MOHAMMAD BADOL

*A customized and powerful multi-purpose chatbot framework for Facebook Messenger*

![Node.js Version](https://img.shields.io/badge/Node.js-v18+-green?style=for-the-badge&logo=node.js)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)
![Package Version](https://img.shields.io/badge/Version-1.0.0-orange?style=for-the-badge)
![GitHub](https://img.shields.io/badge/GitHub-MOHAMMAD--BADOL-181717?style=for-the-badge&logo=github&logoColor=white)

**Enhanced Facebook Messenger Bot** - Modified and maintained by **MOHAMMAD BADOL**

[![GitHub](https://img.shields.io/badge/GitHub-MOHAMMAD--BADOL-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MOHAMMAD-BADOL)

---

</div>

## 📖 Table of Contents

- [Features](#-features)
- [Command Structure](#-command-structure)
- [Configuration Guide](#-configuration-guide)
- [Installation & Setup](#-installation--setup)
- [Premium System](#-premium-system)
- [Advanced Features](#-advanced-features)
- [Dashboard](#-dashboard)
- [AI Command (MCSAI)](#-ai-command-mcsai)
- [Essential Commands](#-essential-commands)
- [License](#-license)

---

## 🚀 Features

- **Modular Command System** - Easy to add/remove commands
- **Premium System** - Advanced premium user management
- **Fast and Scalable** - Optimized bot core for high performance
- **Auto-restart and Watchdog** - Self-healing capabilities
- **MongoDB/SQLite Support** - Flexible database options
- **Dynamic Command Loader** - Hot-reload commands without restart
- **Thread Approval System** - Control bot access to groups
- **Anti-React System** - Advanced message management
- **Real-time Dashboard** - Live monitoring with WebSocket
- **Easy Deployment** - Works on Replit, Render, VPS & local
- **Multi-account Support** - Primary / secondary account switching
- **Bot Logging System** - Comprehensive logging configuration
- **Prefix Management** - Global and per-thread prefix control
- **Bio Update System** - Automatic bio updates
- **Startup Notifications** - Configurable startup messages
- **Animated System Dashboard** - GIF status (`/sysgif`, `/sysgif2`, `/sysgif3`)
- **Banking & Casino Games** - Wallet, slots, and more
- **E2EE Support** - End-to-end encrypted messaging support

---

## 📝 Command Structure

Every command follows a standardized structure for consistency and ease of development:

### Command Configuration

```javascript
module.exports = {
  config: {
    name: "commandname",           // Command name (lowercase)
    aliases: ["alias1", "alias2"], // Alternative names
    version: "1.0.0",              // Command version
    author: "MOHAMMAD BADOL",      // Author name
    countDown: 5,                  // Cooldown in seconds
    role: 0,                       // 0: Everyone, 1: Group Admin, 2: Bot Admin
    premium: false,                // true: Premium only, false: Everyone
    usePrefix: true,               // true: Requires prefix, false: No prefix needed
    description: "Command description",
    category: "category name",
    guide: "{pn} <usage guide>"    // Usage instructions
  },

  langs: {
    en: {
      success: "Command executed successfully!",
      error: "An error occurred!"
    }
  },

  onStart: async function({ message, args, event, api, getLang }) {
    // Main command logic
    message.reply(getLang("success"));
  },

  onReply: async function({ message, Reply, event, api }) {
    // Handle user replies to bot messages
  },

  onChat: async function({ message, event, args }) {
    // Listen to all messages (without prefix)
  },

  onReaction: async function({ message, Reaction, event, api }) {
    // Handle reactions to bot messages
  }
};
```

### Available Functions

- **`message.reply(text)`** - Reply to user messages
- **`message.send(text, threadID)`** - Send message to specific thread
- **`message.unsend(messageID)`** - Unsend a message
- **`message.reaction(emoji, messageID)`** - React to a message
- **`api.sendMessage()`** - Direct API message sending
- **`getLang(key, ...args)`** - Get localized text
- **`usersData.get(userID)`** - Get user data
- **`threadsData.get(threadID)`** - Get thread data

---

## ⚙️ Configuration Guide

### Global Prefix System

Configure prefix usage in `config.json`:

```json
{
  "prefix": "/",
  "usePrefix": {
    "enable": true,
    "adminUsePrefix": {
      "enable": true,
      "specificUids": []
    }
  }
}
```

**Options:**
- `usePrefix.enable: true` - All users must use prefix
- `usePrefix.enable: false` - No prefix required globally
- `adminUsePrefix.enable: true` - Admins must use prefix
- `adminUsePrefix.enable: false` - Admins don't need prefix

### Bot Account Configuration

Login credentials are set in `config.json`:

```json
{
  "botAccount": {
    "email": "your_email@example.com",
    "password": "your_password",
    "twoFactorCode": "",
    "userAgent": "Mozilla/5.0...",
    "autoUseWhenEmpty": true
  }
}
```

**Note:** If `account.txt` is empty, the bot can use credentials from `config.json` to fetch cookies. You can also paste cookie array JSON directly into `account.txt`.

### Admin Setup

```json
{
  "adminBot": ["YOUR_FACEBOOK_UID"],
  "nickNameBot": "MCS | BOT"
}
```

---

## 🔧 Installation & Setup

### 🖥 Local / VPS Setup

1. **Clone the repository**:
```bash
git clone https://github.com/MOHAMMAD-BADOL/MCS-GOAT-BOT-V2.git
cd MCS-GOAT-BOT-V2
```

2. **Install dependencies**:
```bash
npm install
```

3. **Configure the bot**:
   - Set your **Admin UID** in `config.json` → `adminBot` array
   - Add your **Facebook cookies** in `account.txt` (JSON array format)
   - Or set email/password in `config.json` → `botAccount`

4. **Start the bot**:
```bash
node Goat.js
```
or
```bash
npm start
```

### 🌐 Deploy on Replit / Render

1. Import the GitHub repository
2. Configure `config.json` and `account.txt`
3. Run:
```bash
npm install
node Goat.js
```

---

## 💎 Premium System

The bot includes a premium user management system.

### How Premium Works

**For Users:**
- Request premium access: `/premium request <message>`

**For Admins:**
- Add premium: `/premium add <uid/@mention>`
- Remove premium: `/premium remove <uid/@mention>`
- View premium users: `/premium list`
- Check pending requests: `/premium pending`

### Creating Premium Commands

```javascript
module.exports = {
  config: {
    name: "premiumcommand",
    premium: true,
    role: 0,
    author: "MOHAMMAD BADOL"
  },

  onStart: async function({ message }) {
    message.reply("🌟 This is a premium feature!");
  }
};
```

---

## 🎯 Advanced Features

### Thread Approval System

Control which groups can use your bot:

```json
{
  "threadApproval": {
    "enable": true,
    "adminNotificationThreads": ["thread_id"],
    "autoApproveExisting": true,
    "sendNotifications": true,
    "sendThreadMessage": true,
    "autoApprovedThreads": []
  }
}
```

### Bot Logging System

```json
{
  "botLogging": {
    "enable": true,
    "sendToThreads": true,
    "logThreadIds": ["thread_id"],
    "sendToAdmins": false,
    "logBotAdded": false,
    "logBotKicked": true
  }
}
```

### Anti-React System

Admin-only message management through reactions:

```json
{
  "antiReact": {
    "enable": true,
    "reactByUnsend": {
      "enable": true,
      "emojis": ["👍"]
    },
    "reactByRemove": {
      "enable": true,
      "emoji": "⚠"
    },
    "onlyAdminBot": true
  }
}
```

### Bio Update System

```json
{
  "bioUpdate": {
    "enable": true,
    "bioText": "MCS GOAT BOT V2 - Online",
    "updateOnce": true
  }
}
```

### Startup Notifications

```json
{
  "botStartupNotification": {
    "enable": true,
    "sendToThreads": {
      "enable": true,
      "threadIds": ["thread_id"]
    },
    "sendToAdmin": {
      "enable": false,
      "adminId": ""
    },
    "message": "🤖 MCS-BOT is online and ready!"
  }
}
```

### Multi Account (Two ID Mode)

```json
{
  "twoIdMode": {
    "enable": false,
    "secondaryAccount": {
      "email": "",
      "password": "",
      "twoFactorCode": ""
    },
    "autoSwitchOnError": true
  }
}
```

---

## 📊 Dashboard

Access the web dashboard:

```json
{
  "dashBoard": {
    "enable": true,
    "port": 3021,
    "passwordProtection": {
      "enable": true,
      "password": "your_secure_password"
    }
  }
}
```

Open: `http://localhost:3021`

**Features:**
- Real-time statistics
- User management
- Premium user control
- Thread management
- Command analytics
- System monitoring

---

## 🤖 AI Command (MCSAI)

Advanced AI assistant with multi-provider support (OpenRouter, Groq, Cloudflare free tier).

### Setup

In `config.json` → `stai` section:

```json
{
  "stai": {
    "enable": true,
    "provider": "openrouter",
    "openrouter": {
      "apiKey": "YOUR_KEY",
      "model": "google/gemini-2.5-flash"
    },
    "groq": {
      "apiKey": "",
      "model": "qwen/qwen3-32b"
    },
    "stfree": {
      "model": "@cf/openai/gpt-oss-120b",
      "accountId": "",
      "apiToken": ""
    }
  }
}
```

### Usage

```bash
/stai <your prompt>
/stai -provider openrouter
/stai -provider groq
/stai -provider stfree
/stai -clear
```

---

## 📋 Essential Commands

| Command | Description | Access |
|---------|-------------|---------|
| `/help` | View all commands | All Users |
| `/status` | Bot status info | All Users |
| `/sysgif` | Animated system dashboard | All Users |
| `/bank` | Banking operations | All Users |
| `/profile` | User profile info | All Users |
| `/premium request` | Request premium | All Users |
| `/premium add` | Add premium user | Bot Admin |
| `/threadapprove` | Manage thread approval | Bot Admin |
| `/botlog` | Configure bot logging | Bot Admin |
| `/stai` | AI assistant | Bot Admin |
| `/restart` | Restart bot | Bot Admin |

---

## ⚠️ Important Notes

- This bot uses an **unofficial Facebook Chat API**. Account lock/ban risk exists.
- Always use a **clone / secondary Facebook account**.
- Never share your `account.txt` or cookies publicly.
- Keep Node.js **v18+** installed.

---

## 🔄 Updates

When a new version is published on this repository, update your local files and restart the bot:

```bash
git pull
npm install
node Goat.js
```

---

## 📄 License

This project is licensed under the **MIT License**.

```
Copyright (c) 2026 MOHAMMAD BADOL
```

You are free to use, modify, and distribute this software under the terms of the MIT License.

---

## ❤️ Credits

**MCS GOAT BOT V2** by **MOHAMMAD BADOL**

GitHub: [MOHAMMAD-BADOL/MCS-GOAT-BOT-V2](https://github.com/MOHAMMAD-BADOL/MCS-GOAT-BOT-V2)

---

<div align="center">

**Happy Botting! 🤖✨**

*Made with ❤️ by MOHAMMAD BADOL*

</div>
