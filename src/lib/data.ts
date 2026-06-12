export const profile = {
  username: "ai_samarkand",
  displayName: "SH FAXRIDDINOVA",
  bio: [
    "Автор видео Reels",
    "🎥 Ai orqali siz xoxlagan video",
    "🕹️ Logotiplar",
    "💎 Brendni rivojlantiramiz",
    "💰 Xizmat pullik hozir skidka",
  ],
  avatar: "/profile.png",
  phone: "+998913166007",
  email: "contact@aisegment.dev",
  telegramChannel: "https://t.me/anorakhans",
  telegramCollab: "https://t.me/aisamarkand_admin",
  instagram: "https://www.instagram.com/ai_samarkand/",
};

export type SocialColor = "rose" | "lavender" | "peach";

export const socialLinks = [
  {
    id: "telegram-channel",
    title: "Telegram Kanal",
    subtitle: "Anorakhans",
    href: "https://t.me/anorakhans",
    icon: "telegram" as const,
    color: "rose" as SocialColor,
  },
  {
    id: "telegram-collab",
    title: "Hamkorlik",
    subtitle: "@aisamarkand_admin",
    href: "https://t.me/aisamarkand_admin",
    icon: "telegram" as const,
    color: "lavender" as SocialColor,
  },
  {
    id: "instagram",
    title: "Instagram",
    subtitle: "@ai_samarkand",
    href: "https://www.instagram.com/ai_samarkand/",
    icon: "instagram" as const,
    color: "peach" as SocialColor,
  },
];
