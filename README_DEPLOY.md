# LensDev.tools — Cloudflare Pages & GitHub Pages 免费上线与联盟路由指南

本项目为 **零构建、零本机常驻、零浏览器端口** 的纯静态英文工具站，已同时兼容 **Cloudflare Pages（推荐主力）** 与 **GitHub Pages**，覆盖「交易风控 + 硬件冷钱包 + AI 创作者 + 开发者基础设施」四大高佣金联盟赛道。

---

## 第 1 步：推送代码到 GitHub
先在本地确认无误后推送到你的仓库：
```powershell
git add .
git commit -m "feat: add trade risk calculator, hardware stack guide, compliance pages, and CF _redirects"
git push -u origin main
```

---

## 第 2 步：Cloudflare Pages 免费托管（强烈推荐，启用 `/go/*` 原生跳转）
1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
2. 选择 `camellialinfei/lensdev-tools` 仓库：
   - **Framework preset**：`None`
   - **Build command**：留空
   - **Build output directory**：`/`（或留空 / `.`，直接托管根目录静态文件）
3. 点击 **Save and Deploy**，约 30–60 秒拿到 `https://<project>.pages.dev`。
4. **验证 `/go/*` 联盟路由**：在 Cloudflare Pages 上，`config.js` 的 `window.resolveAffiliateUrl()` 会自动把所有联盟按钮切换为 `/go/<slug>`，走根目录 `_redirects` 原生 **302 跳转**（GitHub Pages 和本地预览会自动回退直链，零 404）。

### （强烈推荐）绑定自定义英文 `.com` 域名
1. 在 Cloudflare Registrar 以成本价买一个简短英文域名（约 `$10/年`）→ Pages 项目 → **Custom domains** → 绑定域名。
2. 同步把 `config.js` 的 `siteUrl`、各 HTML 的 `<link rel="canonical">`、`robots.txt`、`sitemap.xml` 里的域名替换为你自己的正式域名（**审核 PartnerStack / Impact / TradingView / Ledger 时通过率大幅提升**）。

---

## 第 3 步：联盟审核通过后，10 秒全站换链
1. 打开根目录 `_redirects`，把对应那一行的目标 URL 换成你的专属联盟链接，例如：
   ```text
   /go/tradingview  https://www.tradingview.com/?aff_id=你的ID  302
   ```
2. 同步更新 `config.js` 里对应条目的 `url` 和 `status: "live"`（确保 GitHub Pages / 本地预览也一致）。
3. `git push` → Cloudflare Pages 自动 20 秒重新部署，全站所有计算器卡片与对比表立刻生效。

---

## 第 4 步：合规引流红线与提交收录
- **严守 YouTube 冷启动红线**：现有 YouTube 冷启动四频道（`9235 / 9236 / 9251 / 9252`）**暂不挂任何外部联盟链接**。初期流量只走：**工具站 Google SEO + X 英文三号矩阵 + TG `@cryptoflashradar26` + 后续播客 Show Notes / KDP 书末页**。
- **Google Search Console**：提交 `sitemap.xml` 加速英文长尾词收录（如 `perpetual funding rate position calculator`、`srt reading speed cps checker`）。
- **Google AdSense（可选）**：保持默认关闭；等自然搜索流量起来后再填 `ads.txt` 并在 `config.js` 开启 `adsense.enabled = true`。

---

## 附：GitHub Pages 备选说明
原有 `https://camellialinfei.github.io/lensdev-tools/` 可继续保留同步；由于 GitHub Pages 不解析 `_redirects`，前端会自动回退读取 `config.js` 中的 `item.url` 直接跳转。
