# Discord Webhook Utility

A **simple and lightweight utility class** to send messages and embeds to **Discord Webhooks** using **JavaScript or TypeScript**.
Compatible with **Node.js** and **React** projects (JS, TS, JSX, TSX).

## ✨ Features

* Send simple messages (`content`).
* Customize webhook username and avatar.
* Full support for **embeds**: title, description, color, author, images, fields, footer, and timestamp.
* Includes a list of predefined colors (`Colors`).
* Fluent API with **chainable methods**.
* Works in **JavaScript** and **TypeScript** (includes typings).

---

## 📦 Installation

Since it’s not published on npm, simply copy the `DiscordWebhook.ts` (or `.js`) file from this repository into your project.

```bash
# Clone the repo
git clone https://github.com/InsiderAnh/discord-webhook.git

# Or just copy the class into your project
```

---

## 🚀 Basic Usage

### JavaScript / TypeScript

```ts
import { createWebhook, createEmbed, Colors } from './DiscordWebhook';

// Create the webhook
const webhook = createWebhook('https://discord.com/api/webhooks/ID/TOKEN');

// Create an embed
const embed = createEmbed()
  .setTitle('Hello from my bot')
  .setDescription('This is a message with an embed 😎')
  .setColor(Colors.BLURPLE)
  .setTimestamp();

// Send the message
await webhook
  .setContent('A message with text and embed')
  .setUsername('Webhook Bot')
  .addEmbed(embed)
  .execute();
```

### React (JSX / TSX)

You can use the same class in a React project:

```tsx
import { createWebhook, createEmbed, Colors } from './DiscordWebhook';

function sendWebhook() {
  const webhook = createWebhook('https://discord.com/api/webhooks/ID/TOKEN');

  const embed = createEmbed()
    .setTitle('Notification from React')
    .setDescription('Yes, this works in TSX ✨')
    .setColor(Colors.GREEN);

  webhook.setContent('Message from React').addEmbed(embed).execute();
}
```

---

## 🎨 Available Colors

Includes a `Colors` constant with more than 20 predefined colors, for example:

```ts
Colors.RED
Colors.BLURPLE
Colors.DARK_GREEN
Colors.ORANGE
```

---

## 📖 Quick API

### `DiscordWebhook`

* `setContent(content: string)`
* `setUsername(username: string)`
* `setAvatarUrl(avatarUrl: string)`
* `setTts(tts: boolean)`
* `addEmbed(embed: DiscordEmbed | EmbedBuilder)`
* `setEmbeds(embeds: (DiscordEmbed | EmbedBuilder)[])`
* `execute(): Promise<Response>`
* `clear()`
* `getPayload(): WebhookPayload`

### `EmbedBuilder`

* `setTitle(title: string)`
* `setDescription(description: string)`
* `setUrl(url: string)`
* `setColor(color: number | string)`
* `setFooter(text: string, iconUrl?: string)`
* `setImage(url: string)`
* `setThumbnail(url: string)`
* `setAuthor(name: string, url?: string, iconUrl?: string)`
* `addField(name: string, value: string, inline?: boolean)`
* `setTimestamp(date?: Date | string)`
* `build(): DiscordEmbed`

---

## 📌 Notes

* Requires an environment with native `fetch` support.
* You must create the webhook in Discord via `Server Settings > Integrations > Webhooks` or `Channel > Integrations > Webhooks`.
