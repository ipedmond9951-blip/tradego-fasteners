# 🚀 快速部署指南

## 方式一：GitHub Pages（推荐）

### 步骤：

```bash
# 1. 安装依赖
npm install

# 2. 构建项目
npm run build

# 3. 创建 GitHub 仓库
# 在 GitHub 网站上创建新仓库：tradego-fasteners

# 4. 推送代码
git remote add origin https://github.com/[你的用户名]/tradego-fasteners.git
git branch -M main
git push -u origin main

# 5. 启用 GitHub Pages
# Settings → Pages → Source: main branch → / (root) → Save

# 6. 访问网站
# https://[你的用户名].github.io/tradego-fasteners/
```

---

## 方式二：Vercel（超简单）

### 步骤：

```bash
# 1. 安装 Vercel CLI
npm i -g vercel

# 2. 部署
vercel

# 3. 按提示操作即可
```

---

## 方式三：Netlify

### 步骤：

```bash
# 1. 安装 Netlify CLI
npm i -g netlify-cli

# 2. 构建
npm run build

# 3. 部署
netlify deploy --prod --dir=out
```

---

## 方式四：服务器

### 步骤：

```bash
# 1. 构建
npm run build

# 2. 上传 out/ 目录到服务器
scp -r out/* user@server:/var/www/html/

# 3. 配置 Nginx
# /etc/nginx/sites-available/tradego-fasteners
```

---

## ⚡ 最快方式

**推荐 GitHub Pages**：
1. 免费托管
2. 自动 HTTPS
3. 全球 CDN
4. 自定义域名支持

**时间**：首次约 10 分钟，后续更新只需 1 分钟

---

## 📝 部署后

网站访问地址：
- GitHub Pages: `https://[username].github.io/tradego-fasteners/`
- Vercel: `https://tradego-fasteners.vercel.app`
- Netlify: `https://tradego-fasteners.netlify.app`

---

创建时间：2026-04-08
