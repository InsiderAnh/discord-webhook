export class EmbedBuilder {
  constructor() {
    this.embed = {};
  }

  setTitle(title) {
    this.embed.title = title;
    return this;
  }

  setDescription(description) {
    this.embed.description = description;
    return this;
  }

  setUrl(url) {
    this.embed.url = url;
    return this;
  }

  setColor(color) {
    if (typeof color === 'string') {
      this.embed.color = parseInt(color.replace('#', ''), 16);
    } else {
      this.embed.color = color;
    }
    return this;
  }

  setFooter(text, iconUrl) {
    this.embed.footer = {
      text,
      icon_url: iconUrl
    };
    return this;
  }

  setImage(url) {
    this.embed.image = { url };
    return this;
  }

  setThumbnail(url) {
    this.embed.thumbnail = { url };
    return this;
  }

  setAuthor(name, url, iconUrl) {
    this.embed.author = {
      name,
      url,
      icon_url: iconUrl
    };
    return this;
  }

  addField(name, value, inline = false) {
    if (!this.embed.fields) {
      this.embed.fields = [];
    }
    this.embed.fields.push({
      name,
      value,
      inline
    });
    return this;
  }

  setTimestamp(timestamp) {
    if (timestamp instanceof Date) {
      this.embed.timestamp = timestamp.toISOString();
    } else if (typeof timestamp === 'string') {
      this.embed.timestamp = timestamp;
    } else {
      this.embed.timestamp = new Date().toISOString();
    }
    return this;
  }

  build() {
    return { ...this.embed };
  }
}

export class DiscordWebhook {
  constructor(url) {
    this.webhookUrl = url;
    this.payload = {};
  }

  setContent(content) {
    this.payload.content = content;
    return this;
  }

  setUsername(username) {
    this.payload.username = username;
    return this;
  }

  setAvatarUrl(avatarUrl) {
    this.payload.avatar_url = avatarUrl;
    return this;
  }

  setTts(tts) {
    this.payload.tts = tts;
    return this;
  }

  addEmbed(embed) {
    if (!this.payload.embeds) {
      this.payload.embeds = [];
    }
    
    if (embed instanceof EmbedBuilder) {
      this.payload.embeds.push(embed.build());
    } else {
      this.payload.embeds.push(embed);
    }
    return this;
  }

  setEmbeds(embeds) {
    this.payload.embeds = embeds.map(embed => 
      embed instanceof EmbedBuilder ? embed.build() : embed
    );
    return this;
  }

  async execute() {
    if (!this.payload.content && (!this.payload.embeds || this.payload.embeds.length === 0)) {
      throw new Error('Debes establecer contenido o agregar al menos un embed');
    }

    const response = await fetch(this.webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'DiscordWebhook-TS/1.0'
      },
      body: JSON.stringify(this.payload)
    });

    if (!response.ok) {
      throw new Error(`Error en webhook: ${response.status} - ${response.statusText}`);
    }

    return response;
  }

  clear() {
    this.payload = {};
    return this;
  }

  getPayload() {
    return { ...this.payload };
  }
}

export const Colors = {
  DEFAULT: 0x000000,
  WHITE: 0xffffff,
  AQUA: 0x1abc9c,
  GREEN: 0x57f287,
  BLUE: 0x3498db,
  YELLOW: 0xfee75c,
  PURPLE: 0x9b59b6,
  LUMINOUS_VIVID_PINK: 0xe91e63,
  FUCHSIA: 0xeb459e,
  GOLD: 0xf1c40f,
  ORANGE: 0xe67e22,
  RED: 0xed4245,
  GREY: 0x95a5a6,
  NAVY: 0x34495e,
  DARK_AQUA: 0x11806a,
  DARK_GREEN: 0x1f8b4c,
  DARK_BLUE: 0x206694,
  DARK_PURPLE: 0x71368a,
  DARK_VIVID_PINK: 0xad1457,
  DARK_GOLD: 0xc27c0e,
  DARK_ORANGE: 0xa84300,
  DARK_RED: 0x992d22,
  DARK_GREY: 0x979c9f,
  DARKER_GREY: 0x7f8c8d,
  LIGHT_GREY: 0xbcc0c0,
  DARK_NAVY: 0x2c3e50,
  BLURPLE: 0x5865f2,
  GREYPLE: 0x99aab5,
  DARK_BUT_NOT_BLACK: 0x2c2f33,
  NOT_QUITE_BLACK: 0x23272a
};

export function createWebhook(url) {
  return new DiscordWebhook(url);
}

export function createEmbed() {
  return new EmbedBuilder();
}