// server/isBot.ts
export const isBot = (ua: string = "") =>
  /facebookexternalhit|whatsapp|twitterbot|linkedinbot|telegrambot/i.test(ua);
