# AI小黄鸭 · 教程合集

> X 主页：[AI小黄鸭 (@Jesszzz69)](https://x.com/Jesszzz69)  
> 线上地址：[https://zxyisgreat.github.io](https://zxyisgreat.github.io)

极简暗黑黑金风个人教程导航页，所有卡片全部回流至 X 原帖 / X Article，零构建依赖，支持 **GitHub Pages** 与 **Cloudflare Pages** 双平台免费托管。

---

## 如何 10 秒添加一条新教程

直接在 GitHub 网页版打开 [`tutorials.js`](./tutorials.js) 并点击编辑按钮，在对应分类的 `items` 数组里新增一项即可：

```js
{
  title: "亲测能付 ChatGPT / Claude 的 Visa 港卡开户全流程",
  url: "https://x.com/Jesszzz69/status/你的推文ID",
  need: "需要：港澳通行证 + 赴港实操",
  tag: "港卡实测",
},
```

同步修改 `SITE_CONFIG.lastUpdated` 为当天日期，点击 **Commit changes**，约 30 秒自动生效。

---

## 附赠：同步更换 X 主页 Banner

仓库里的 [`assets/banner.jpg`](./assets/banner.jpg) 为定制黑金笔刷极简头图，可以直接下载并设为你的 X 主页头图，让 X 主页与教程合集站视觉完全统一。

---

## 可选：30 秒接入 Cloudflare Pages（获取 `*.pages.dev` 网址）

如果希望同时拥有 `aiduck.pages.dev` 域名：

1. 打开 [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
2. 选择本仓库 `zxyisgreat/zxyisgreat.github.io`
3. 构建命令留空，输出目录填 `/`（根目录），点击 **Save and Deploy** 即可上线，后续每次更新 GitHub 自动同步。
