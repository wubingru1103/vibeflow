# GitHub 部署指南

## 步骤 1: 在 GitHub 创建仓库

1. 访问 https://github.com 并登录
2. 点击右上角 "+" → "New repository"
3. 仓库名称填写: `vibeflow`
4. 选择 "Public"（公开仓库）
5. 点击 "Create repository"

## 步骤 2: 本地初始化并推送

在命令行中执行（需要先安装 Git）：

```bash
# 进入项目目录
cd d:\app

# 初始化 Git 仓库
git init

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit: VibeFlow APP with navigation routes"

# 添加远程仓库（替换 YOUR_USERNAME 为你的GitHub用户名）
git remote add origin https://github.com/YOUR_USERNAME/vibeflow.git

# 推送代码
git branch -M main
git push -u origin main
```

## 步骤 3: 启用 GitHub Pages

1. 在 GitHub 仓库页面点击 "Settings"
2. 左侧菜单找到 "Pages"
3. Source 选择 "Deploy from a branch"
4. Branch 选择 "gh-pages" 和 "/ (root)"
5. 点击 "Save"

## 步骤 4: 等待自动部署

1. 等待 GitHub Actions 自动构建（约1-2分钟）
2. 点击仓库的 "Actions" 标签查看构建进度
3. 构建成功后，访问: 
   ```
   https://YOUR_USERNAME.github.io/vibeflow/
   ```

## 完整命令示例

```bash
cd d:\app
git init
git add .
git commit -m "VibeFlow - Mobile APP with uni-app navigation"
git remote add origin https://github.com/你的用户名/vibeflow.git
git push -u origin main
```

## 注意事项

- 仓库名称建议使用 `vibeflow`
- 部署完成后可能需要等待几分钟才能访问
- 如果 GitHub Pages 显示 404，等待构建完成后再试

## 预览地址

部署成功后，访问：
```
https://你的GitHub用户名.github.io/vibeflow/
```