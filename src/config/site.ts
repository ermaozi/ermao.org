import ogImage from "../assets/og-image.png";

export const siteConfig = {
  name: "二毛翻墙机场严选",
  description: "按稳定性、风险与使用场景整理机场候选清单，提供套餐核验、风险预警和先试后买的决策建议。",
  url: "https://ermao.org",
  lang: "zh-CN",
  locale: "zh_CN",
  author: "ErMaozi",
  twitter: "@ermaozi4",
  ogImage: ogImage,
  socialLinks: {
    telegram: "https://t.me/ermaozi01",
    x: "https://x.com/ermaozi4",
    email: "mailto:admin@ermao.net",
  },
  navLinks: [
    { text: "套餐对比", href: "/blog/vpn-recommendation/" },
    { text: "风险档案", href: "/blog/scamvpn/%E6%B1%87%E6%80%BB/" },
    { text: "博客", href: "/blog" },
    { text: "关于", href: "/about" },
    { text: "评测方法", href: "/editorial-policy" },
  ],
};
