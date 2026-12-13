# Shery Xie · Video Editing Portfolio

## 发布


每次更新网站时，open terminal. 将 `xxx` 换成本次修改的简短说明，例如 `更新虾和蛤蜊意面食谱`。

```powershell
git status
git add .
git commit -m "xxx"
git push origin HEAD:main
```

`git status` 用来查看改动。`git add .` 会暂存项目中所有未被忽略的改动。如果只想发布食谱，可以把这一步换成 `git add recipes.json`。`git commit` 会把已暂存的改动保存为本地提交，`git push` 会将提交推送到 GitHub。

推送到 `main` 后，[`pages.yml`](.github/workflows/pages.yml) 会自动构建并发布网站。可以在 GitHub 仓库的 **Actions** 页面查看发布进度。

## 预览

在项目目录打开 VS Code 终端，运行

```powershell
npm.cmd run dev
```

打开终端显示的地址（通常是 http://localhost:5173/）。在终端按 `Ctrl+C` 停止预览。
