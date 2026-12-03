# Shery Xie · Video Editing Portfolio

GitHub Pages 地址为 https://shery-xie.github.io/。网站使用三个独立的 HTML 页面。

| 页面 | 编辑文件 | 要填写的内容 |
| --- | --- | --- |
| 主页 | [`index.html`](index.html) | 主页标题、剪辑简介、按钮文案和可选的剪辑合集 |
| 简历 | [`resume.json`](resume.json) | 教育经历和工作经历 |
| 作品展示 | [`work.json`](work.json) | 每件作品的标题、剪辑角色、年份、简介和可选的媒体 |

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

`poster`、`video` 和 `captions` 可以填写相对于仓库根目录的路径，也可以填写 HTTPS 文件地址。本地媒体文件可以放在 `media/` 下。填写 MP4 地址后，访客可以在页面内播放。字幕使用 WebVTT（`.vtt`），语言默认使用页面语言，也可以用 `captionsLanguage` 指定。YouTube 或 Vimeo 的观看页面地址填到 `link.href`。用不到的可选字段可以留空或省略。

## 预览与发布

在项目目录运行 `uv run --no-project python -m http.server 8000 --bind 127.0.0.1`，然后打开 http://localhost:8000/。简历和作品页面通过 HTTP 读取各自的 JSON。

GitHub Pages 可从仓库 `main` 分支的根目录发布。在 GitHub 仓库的 **Settings → Pages** 中选择 **Deploy from a branch**，然后选择 **main** 和 **/ (root)**。
