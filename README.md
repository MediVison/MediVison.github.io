# MediVision · GitHub Pages

组织站点仓库，发布地址 `https://medivison.github.io/`。纯静态，无构建步骤：推到 `main` 即上线。

## 目录结构

```
index.html      团队主页（MediVision-Team）：定位（科学计算 / 数据科学 / AI for Science，核医学垂类）、研究方向（数据 / 大脑 / 落地，整体 RSI）、自研成果（Sage / 多模态大模型 / U-SAM / RSI）、核心成员参与的开源工作（Atom / Llama 中文）、项目、团队
styles.css      主页样式（与子站同一套视觉，但各自独立，互不引用）
app.js          主页脚本：首屏闭环图、中英切换、入场动画
assets/         团队 logo（logo-team.svg，回路三节点）；bone 的 logo 内联在子站里，两者不同
.nojekyll       关掉 Jekyll 处理，文件原样发布
bone/           MediVision-Bone 项目页  →  https://medivison.github.io/bone/
```

## 新增一个子页面（例如一篇论文的成果页）

1. 新建目录，例如 `papers/<slug>/`，放入自包含的 `index.html`（资源用相对路径，别写 `/styles.css` 这种根路径）。
2. 在根 `index.html` 的 `#projects` 一节（`<div class="grid2">`）里加一张 `<a class="pcard reveal hud" href="./papers/<slug>/">` 卡片，文案按 `<span class="zh">…</span><span class="en">…</span>` 成对写。
3. 推送 `main`，一两分钟后 `https://medivison.github.io/papers/<slug>/` 生效。

## 本地预览

```bash
python3 -m http.server 8789 --bind 127.0.0.1   # 在仓库根目录运行
# http://127.0.0.1:8789/        根索引
# http://127.0.0.1:8789/bone/   项目页（英文版加 ?lang=en）
```

## 待填（页面里有 TODO 注释）

- 主页 `#work`：多模态大模型与 U-SAM 的细节（结构、数据、指标、论文链接）。
- 主页 `#team`：成员与合作单位名单、联系方式。
- 子站 `bone/`：GitHub 链接、技术报告、分享图。

## 公开内容边界

所有页面公开可见：不放真实影像、不写医院名称、不写具体性能数字、不出现内部口径（如“三分类”）；成员姓名与联系方式等团队决定公开后再填。示意图均为合成数据。
