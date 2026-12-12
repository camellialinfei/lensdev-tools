# LensDev.tools — 纯 Google AdSense 免费上线指南

## 第 1 步：推送到 GitHub
1. 在 GitHub 新建一个仓库（例如 `lensdev-tools`，公开或私有均可）。
2. 在本目录执行（把 `<你的用户名>` 换成你的 GitHub 用户名）：
   ```powershell
   git remote add origin https://github.com/<你的用户名>/lensdev-tools.git
   git push -u origin main
   ```

## 第 2 步：Cloudflare Pages 免费托管（推荐，免备案、全球 CDN、0 服务器费）
1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
2. 选中 `lensdev-tools` 仓库：
   - **Framework preset**：None
   - **Build command**：留空
   - **Build output directory**：`.`（点号）
3. 点击 **Save and Deploy**，1 分钟即可拿到 `https://lensdev-tools.pages.dev` 全球访问地址。
4. （推荐）在 Cloudflare / Namesilo / Porkbun 买一个便宜域名（如 `.tools` / `.xyz` / `.site` 约 ¥10–¥60/年），在 Pages → Custom domains 绑定，并同步替换 `robots.txt` 与 `sitemap.xml` 里的域名。

## 第 3 步：提交 Google AdSense 与导流
1. **Google Search Console**：提交 `sitemap.xml` 加速 Google 英文收录。
2. **YouTube 英文导流**：把网址挂在你 YouTube 英文《手机摄影技巧》和《GitHub/AI》视频的简介区，带来首批真实海外点击。
3. **Google AdSense 申请**：用大陆个人身份注册（支持国内银行电汇收美金），将审核代码粘贴到 `index.html` 的 `<head>` 中；通过后在 `config.js` 开启 `adsense.enabled = true` 并在 `ads.txt` 取消注释填入你的 `pub-xxx`。
