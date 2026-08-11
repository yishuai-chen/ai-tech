# AI 技术和算法导论

这是“探问教育”网站中 `13-1-ai` 课程的独立发布仓库。

课程入口：[`index.html`](index.html)。部署到 GitHub Pages 后，直接访问仓库站点根地址即可。

## 目录

```text
13-1-ai/    课程主页、书籍、课件、图片和 PDF
viewer/     书籍阅读器、幻灯片播放器及其运行依赖
index.html  独立发布入口
```

## 内容维护

`website` 是课程内容的唯一编辑源。不要在本仓库直接编辑课程材料；更新时，从主站目录运行：

```bash
local/scripts/publish-ai.sh /Users/yishuai/Documents/Course/ai-tech
local/scripts/publish-ai.sh --apply /Users/yishuai/Documents/Course/ai-tech
```

第一条命令只预览差异；第二条命令才同步公开内容。同步会更新 `13-1-ai/` 和 `viewer/`，并排除所有 `local/` 制作材料、`video/` 媒体目录与 `.DS_Store`。视频仅保留在主站编辑源，不上传 GitHub。
