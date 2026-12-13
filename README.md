# Shery Xie · Video Editing Portfolio

GitHub Pages 地址为 https://shery-xie.github.io/。网站使用 React 和 Vite，唯一的 HTML 入口是 `index.html`。在 `src/main.jsx` 中管理导航、页眉、页脚和路由。主页、简历、作品、食谱的地址分别是 `#/`、`#/resume`、`#/work`、`#/recipes`。

| 页面 | 编辑文件 | 要填写的内容 |
| --- | --- | --- |
| 主页 | [`src/Home.jsx`](src/Home.jsx) | 主页标题、剪辑简介、按钮文案和剪辑示意图 |
| 简历 | [`resume.json`](resume.json) | 教育经历和工作经历 |
| 作品展示 | [`work.json`](work.json) | 每件作品的标题、剪辑角色、年份、简介和可选的媒体 |
| 家庭食谱 | [`recipes.json`](recipes.json) | 菜名、食材、步骤和可选的份量 |

## 家庭食谱

在 `recipes.json` 中复制一份食谱，用英文逗号分隔每道菜。修改 `title`（菜名）、`ingredients`（食材列表）和 `steps`（步骤列表）。需要注明人数时，可以添加 `servings`。页面默认展开第一道菜，点击菜名可以展开或收起食谱。

## 简历

在 `resume.json` 的 `education` 数组里添加教育经历，在 `work` 数组里添加工作经历。每个对象会单独显示，顺序与数组一致。下面是一个条目的格式。

```json
{
  "title": "学位 / 专业，或职位",
  "organization": "学校或公司",
  "location": "城市",
  "period": "起止日期",
  "description": "一句话介绍这段经历",
  "highlights": ["成果、职责或相关课程"]
}
```

以后要加新的简历板块，可以在顶层增加一个数组，例如 `certifications`。页面会使用该 key 生成标题，并使用同样的字段逐条显示。

## 作品

`work.json` 本身就是一个数组。每件作品在里面占一个对象。

```json
{
  "title": "作品名称",
  "role": "在作品中的角色",
  "year": "年份",
  "description": "项目背景、负责的剪辑工作或剪辑思路",
  "poster": "media/project-cover.jpg",
  "posterAlt": "封面图片描述",
  "video": "",
  "captions": "",
  "link": {
    "label": "Watch project",
    "href": ""
  }
}
```

`poster`、`video` 和 `captions` 可以填写相对于网站根目录的路径，也可以填写 HTTPS 文件地址。本地媒体文件放在 `public/media/` 下，JSON 中的路径仍以 `media/` 开头。填写 MP4 地址后，访客可以在页面内播放。字幕使用 WebVTT（`.vtt`），语言默认使用页面语言，也可以用 `captionsLanguage` 指定。YouTube 或 Vimeo 的观看页面地址填到 `link.href`。用不到的可选字段可以留空或省略。

## 预览与发布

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

在 GitHub 仓库的 **Settings → Pages → Source** 中选择 **GitHub Actions**。推送到 `main` 后，[`pages.yml`](.github/workflows/pages.yml) 会构建并发布 `dist/`。
