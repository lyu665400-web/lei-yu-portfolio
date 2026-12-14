# 雷雨 · AI 产品实践作品集

[在线作品集](https://lyu665400-web.github.io/lei-yu-portfolio/) · [一页投递简历](./assets/雷雨-一页简历.pdf)

![作品集首页](./assets/portfolio-preview.jpg)

## 直接打开

双击 `index.html` 即可在现代浏览器中使用。也可以在此目录执行 `python -m http.server 8000`，打开 `http://localhost:8000`。在线部署后，将 `#case-wardrobe` 加到站点地址即可直达智能衣橱案例。

## 产品入口

首页项目卡与案例顶部共用入口。在首页的 `data-product` 链接更新地址即可同步。

| 项目 | 入口与来源 |
| --- | --- |
| ことのは | [试用 Coze 应用](https://874c6bmr93.coze.site/) · 决赛 PPT 与智能体说明文档的在线体验地址。 |
| My AI Wardrobe | [试用飞书应用](https://dcniaqwtmoca.feishuapp.com/app/app_17c18dchv2x) · A2A 智航队参赛方案。 |
| 美无定式·译美 | [试用译美](https://n2avgmdg.qwenwork.host/) · 译美项目交付资料包的产品体验地址。 |
| 语贸云帆 | [打开比赛原型](./products/yunfan/index.html) · 原团队 React 工程的静态构建，使用示例数据，可离线体验。 |
| XISU Vocab: Persian | [试练三个示例词](./index.html#try-persian) · 微信小程序尚未上线。可试练作品集内的三词示例，或[查看开发阶段截图](https://lyu665400-web.github.io/lei-yu-portfolio/#screens-persian)。 |

## 构建与维护

| 体验 | 所需材料与实现 |
| --- | --- |
| 封面与索引 | 依据简历定稿、12 月 14 日产品说明和参赛原件更新，配以为本作品集创作的纸页雕塑图像。首页与教育经历在 `index.html`，布局在 `style.css`。 |
| 五个案例 | 在 `app.js` 中维护日期、本人角色、场景、产品决策和交付。paths 用于展示不同用户的操作，future 仅用于后续设计。智能衣橱有参赛原件中的三张截图，另有原方案提供的飞书 Demo 与讲解视频地址，访问取决于飞书权限。 |
| 可操作的产品机制 | 浏览器本地处理答题、错题入队、复练与移除，以及穿搭中单件替换。示例词和搭配为作品集重建。 |
| 面试工作台 | `match.js` 按岗位关键词检索项目，列出命中词、材料中的事实，以及可当面讨论的问题。输入只在页面内存中使用。 |
| 一页投递版 | `resume.html` 是可编辑排版源。用浏览器导出 A4、100%、无边距、带背景图形、关闭页眉页脚的 PDF，保存到 `assets/雷雨-一页简历.pdf`。 |
| 部署 | HTML、CSS、JavaScript、图片与 PDF 均为静态文件。浏览器可直接运行，无需服务器端应用、数据库、模型密钥或前端依赖安装。 |

## 发布到 GitHub Pages

选定目标仓库，确认简历内容、团队截图与飞书入口可以公开后，只将本作品集目录的内容放到该仓库根目录。上层的成绩单、证书、旧版简历和原始参赛压缩包不属于发布包。

1. 将目录内容提交到目标仓库的 `main` 分支。
2. 在仓库 **Settings → Pages** 选择 **Deploy from a branch**，设置 **main / (root)** 并保存。
3. 等待 Pages 显示站点地址，用该地址打开首页、案例深链和 PDF。

[GitHub Pages 发布源官方说明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 还能补入的原件

定稿中的电话、邮箱都是占位符。决定公开联系渠道后，在网页与 PDF 排版源中补上同一个招聘邮箱即可。还可增加波斯语试用与版本记录，以及日语应用和美妆产品的演示视频。
