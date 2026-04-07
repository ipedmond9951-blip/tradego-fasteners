# 🚀 部署脚本

echo "=========================================="
echo "🚀 开始部署 TradeGo Fasteners 网站"
echo "=========================================="

# 检查 Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js 未安装"
    exit 1
fi

echo "✅ Node.js 版本: $(node -v)"

# 安装依赖
echo ""
echo "📦 安装依赖..."
npm install

# 构建项目
echo ""
echo "🔨 构建项目..."
npm run build

# 检查构建结果
if [ -d "out" ]; then
    echo ""
    echo "✅ 构建成功！"
    echo "📁 输出目录: out/"
    echo ""
    echo "=========================================="
    echo "📋 后续步骤："
    echo "=========================================="
    echo ""
    echo "方案 A：部署到 GitHub Pages"
    echo "  1. 创建 GitHub 仓库"
    echo "  2. git init"
    echo "  3. git add ."
    echo "  4. git commit -m 'Initial commit'"
    echo "  5. git remote add origin [your-repo-url]"
    echo "  6. git push -u origin main"
    echo "  7. 在 GitHub 仓库设置中启用 Pages"
    echo ""
    echo "方案 B：部署到服务器"
    echo "  1. 将 out/ 目录上传到服务器"
    echo "  2. 配置 Nginx/Apache"
    echo ""
    echo "=========================================="
else
    echo "❌ 构建失败"
    exit 1
fi
