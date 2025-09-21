# The Stylist Coder 💫

> 个人时尚作品集 - 探索技术与时尚的边界，用代码构建美学，用设计诠释逻辑

## 🏗️ 项目架构

这是一个基于 **Headless CMS** 架构的现代化个人网站，采用前后端分离设计：

- **后端**: Strapi v5 - 内容管理系统
- **前端**: Next.js v15 - 现代化React框架
- **样式**: Tailwind CSS - 原子化CSS框架
- **动画**: Framer Motion - 流畅交互动画
- **字体**: Inter + Playfair Display - 优雅字体组合

## 🚀 快速开始

### 安装依赖
```bash
npm run install:all
```

### 开发模式
```bash
# 同时启动前后端开发服务器
npm run dev

# 或者分别启动
npm run dev:backend  # Strapi: http://localhost:1337
npm run dev:frontend # Next.js: http://localhost:3000
```

### 构建项目
```bash
npm run build
```

### 生产模式
```bash
npm run start
```

## 📁 项目结构

```
the-stylist-coder/
├── backend/           # Strapi CMS 后端
│   ├── src/
│   │   ├── api/       # API 路由和控制器
│   │   └── ...
│   └── package.json
├── frontend/          # Next.js 前端
│   ├── src/
│   │   ├── app/       # App Router 页面
│   │   └── ...
│   ├── components/    # React 组件
│   ├── lib/           # 工具函数和 API
│   └── package.json
├── package.json       # 根级脚本管理
└── README.md
```

## 🎨 设计理念

### "数字时尚杂志"
- ✨ 极简主义设计
- 🎭 高质量排版
- 🖼️ 精美视觉效果
- ⚡ 60fps 流畅动画
- 📱 完全响应式设计

### 核心特性
- 🌟 **潮流日志** - 记录时尚灵感瞬间
- 💼 **作品集展示** - 技术与创意的完美结合
- 🎨 **视觉优先** - 图片和排版的艺术
- ⚡ **性能至上** - 极致的加载速度和用户体验

## 🛠️ 技术栈详情

### 后端 (Strapi)
- **内容管理**: 直观的管理后台
- **API 生成**: 自动生成 RESTful API
- **媒体管理**: 图片上传和优化
- **权限控制**: 灵活的角色权限系统

### 前端 (Next.js)
- **App Router**: 最新的路由系统
- **Server Components**: 服务器端渲染优化
- **Image Optimization**: 自动图片优化
- **TypeScript**: 类型安全的开发体验

## 🎭 核心页面

- **首页** (`/`) - 品牌展示和导航
- **潮流日志** (`/journal`) - 时尚内容列表
- **日志详情** (`/journal/[slug]`) - 文章阅读页面
- **作品集** (`/work`) - 项目展示页面

## 📝 开发规范

### Git 工作流
- `main` - 生产分支
- `develop` - 开发分支
- `feature/*` - 功能分支

### 提交规范
```
feat: 新功能
fix: 修复bug
docs: 文档更新
style: 样式调整
refactor: 代码重构
```

## 🚀 部署

### 开发环境
1. 启动 Strapi: `npm run dev:backend`
2. 启动 Next.js: `npm run dev:frontend`

### 生产环境
- **Strapi**: 推荐部署到 Railway/Heroku
- **Next.js**: 推荐部署到 Vercel/Netlify

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 👨‍💻 作者

**The Stylist Coder**
- 网站: [域名待定]
- Email: [邮箱待定]
- GitHub: [GitHub 待定]

---

*"每一行代码都是对完美的追求，每一个像素都承载着匠心。"*
