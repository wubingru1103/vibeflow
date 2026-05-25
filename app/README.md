# VibeFlow - 视频分享社交APP

一款基于 uni-app 框架开发的跨平台移动端应用，支持 H5 和微信小程序。

## 功能特性

- 📱 移动端适配 - 完美适配各种移动设备
- 🎬 视频播放 - 支持视频流播放和详情页
- 👤 个人主页 - 用户资料和作品展示
- 💬 消息中心 - 私信和系统通知
- 👑 会员中心 - VIP权益和订阅服务
- 🎨 创作者中心 - 数据分析和变现功能

## 技术栈

- **框架**: uni-app (Vue 3)
- **语言**: TypeScript
- **样式**: SCSS
- **路由**: uni-app 原生路由
- **状态管理**: Composition API

## 页面结构

| 页面 | 路径 | 说明 |
|------|------|------|
| 首页 | /pages/index/index | 推荐视频流 |
| 关注 | /pages/follow/follow | 关注的创作者 |
| 直播 | /pages/live/live | 直播内容 |
| 视频播放 | /pages/video/video | 视频详情页 |
| 发布 | /pages/create/create | 视频发布/编辑 |
| 我的 | /pages/profile/profile | 个人主页 |
| 消息 | /pages/message/message | 消息中心 |
| 会员 | /pages/vip/vip | 会员中心 |
| 创作者 | /pages/creator/creator | 创作者中心 |

## 快速开始

```bash
# 安装依赖
npm install

# H5 开发模式
npm run dev:h5

# H5 构建
npm run build:h5

# 微信小程序
npm run dev:mp-weixin
npm run build:mp-weixin
```

## 路由导航

项目实现了完整的路由导航系统：

- `navigateTo` - 普通页面跳转（保留历史）
- `navigateBack` - 返回上一页
- `switchTab` - TabBar 页面切换

详见 [utils/router.ts](utils/router.ts)

## 项目预览

访问 GitHub Pages: https://你的用户名.github.io/vibeflow

## License

MIT