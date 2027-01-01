# 手帐数字花园

使用 Hugo Extended 构建。运行 `hugo server` 预览，运行 `hugo --panicOnWarning` 生成 `public/`。仓库内的文章和剪贴为示例内容。

## 内容发布

文章按发布日期存放在 `content/posts/<YYYY>/<MM>/<slug>/index.md`。在文章头部设置 `url: /articles/<slug>/`，让网址保持简短。将原图和 Markdown 一起放进文章目录，正文使用相对路径引用图片。在文章头部设置 `cover.image`（例如 `cover.jpg`）后，PaperMod 会按主题默认样式显示封面。编辑 `data/media.yaml` 增补剪贴，`cover` 可填相对站点根目录的海报路径。

部署前将 `hugo.toml` 中的 `baseURL` 设置为站点地址。配置静态托管以执行 `hugo --panicOnWarning`，并发布 `public/`。

## 数据

Markdown、YAML 与图片保存在内容仓库。主页生成的 `index.json` 用于站内检索，包含已发布文章的纯文本。


