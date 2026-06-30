import type { ContactContent, ContactInfo } from "./types";

export const contactInfo: ContactInfo = {
  email: "[EMAIL ADDRESS]",
  phone: "[PHONE NUMBER OPTIONAL]",
  github: "[GITHUB URL]",
  linkedin: "[LINKEDIN URL]",
  website: "[PERSONAL DOMAIN]"
};

export const contactContent: ContactContent = {
  info: contactInfo,
  hero: {
    eyebrow: { en: "Credits / Continue the Conversation", zh: "Credits / 继续对话" },
    title: { en: "Continue the Conversation", zh: "继续对话" },
    subtitle: {
      en: "After the chapters and appendix, this page keeps public contact quiet, safe, and deliberate.",
      zh: "读完正文与附录之后，这里保留安全、公开、克制的联系方式。"
    }
  },
  methods: [
    {
      id: "email",
      type: "email",
      label: { en: "Email", zh: "邮箱" },
      value: contactInfo.email,
      placeholder: true,
      public: true
    },
    {
      id: "phone",
      type: "phone",
      label: { en: "Optional phone", zh: "可选电话" },
      value: contactInfo.phone,
      placeholder: true,
      public: false
    },
    {
      id: "github",
      type: "github",
      label: { en: "GitHub", zh: "GitHub" },
      value: contactInfo.github,
      placeholder: true,
      public: true
    },
    {
      id: "linkedin",
      type: "linkedin",
      label: { en: "LinkedIn", zh: "LinkedIn" },
      value: contactInfo.linkedin,
      placeholder: true,
      public: true
    }
  ],
  privacyNote: {
    en: "Privacy first: before public deployment, keep only the email and links you want public; the phone field can be removed or left as a placeholder.",
    zh: "隐私优先：公开部署前，请只保留你愿意公开的邮箱与链接；电话可以直接删除或保持占位。"
  }
};
