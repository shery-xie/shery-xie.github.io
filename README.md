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

安装 [Node.js LTS](https://nodejs.org/en/download)（包含 npm）。如果使用 Windows，可以在 PowerShell 中运行 `winget install --id OpenJS.NodeJS.LTS --exact --source winget`。安装后完全退出并重新打开 VS Code，让新终端读取更新后的 PATH。

在项目目录运行以下命令，然后打开终端显示的本地地址。

```sh
npm install
npm run dev
```

Vite 在构建时读取 JSON。运行 `npm run build` 生成 `dist/`，再运行 `npm run preview` 预览构建结果。

如果 PowerShell 禁止运行 `npm.ps1`，可以直接使用 `npm.cmd`，无需修改执行策略。

```powershell
node --version
npm.cmd --version
npm.cmd install
npm.cmd run build
```
