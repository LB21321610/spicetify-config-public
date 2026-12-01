# spicetify-config-public

中文 | [English](README.en.md)

我自己在用的 Spicetify 配置，外加几个小扩展，主要是给 [Spicy Lyrics](https://github.com/Spikerko/spicy-lyrics) 和 Spicy Lyric Translator（SLT）打补丁、做汉化。🎧

我的环境是 macOS，Spotify 1.3.11，Spicetify 2.46.4，Spicy Lyrics 6.6.0，主题用的是 Marketplace 里的 Mirage。别的版本我没试过，不保证能用。

这些东西是我在 Claude（Anthropic 的 AI 助手）帮助下一点点折腾出来的，不少代码和这份 README 都出自我们的对话。🤖

## ⚠️ 这里没有 SLT

我本地的 SLT 是改过的版本，但没法放上来：SLT 的许可证（SLT Source-Available License v1.0）不允许公开发布修改版。想用 SLT 的话，去原作者那里装：[7xeh/SpicyLyricTranslator](https://github.com/7xeh/SpicyLyricTranslator)。

## 📁 仓库里有什么

| 文件 | 用途 |
| --- | --- |
| `Extensions/mirage-calm-image-fix.js` | Mirage 的 calm 模式会暂停所有动画，可 Spotify 的封面图是靠淡入动画显示的，一暂停就一直透明。这个扩展让图片的动画照常跑。 |
| `Extensions/mirage-spicy-lyrics-fix.js` | Mirage 会把带渐变背景的宽元素的背景图强制去掉，偏偏 Spicy Lyrics 的当前行（尤其是折成两行的）是用渐变填充文字的，结果几乎看不见。这个扩展把 Spicy Lyrics 自己的渐变加回去。 |
| `Extensions/zh-ui.js` | 把 Spicy Lyrics 和 SLT 的英文界面换成简体中文。只换词表里的界面文字和几种固定句式，歌词、歌名和用户内容都不碰。 |
| `slt-lyrics-helper/` | 本机歌词辅助程序和它的开机自启配置，见下面。 |
| `slt-cache-backups/extract-slt-cache.py` | 从 Spotify 的 Local Storage（leveldb 格式）里导出 SLT 的缓存，见下面。 |
| `config-xpui.ini` | 我的 Spicetify 配置，看看就好。路径里的 `YOUR_USERNAME` 是占位符。 |
| `Themes/marketplace/color.ini` | Marketplace 自己生成的。 |

## 🧩 装扩展

```bash
cp Extensions/mirage-calm-image-fix.js Extensions/mirage-spicy-lyrics-fix.js Extensions/zh-ui.js ~/.config/spicetify/Extensions/
spicetify config extensions mirage-calm-image-fix.js
spicetify config extensions mirage-spicy-lyrics-fix.js
spicetify config extensions zh-ui.js
spicetify apply
```

两个 Mirage 补丁只有用 Mirage 主题时才有意义，`zh-ui.js` 什么主题都能用。

别直接拿仓库里的 `config-xpui.ini` 覆盖自己的配置，它的 `[Backup]` 段记的是我电脑上的 Spotify 版本。

## 🔌 歌词辅助程序

Spicy Lyrics 开发者 API（`https://api.spicylyrics.org/v1/lyrics/{trackId}`）的密钥只接受不带 `Origin` 请求头的请求，Spotify 页面里发不出这种请求，所以只好在本机转一手。

它是给我本地改过的 SLT 用的（预翻下一首、一键翻译歌单时取歌词）。原版 SLT 不会去调它，单装它没什么用。

<details>
<summary>它会做什么、不会做什么（点开看）</summary>

- 只监听 `127.0.0.1:47321`，只认来自 `https://xpui.app.spotify.com` 的请求，别的来源一律 403
- 只转发 `GET /v1/lyrics/{22 位 Spotify 曲目 ID}`，另外有个 `GET /health`
- 密钥放在 macOS 钥匙串里（service `slt-lyrics-helper`，account `spicy-lyrics-api`）。页面不发送密钥，辅助程序也不把它写进磁盘或日志；钥匙串里没有密钥时返回 424
- 限速：一次只发一个请求，两次之间至少隔 1.1 秒，每 30 秒最多 25 次

</details>

<details>
<summary>安装步骤（点开看）</summary>

需要 Node.js。plist 里写的是 Homebrew 的路径 `/opt/homebrew/bin/node`，你的 Node 装在别处的话要一起改。

1. 把 `slt-lyrics-helper/local.slt-lyrics-helper.plist` 里的 `YOUR_USERNAME` 换成你的用户名，再确认 `helper.mjs` 的路径对不对。

2. 复制到 LaunchAgents：

   ```bash
   cp slt-lyrics-helper/local.slt-lyrics-helper.plist ~/Library/LaunchAgents/
   ```

3. 把 Spicy Lyrics API 密钥存进钥匙串。它会提示你输入，密钥不会留在命令历史里：

   ```bash
   security add-generic-password -U -s slt-lyrics-helper -a spicy-lyrics-api -w
   ```

4. 启动：

   ```bash
   launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/local.slt-lyrics-helper.plist
   ```

5. 看看在不在跑，正常会返回 `{"ok":true,...,"hasKey":true}`：

   ```bash
   curl -s -H 'Origin: https://xpui.app.spotify.com' http://127.0.0.1:47321/health
   ```

不想用了：

```bash
launchctl bootout gui/$(id -u)/local.slt-lyrics-helper
security delete-generic-password -s slt-lyrics-helper -a spicy-lyrics-api
```

</details>

## 💾 缓存导出脚本

<details>
<summary>用法（点开看）</summary>

```bash
python3 slt-cache-backups/extract-slt-cache.py <Local Storage 的 leveldb 目录> <输出文件.json>
```

它只读目录里的 `.ldb` 和 `.log` 文件，不改它们。导出的是 SLT 存在 Local Storage 里的三类条目：整首翻译缓存（`slt-track-cache:*`）、单句翻译缓存（`spicy-lyric-translator:translation-cache`）和 `spicy-lyric-translator:word` 开头的条目。跑完会打印条目总数、整首缓存的数量和其余条目的键名。

</details>

> [!WARNING]
> 导出的文件里有歌词和译文，别公开分享。

## 🙏 致谢

- [Spotify](https://www.spotify.com)：一切的起点，没有它就没得折腾。
- [Spicetify](https://github.com/spicetify/cli)：让 Spotify 客户端可以随便改，这个仓库的所有东西都建立在它上面。
- [Spicy Lyrics](https://github.com/Spikerko/spicy-lyrics)：逐字滚动的歌词全靠它。
- [Spicy Lyric Translator](https://github.com/7xeh/SpicyLyricTranslator)（作者 7xeh）：歌词翻译的底子，我只是在上面改了改。
- Mirage 主题：好看。
- Claude 和 [Claude Code](https://github.com/anthropics/claude-code)：陪我查了不少 bug，这里的不少代码和这份 README 都是一起写出来的。❤️

## 📜 免责声明

- 这是我的个人配置，和 Spotify、Spicetify、Spicy Lyrics、Spicy Lyric Translator、Mirage、Anthropic 都没有关系，也没有得到它们的认可或支持。
- Spotify 是 Spotify AB 的商标，其他名称归各自的所有者。
- 用 Spicetify 修改 Spotify 客户端可能违反 Spotify 的使用条款，用不用请自己判断。
- 代码按现状提供，不保证能用，也不对使用后果负责，包括账号问题和数据丢失。
- 歌词辅助程序要用你自己的 Spicy Lyrics API 密钥，请遵守 Spicy Lyrics API 的使用条款。
- 歌词和译文的版权归原作者，导出的缓存只适合自己留着用。
