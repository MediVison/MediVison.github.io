# MediVision · GitHub Pages

组织站点仓库，发布地址 `https://medivison.github.io/`。纯静态，无构建步骤：推到 `main` 即上线。

## 目录结构

```
index.html      根索引页：列出所有项目 / 论文页（新增子站后在这里加一张卡片）
.nojekyll       关掉 Jekyll 处理，文件原样发布
bone/           MediVision-Bone 项目页  →  https://medivison.github.io/bone/
```

## 新增一个子页面（例如一篇论文的成果页）

1. 新建目录，例如 `papers/<slug>/`，放入自包含的 `index.html`（资源用相对路径，别写 `/styles.css` 这种根路径）。
2. 在根 `index.html` 的 `<main class="grid">` 里加一张 `<a class="card" href="./papers/<slug>/">` 卡片。
3. 推送 `main`，一两分钟后 `https://medivison.github.io/papers/<slug>/` 生效。

## 本地预览

```bash
python3 -m http.server 8789 --bind 127.0.0.1   # 在仓库根目录运行
# http://127.0.0.1:8789/        根索引
# http://127.0.0.1:8789/bone/   项目页（英文版加 ?lang=en）
```

## 公开内容边界

所有页面公开可见：不放真实影像、不写医院名称、不写具体性能数字、不出现内部口径（如“三分类”）、不写团队与联系方式（除非另行决定）。示意图均为合成数据。
