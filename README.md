# spicetify-config-public

我自己的 Spicetify 配置和几个小扩展，主要配合 [Spicy Lyrics](https://github.com/Spikerko/spicy-lyrics) 和 Spicy Lyric Translator（SLT）使用。

在这些版本上用过：macOS、Spotify 1.3.11、Spicetify 2.46.4、Spicy Lyrics 6.6.0、主题 Mirage（从 Marketplace 安装）。

## 不包含 SLT

我本地用的是改过的 SLT，但它没有放进这个仓库：SLT 的许可证（SLT Source-Available License v1.0）不允许公开发布修改版。需要 SLT 的话，请从原作者的仓库安装：[7xeh/SpicyLyricTranslator](https://github.com/7xeh/SpicyLyricTranslator)。

## 文件说明

- `Extensions/mirage-calm-image-fix.js`：Mirage 的 calm 模式会暂停所有动画，Spotify 的封面图靠淡入动画显示，被暂停后就一直是透明的。这个扩展让图片动画照常运行。
- `Extensions/mirage-spicy-lyrics-fix.js`：Mirage 会把带渐变背景的宽元素强制去掉背景图，Spicy Lyrics 的当前行（尤其是折成两行的）正好用渐变填充文字，结果几乎看不见。这个扩展把 Spicy Lyrics 自己的渐变加回去。
- `Extensions/zh-ui.js`：把 Spicy Lyrics 和 SLT 的英文界面换成简体中文。只替换词表里的界面文字和几种固定句式，歌词、歌名和用户内容不会被改动。
- `slt-lyrics-helper/helper.mjs`、`slt-lyrics-helper/local.slt-lyrics-helper.plist`：本机歌词辅助程序和它的开机自启配置，见下文。
- `slt-cache-backups/extract-slt-cache.py`：从 Spotify 的 Local Storage（leveldb 格式）里导出 SLT 的缓存，见下文。
- `config-xpui.ini`：我的 Spicetify 配置，仅供参考。路径里的 `YOUR_USERNAME` 是占位符。
- `Themes/marketplace/color.ini`：Marketplace 自动生成的文件。

## 安装扩展

```bash
cp Extensions/mirage-calm-image-fix.js Extensions/mirage-spicy-lyrics-fix.js Extensions/zh-ui.js ~/.config/spicetify/Extensions/
```

```bash
spicetify config extensions mirage-calm-image-fix.js
```

```bash
spicetify config extensions mirage-spicy-lyrics-fix.js
```

```bash
spicetify config extensions zh-ui.js
```

```bash
spicetify apply
```

两个 Mirage 修补只在用 Mirage 主题时有意义。`zh-ui.js` 不依赖主题。

不要直接用仓库里的 `config-xpui.ini` 覆盖你自己的配置：它的 `[Backup]` 段记录的是我那台电脑的 Spotify 版本。

## 歌词辅助程序（slt-lyrics-helper）

作用：把 Spotify 页面发出的歌词请求转发给 Spicy Lyrics 的开发者 API（`https://api.spicylyrics.org/v1/lyrics/{trackId}`）。这个 API 的密钥只接受不带 `Origin` 请求头的请求，而 Spotify 页面发不出这种请求，所以需要在本机转一道。

注意：它是给我本地改过的 SLT 用的（预翻下一首、一键翻译歌单时取歌词）。原版 SLT 不会调用它，单独装它没有作用。

安全方面：

- 只监听 `127.0.0.1:47321`，只接受来自 `https://xpui.app.spotify.com` 的请求，其他来源一律返回 403
- 只转发 `GET /v1/lyrics/{22 位 Spotify 曲目 ID}`，另有 `GET /health`
- 密钥存在 macOS 钥匙串里（service `slt-lyrics-helper`，account `spicy-lyrics-api`），页面不发送密钥，辅助程序不把它写到磁盘或日志里；钥匙串里没有密钥时返回 424
- 限速：一次只发一个请求，两次之间至少隔 1.1 秒，每 30 秒最多 25 次

需要 Node.js。plist 里写的是 Homebrew 的路径 `/opt/homebrew/bin/node`，如果你的 Node 在别处，要一起改。

1. 把 `local.slt-lyrics-helper.plist` 里的 `YOUR_USERNAME` 换成你的用户名，确认 `helper.mjs` 的路径正确。

2. 复制到 LaunchAgents：

```bash
cp slt-lyrics-helper/local.slt-lyrics-helper.plist ~/Library/LaunchAgents/
```

3. 把 Spicy Lyrics API 密钥存进钥匙串（会提示你输入，密钥不会留在命令历史里）：

```bash
security add-generic-password -U -s slt-lyrics-helper -a spicy-lyrics-api -w
```

4. 启动：

```bash
launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/local.slt-lyrics-helper.plist
```

5. 检查是否在运行：

```bash
curl -s -H 'Origin: https://xpui.app.spotify.com' http://127.0.0.1:47321/health
```

正常会返回 `{"ok":true,...,"hasKey":true}`。

停用：

```bash
launchctl bootout gui/$(id -u)/local.slt-lyrics-helper
```

删除钥匙串里的密钥：

```bash
security delete-generic-password -s slt-lyrics-helper -a spicy-lyrics-api
```

## 缓存导出脚本

```bash
python3 slt-cache-backups/extract-slt-cache.py <Local Storage 的 leveldb 目录> <输出文件.json>
```

它只读取目录里的 `.ldb` 和 `.log` 文件，不修改它们。导出的是 SLT 存在 Local Storage 里的这几类条目：整首翻译缓存（`slt-track-cache:*`）、单句翻译缓存（`spicy-lyric-translator:translation-cache`）和 `spicy-lyric-translator:word` 开头的条目。运行结束时会打印条目总数、整首缓存的数量和其余条目的键名。

导出的文件里有歌词和译文，不要公开分享。
