/**
 * AI小黄鸭 (@Jesszzz69) 教程合集数据配置
 *
 * 【如何新增教程（10 秒搞定）】
 * 1. 在 GitHub 打开本文件，点击右上角铅笔图标（Edit）
 * 2. 复制任意一条 { title: ..., url: ..., need: ... } 粘贴到对应分类的 items 数组顶部
 * 3. 更新下方 SITE_CONFIG.lastUpdated 日期，点击 Commit changes，约 30 秒自动上线！
 */

window.SITE_CONFIG = {
  name: "AI小黄鸭",
  handle: "@Jesszzz69",
  xUrl: "https://x.com/Jesszzz69",
  tagline: "AI 工具 · 跨境银行卡 · 信息差教程",
  subTagline: "亲测跑通才发，能白嫖绝不花冤枉钱",
  lastUpdated: "2026-12-21",
};

window.TUTORIAL_SECTIONS = [
  {
    id: "ai-deals",
    title: "AI 工具与羊毛系列",
    description: "低成本 / 免费用上主流 AI 工具与高价值权益的实操路径",
    items: [
      {
        title: "ChatGPT Plus / Team 0 美元官方活动实测（Visa 港卡一次过）",
        url: "https://x.com/Jesszzz69/status/2134682079304818765",
        need: "需要：Visa 港卡 / 外币卡",
        tag: "羊毛实测",
      },
      {
        title: "Grok Bot 周额度用到 100%？30 秒免费重置实操",
        url: "https://x.com/Jesszzz69/status/2134702294117871951",
        need: "需要：X Premium 蓝 V",
        tag: "附截图",
      },
      {
        title: "Muse 账号免费注册入口与实测说明",
        url: "https://x.com/Jesszzz69/status/2134815003551445492",
        need: "需要：未注册过的新邮箱",
        tag: "AI 工具",
      },
      {
        title: "不再怕被 AI 抢饭碗：2027 年最值钱的 7 个 AI 实战技能与免费开练清单",
        url: "https://x.com/Jesszzz69/status/2134236276555727211",
        need: "零门槛 · 6 分钟长文",
        tag: "长文",
      },
    ],
  },
  {
    id: "banking",
    title: "银行卡与跨境支付系列",
    description: "港卡办理、外区订阅绑卡与合规跨境收款全流程（持续实测更新）",
    items: [
      {
        title: "亲测能付 ChatGPT / Claude 的 Visa 港卡办理与绑卡全流程",
        url: "https://x.com/Jesszzz69",
        need: "需要：港澳通行证 + 赴港实操",
        tag: "即将发布",
        comingSoon: true,
      },
      {
        title: "大陆身份低门槛跨境收款与外区支付渠道避坑对比",
        url: "https://x.com/Jesszzz69",
        need: "需要：大陆身份证 / 护照",
        tag: "即将发布",
        comingSoon: true,
      },
    ],
  },
  {
    id: "accounts",
    title: "账号基建与 X 实操系列",
    description: "出海必备账号防封、限流解救与底层网络环境配置",
    items: [
      {
        title: "X 账号被限流（Shadowban）？24 小时解除全流程",
        url: "https://x.com/Jesszzz69/status/2134820226038747442",
        need: "需要：X 账号",
        tag: "长文指南",
      },
      {
        title: "出海账号防封底座：Gmail / 域名无限邮箱与外区 ID 避坑指南",
        url: "https://x.com/Jesszzz69",
        need: "零基础友好",
        tag: "即将发布",
        comingSoon: true,
      },
    ],
  },
];
