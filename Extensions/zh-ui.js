// Simplified Chinese UI for Spicy Lyrics and Spicy Lyric Translator.
// Replaces exact English UI strings in the page; lyric text is never touched.
(() => {
  "use strict";

  // Elements whose text is lyrics, song info or user content: never translated.
  const SKIP = [
    "script", "style", "textarea", "input", "code", "pre", "[contenteditable]",
    ".LyricsContainer", ".VirtualLyricsContainer", ".line", ".word", ".musical-line",
    ".SongName", ".Artists", ".song-info-profile-section",
    ".slt-original-line", ".slt-replace-line", ".slt-romanization-line",
    ".slt-interleaved-translation", ".slt-sync-translation", ".slt-learning-row",
    ".slt-learning-translation", ".slt-lyrics-col", ".slt-lyrics-sample",
    ".slt-lyrics-info-value", ".slt-cache-item-title", ".slt-cache-item-artist",
    ".slt-ut-src", ".slt-ut-roman", ".slt-ut-auto", ".slt-fe-context", ".slt-fe-preview",
    ".slt-fe-word", ".slt-furigana-line", ".slt-furigana-text-line", ".slt-upd-hl-text",
    ".slt-m-rule-source"
  ].join(",");

  const LANG = {
    "Afrikaans": "南非荷兰语", "Albanian": "阿尔巴尼亚语", "Amharic": "阿姆哈拉语", "Arabic": "阿拉伯语",
    "Armenian": "亚美尼亚语", "Azerbaijani": "阿塞拜疆语", "Basque": "巴斯克语", "Belarusian": "白俄罗斯语",
    "Bengali": "孟加拉语", "Bosnian": "波斯尼亚语", "Bulgarian": "保加利亚语", "Burmese": "缅甸语",
    "Catalan": "加泰罗尼亚语", "Cebuano": "宿务语", "Chinese": "中文", "Chinese (Simplified)": "简体中文",
    "Chinese (Traditional)": "繁体中文", "Corsican": "科西嘉语", "Croatian": "克罗地亚语", "Czech": "捷克语",
    "Danish": "丹麦语", "Dutch": "荷兰语", "English": "英语", "Esperanto": "世界语", "Estonian": "爱沙尼亚语",
    "Finnish": "芬兰语", "French": "法语", "Galician": "加利西亚语", "Georgian": "格鲁吉亚语",
    "German": "德语", "Greek": "希腊语", "Gujarati": "古吉拉特语", "Haitian Creole": "海地克里奥尔语",
    "Hausa": "豪萨语", "Hawaiian": "夏威夷语", "Hebrew": "希伯来语", "Hindi": "印地语", "Hmong": "苗语",
    "Hungarian": "匈牙利语", "Icelandic": "冰岛语", "Igbo": "伊博语", "Indonesian": "印尼语",
    "Irish": "爱尔兰语", "Italian": "意大利语", "Japanese": "日语", "Javanese": "爪哇语",
    "Kannada": "卡纳达语", "Kazakh": "哈萨克语", "Khmer": "高棉语", "Kinyarwanda": "卢旺达语",
    "Korean": "韩语", "Kurdish": "库尔德语", "Kyrgyz": "吉尔吉斯语", "Lao": "老挝语", "Latin": "拉丁语",
    "Latvian": "拉脱维亚语", "Lithuanian": "立陶宛语", "Luxembourgish": "卢森堡语",
    "Macedonian": "马其顿语", "Malagasy": "马达加斯加语", "Malay": "马来语", "Malayalam": "马拉雅拉姆语",
    "Maltese": "马耳他语", "Maori": "毛利语", "Marathi": "马拉地语", "Mongolian": "蒙古语",
    "Myanmar (Burmese)": "缅甸语", "Nepali": "尼泊尔语", "Norwegian": "挪威语",
    "Nyanja (Chichewa)": "齐切瓦语", "Odia (Oriya)": "奥里亚语", "Pashto": "普什图语",
    "Persian": "波斯语", "Polish": "波兰语", "Portuguese": "葡萄牙语", "Punjabi": "旁遮普语",
    "Romanian": "罗马尼亚语", "Russian": "俄语", "Samoan": "萨摩亚语", "Scots Gaelic": "苏格兰盖尔语",
    "Serbian": "塞尔维亚语", "Sesotho": "塞索托语", "Shona": "绍纳语", "Sindhi": "信德语",
    "Sinhala": "僧伽罗语", "Slovak": "斯洛伐克语", "Slovenian": "斯洛文尼亚语", "Slovene": "斯洛文尼亚语",
    "Somali": "索马里语", "Spanish": "西班牙语", "Sundanese": "巽他语", "Swahili": "斯瓦希里语",
    "Swedish": "瑞典语", "Tagalog": "他加禄语", "Tagalog (Filipino)": "他加禄语（菲律宾语）",
    "Tajik": "塔吉克语", "Tamil": "泰米尔语", "Tatar": "鞑靼语", "Telugu": "泰卢固语", "Thai": "泰语",
    "Turkish": "土耳其语", "Turkmen": "土库曼语", "Ukrainian": "乌克兰语", "Urdu": "乌尔都语",
    "Uyghur": "维吾尔语", "Uzbek": "乌兹别克语", "Valencian": "瓦伦西亚语", "Vietnamese": "越南语",
    "Welsh": "威尔士语", "Xhosa": "科萨语", "Yiddish": "意第绪语", "Yoruba": "约鲁巴语", "Zulu": "祖鲁语"
  };

  const SLT = {
    "A patch for this version is ready": "此版本的补丁已就绪",
    "About": "关于", "Accept": "接受", "Actions": "操作", "Active": "活跃",
    "Add its key under Providers if it needs one.": "如需密钥，请在“翻译服务”中添加。",
    "After this song": "这首歌结束后", "All": "全部", "All caught up": "没有新消息",
    "All translation services failed": "所有翻译服务都失败了",
    "Also Translate Background Vocals": "同时翻译背景和声",
    "Always use them": "始终使用", "And its repeats": "及其重复行",
    "Apply and reload": "应用并重新加载", "Apply to": "应用于",
    "Ask the model for the regional variant of the target language. Only available on AI providers that accept written instructions.": "让模型使用目标语言的地区变体。仅适用于接受文字指令的 AI 翻译服务。",
    "API key": "API 密钥", "Auto": "自动", "Auto-Translate on Song Change": "切歌时自动翻译",
    "Auto-detect (default)": "自动检测（默认）", "Automatic (default)": "自动（默认）",
    "Automatic breaks lines down ahead of playback, about ten lines per request. On demand only asks the provider when you click a card or press the breakdown shortcut, which keeps AI providers well inside their rate limits.": "“自动”会在播放前提前拆解歌词，每次请求约十行。“仅按需”只在你点击卡片或按下拆解快捷键时才请求，能让 AI 服务远离频率限制。",
    "Behaviour": "行为", "Below each line (default)": "显示在每行下方（默认）",
    "Between Simplified and Traditional Chinese, show the converted lyrics in place of the original instead of below it.": "在简体和繁体中文之间转换时，用转换后的歌词替换原文，而不是显示在下方。",
    "Break Down Current Line": "拆解当前行",
    "Browse cached translations": "浏览已缓存的翻译", "Browse lyrics": "浏览歌词", "Browse translations": "浏览翻译",
    "Cache": "缓存", "Cached": "已缓存", "Cached lyrics": "已缓存的歌词",
    "Cached translations deleted": "已删除缓存的翻译", "Cancel": "取消", "Changelog": "更新日志",
    "Changing this translates the current song again": "更改后会重新翻译当前歌曲",
    "Check failed": "检查失败", "Check for Updates": "检查更新", "Check for updates": "检查更新",
    "Clear": "清除", "Clear All Cached Translations": "清除所有缓存的翻译", "Clear Cache": "清除缓存",
    "Clear all": "全部清除", "Clear all lines": "清空所有行", "Clear filter": "清除筛选",
    "Clear lyrics cache": "清除歌词缓存",
    "Click a reading to change it. Kanji without a reading show a ?. Clicks on readings will not seek while this is on.": "点击读音即可修改。没有读音的汉字会显示“?”。开启时点击读音不会跳转播放位置。",
    "Click again to clear": "再次点击以清除", "Click again to delete": "再次点击以删除",
    "Click the box and press a key combination. Backspace turns the shortcut off.": "点击输入框并按下组合键。按退格键可关闭该快捷键。",
    "Close": "关闭", "Close the top window": "关闭最上层窗口",
    "Connected": "已连接", "Connection": "连接", "Connection Status": "连接状态",
    "Connection error": "连接错误", "Connection failed": "连接失败",
    "Controls output randomness (0.0 = deterministic, 2.0 = highly creative)": "控制输出的随机性（0.0 = 完全确定，2.0 = 非常有创意）",
    "Copied!": "已复制！", "Copy JSON": "复制 JSON", "Copy Lyrics": "复制歌词",
    "Copy the automatic translation into the box to tweak it": "把自动翻译复制到输入框里再修改",
    "Copy translation": "复制翻译",
    "Could not load cached translation for this track": "无法加载这首歌的缓存翻译",
    "Couldn't check for updates": "无法检查更新", "Couldn't clear the Spicy Lyrics cache": "无法清除 Spicy Lyrics 缓存",
    "Couldn't copy to the clipboard": "无法复制到剪贴板", "Couldn't load the changelog": "无法加载更新日志",
    "Couldn't save the reading": "无法保存读音", "Couldn't save your translation": "无法保存你的翻译",
    "Couldn't translate this song": "无法翻译这首歌",
    "Custom": "自定义", "Custom API": "自定义 API", "Custom API Format": "自定义 API 格式",
    "Custom API Key (optional)": "自定义 API 密钥（可选）", "Custom API Model (optional)": "自定义 API 模型（可选）",
    "Custom API URL": "自定义 API 地址",
    "Custom API URL not configured. Set it in Settings.": "未配置自定义 API 地址，请在设置中填写。",
    "Claude (Anthropic) API key not configured. Set it in Settings.": "未配置 Claude (Anthropic) API 密钥，请在设置中填写。",
    "DeepL API key not configured. Set it in Settings.": "未配置 DeepL API 密钥，请在设置中填写。",
    "Gemini API key not configured. Set it in Settings.": "未配置 Gemini API 密钥，请在设置中填写。",
    "Grok (xAI) API key not configured. Set it in Settings.": "未配置 Grok (xAI) API 密钥，请在设置中填写。",
    "OpenAI API key not configured. Set it in Settings.": "未配置 OpenAI API 密钥，请在设置中填写。",
    "Invalid LibreTranslate URL format. Set it in Settings.": "LibreTranslate 地址格式无效，请在设置中修改。",
    "Claude (Anthropic) API Key": "Claude (Anthropic) API 密钥", "Claude Model": "Claude 模型",
    "DeepL API Key": "DeepL API 密钥", "DeepL Compatible": "DeepL 兼容",
    "Gemini API Key": "Gemini API 密钥", "Gemini Compatible": "Gemini 兼容", "Gemini Model": "Gemini 模型",
    "Gemini Temperature": "Gemini 温度", "Grok (xAI) API Key": "Grok (xAI) API 密钥", "Grok Model": "Grok 模型",
    "OpenAI API Key": "OpenAI API 密钥", "OpenAI Compatible": "OpenAI 兼容", "OpenAI Model": "OpenAI 模型",
    "LibreTranslate API Key": "LibreTranslate API 密钥", "LibreTranslate Compatible": "LibreTranslate 兼容",
    "LibreTranslate URL": "LibreTranslate 地址", "Generic JSON": "通用 JSON",
    "LibreTranslate API key required for hosted LibreTranslate. Set a key or use a self-hosted URL.": "托管版 LibreTranslate 需要 API 密钥。请填写密钥或使用自建地址。",
    "Delete": "删除", "Delete all translations": "删除所有翻译", "Details": "详情",
    "Dictionary readings": "词典读音", "Direction": "方向", "Disable Translation": "关闭翻译",
    "Discard changes?": "放弃更改？", "Disconnected": "已断开", "Dismiss": "忽略",
    "Don't Translate": "不翻译", "Don't translate": "不翻译", "Done": "完成", "Down": "下",
    "Duration": "时长", "Enable Translation": "开启翻译", "Errors and warnings only": "仅错误和警告",
    "Every line already has an automatic translation.": "每一行都已有自动翻译。",
    "Everything is back the way it was.": "已全部恢复原样。",
    "Everything is on its default. API keys are left out.": "所有设置都是默认值。API 密钥未包含在内。",
    "Everything that differs from the defaults": "所有与默认值不同的设置",
    "Exported from Spicy Lyric Translator": "导出自 Spicy Lyric Translator",
    "Failed": "失败", "Failed to delete cache item": "删除缓存项失败", "Failed to load changelog": "加载更新日志失败",
    "Failed to open cached lyrics viewer": "无法打开缓存歌词查看器",
    "Fill lines": "填充行", "Fills empty lines": "填充空行", "Filter settings": "筛选设置",
    "Fix reading": "修正读音", "Fixing furigana": "修正假名注音", "From the lyrics file": "来自歌词文件",
    "Furigana": "假名注音", "Furigana couldn't load": "假名注音加载失败",
    "Get a free key at deepl.com/pro-api": "在 deepl.com/pro-api 免费获取密钥",
    "Get a key at aistudio.google.com/apikey (AIza... and AQ... keys both work)": "在 aistudio.google.com/apikey 获取密钥（AIza... 和 AQ... 开头的都可以）",
    "Get a key at console.anthropic.com": "在 console.anthropic.com 获取密钥",
    "Get a key at console.x.ai": "在 console.x.ai 获取密钥",
    "Get a word-by-word breakdown of this line": "逐词拆解这一行", "Go to": "前往",
    "Google Translate": "谷歌翻译", "Hide": "隐藏", "Hide Learning Mode": "隐藏学习模式",
    "Hide changelog": "隐藏更新日志", "Hide repeated lines": "隐藏重复行", "Hold P": "按住 P",
    "Hold to peek at the lyrics (or hold P)": "按住可透视后面的歌词（或按住 P）",
    "How and when your lyrics get translated.": "歌词何时翻译、如何翻译。",
    "How translated lyrics are displayed. None still translates and caches, but leaves the lyrics untouched - pairs with Learning Mode, which shows the translation itself.": "翻译后的歌词如何显示。“无”仍会翻译并缓存，但不改动歌词，适合搭配会自行显示翻译的学习模式。",
    "Ignore them": "忽略", "Instrumental": "纯音乐", "Interface": "界面",
    "It only applies to a different provider or language.": "只适用于其他翻译服务或语言。",
    "It's on your Don't Translate list.": "它在你的“不翻译”列表里。",
    "Keep original": "保留原文", "Keep the automatic translation": "保留自动翻译",
    "Language": "语言", "Languages": "语言", "Learning": "学习",
    "Learning Mode (word-by-word breakdown)": "学习模式（逐词拆解）", "Learning Mode Breakdowns": "学习模式拆解方式",
    "Learning Mode cards hidden": "已隐藏学习模式卡片", "Learning Mode cards shown": "已显示学习模式卡片",
    "Learning Mode on": "学习模式已开启",
    "Learning Mode turned on - display None hides translations, so the cards show them instead": "已开启学习模式：显示方式为“无”时会隐藏翻译，因此改由卡片显示",
    "Leave a line empty to keep the automatic translation. Repeated lines share one translation, hover a repeat tag to unlink that spot and translate it on its own. \"Keep original\" shows no translation under that line. Your translations stay on this device and survive clearing the cache.": "留空某行即保留自动翻译。重复的行共用同一个翻译，将鼠标悬停在重复标签上可单独取消关联并翻译。“保留原文”表示该行下方不显示翻译。你的翻译保存在本机，清除缓存也不会丢失。",
    "Left": "左", "Library": "资料库", "Lines": "行",
    "Loading cache...": "正在加载缓存…", "Loading...": "正在加载…", "Lyrics Language": "歌词语言",
    "Lyrics Spicy Lyrics downloaded. Clearing makes it fetch fresh copies, which can fix out-of-sync or wrong lyrics.": "Spicy Lyrics 下载的歌词。清除后会重新获取，可修复不同步或错误的歌词。",
    "Lyrics already in target language": "歌词已是目标语言", "Lyrics file": "歌词文件",
    "Lyrics stay in their original language": "歌词保持原语言",
    "Lyrics will be downloaded again as songs play.": "播放歌曲时会重新下载歌词。",
    "Model": "模型",
    "Models available to your API key, refreshed automatically": "你的 API 密钥可用的模型，自动刷新",
    "Models available to your API key, refreshed automatically. Flash-Lite is fastest; Flash is balanced; Pro is best for harder lyrics": "你的 API 密钥可用的模型，自动刷新。Flash-Lite 最快，Flash 均衡，Pro 最适合难懂的歌词",
    "Models available to your API key, refreshed automatically. Haiku is fastest and cheapest; Sonnet balances cost and quality; Opus is best for nuanced lyrics": "你的 API 密钥可用的模型，自动刷新。Haiku 最快最便宜，Sonnet 兼顾成本和质量，Opus 最适合细腻的歌词",
    "Models available to your API key, refreshed automatically. Mini/nano models are fastest and cheapest": "你的 API 密钥可用的模型，自动刷新。mini/nano 模型最快最便宜",
    "More": "更多", "No automatic translation": "无自动翻译", "No changes": "无更改",
    "No line to break down yet": "暂无可拆解的行", "No lyrics to translate": "没有可翻译的歌词",
    "No reminders until the next release": "下个版本前不再提醒",
    "No translation will show for this line": "这一行不会显示翻译",
    "None": "无", "None (original lyrics only)": "无（仅原歌词）", "Not now": "以后再说", "Not set": "未设置",
    "Nothing matches that.": "没有匹配项。", "Nothing to save": "没有需要保存的内容",
    "Notifications": "通知",
    "Notifications, keyboard shortcuts, and the badges shown around the lyrics.": "通知、键盘快捷键以及歌词周围显示的标记。",
    "Notify When Lyrics Are Already in Target Language": "歌词已是目标语言时通知",
    "Notify When a Song Is Translated": "歌曲翻译完成时通知",
    "Off": "关", "Oldest": "最早", "On": "开", "On demand only": "仅按需",
    "One line per lyric line, ready to paste back in later.": "每行歌词对应一行，方便以后粘贴回来。",
    "One per line": "每行一个", "Open": "打开", "Open release page": "打开发布页",
    "Open the song in Spicy Lyrics so its lines can be loaded, then try again.": "请先在 Spicy Lyrics 中打开这首歌以加载歌词，然后重试。",
    "Opening cached track": "正在打开缓存的歌曲", "Opening...": "正在打开…",
    "Original lyrics unavailable": "原歌词不可用", "Parallel Translation Requests": "并行翻译请求数",
    "Paste your translation here, one line per lyric line. Blank lines are skipped.": "在此粘贴你的翻译，每行歌词对应一行。空行会被跳过。",
    "Patch ready": "补丁已就绪", "Peek at the lyrics behind this window": "透视此窗口后面的歌词",
    "Per-Language Targets": "按语言设置目标",
    "Pick a different target for songs in a specific language, like Simplified Chinese to Traditional Chinese. Every other language uses Target Language.": "为特定语言的歌曲设置不同的目标语言，例如简体中文转繁体中文。其他语言使用“目标语言”。",
    "Ping": "延迟", "Plain text": "纯文本", "Play": "播放", "Play a song first": "请先播放一首歌",
    "Press a shortcut": "按下快捷键", "Provider": "翻译服务", "Provider failed": "翻译服务出错", "Providers": "翻译服务",
    "Reading": "读音", "Release page": "发布页", "Reload": "重新加载", "Reload now": "立即重新加载",
    "Remind me in 4 hours": "4 小时后提醒我", "Remind me tomorrow": "明天提醒我", "Remove": "移除",
    "Replace": "替换", "Replace Lyrics When Only the Script Changes": "仅字形变化时替换歌词",
    "Requests the word-by-word breakdown for the line playing now, in either breakdown mode.": "请求当前播放行的逐词拆解，两种拆解方式下都可用。",
    "Required for hosted libretranslate.com": "使用托管的 libretranslate.com 时必填",
    "Reset all to defaults": "全部恢复默认", "Reset to default": "恢复默认",
    "Restart Spotify to finish updating.": "重启 Spotify 以完成更新。", "Retranslates": "重新翻译",
    "Revert": "还原", "Review changes": "查看更改", "Review everything you changed": "查看你改过的所有设置",
    "Right": "右", "Romanization": "罗马音", "Round-trip latency to SLT server": "到 SLT 服务器的往返延迟",
    "Same version, a few fixes. It takes one quick reload.": "版本不变，修复了一些问题，只需快速重新加载一次。",
    "Save": "保存", "Save Edits": "保存修改", "Save failed": "保存失败", "Saved!": "已保存！",
    "Search": "搜索", "Search Spicy Lyric Translator": "搜索 Spicy Lyric Translator", "Search everything": "搜索全部",
    "Settings": "设置", "Settings sections": "设置分区",
    "Share one translation with the other repeats again": "重新与其他重复行共用一个翻译",
    "Shortcuts": "快捷键", "Show Connection Status": "显示连接状态", "Show Furigana": "显示假名注音",
    "Show Learning Mode": "显示学习模式", "Show Learning Mode to break lines down": "显示学习模式以拆解歌词",
    "Show Romanization": "显示罗马音", "Show Translation Quality Indicator": "显示翻译质量指示",
    "Translation Size": "翻译字号", "Translation Opacity": "翻译不透明度",
    "Blur Translations of Other Lines": "模糊非当前行的翻译",
    "Size of translation lines, as a share of the original lyric size. Original lyrics are not changed.": "翻译行的字号，按原歌词字号的百分比计算。原歌词不变。",
    "Opacity of translation lines. The same value is used for the current line and for lines already sung or not yet sung.": "翻译行的不透明度。当前行、已唱和未唱的行都用同一个值。",
    "Blur translation lines that are not being sung, the same way Spicy Lyrics blurs the original lyrics.": "模糊不在演唱的翻译行，效果和 Spicy Lyrics 模糊原歌词相同。",
    "Show changelog": "显示更新日志", "Show no translation under this line": "这一行下方不显示翻译",
    "Show or hide": "显示或隐藏",
    "Show the \"Lyrics already in ...\" pop-up when a song is skipped because it is already in the language you translate to.": "歌曲因已是目标语言而被跳过时，显示“歌词已是……”弹窗。",
    "Show the pop-up confirming a song was translated.": "歌曲翻译完成时显示确认弹窗。",
    "Show the pronunciation line (pinyin, romaji, ...) alongside the translation, when the lyrics provider supplies one": "歌词来源提供发音时，在翻译旁显示发音行（拼音、罗马字等）",
    "Show this setting": "显示此设置",
    "Shows or hides the Learning Mode cards. Turns Learning Mode on if it is off.": "显示或隐藏学习模式卡片。如果学习模式未开启，会自动开启。",
    "Size": "大小", "Skip this patch": "跳过此补丁", "Skip this version": "跳过此版本",
    "Some TTML lyrics come with their own translation. SLT shows it instead of a machine translation. Lines it doesn't cover are still translated, and your own edits always win.": "部分 TTML 歌词自带翻译，SLT 会优先显示它而非机器翻译。未覆盖的行仍会翻译，你自己的修改始终优先。",
    "Songs": "歌曲", "Songs in these languages are left as they are. Add the languages you already read.": "这些语言的歌曲保持原样。请添加你能看懂的语言。",
    "Songs will be translated fresh the next time they play.": "下次播放时歌曲会重新翻译。",
    "Source": "来源", "Source: The translation inside the lyrics file": "来源：歌词文件自带的翻译",
    "Source: Your translation": "来源：你的翻译", "Space": "空格",
    "Spicy Lyric Translator settings": "Spicy Lyric Translator 设置", "Spicy Lyrics cache": "Spicy Lyrics 缓存",
    "Spicy Lyrics cache cleared": "已清除 Spicy Lyrics 缓存", "Spicy Lyrics entry": "Spicy Lyrics 条目",
    "Spicy Lyrics is only showing the romanized line for this song, so there is nothing to translate from.": "Spicy Lyrics 这首歌只显示了罗马音，没有可翻译的原文。",
    "Spicy Lyrics lyrics": "Spicy Lyrics 歌词",
    "Spotify refused to store it. Clearing cached translations may free up space.": "Spotify 拒绝保存。清除缓存的翻译可能会腾出空间。",
    "Start from the automatic translation": "从自动翻译开始", "Start typing to search.": "输入即可搜索。",
    "Static": "静态", "Storage": "存储", "Sung": "已唱", "Syllable": "逐音节",
    "Target Language": "目标语言",
    "The Japanese dictionary failed to download. It tries again in a minute, or when you turn furigana back on.": "日语词典下载失败。一分钟后或重新开启假名注音时会再试。",
    "The language the lyrics are written in. Leave on Auto-detect unless songs keep getting the wrong language. To fix a single song, use \"This song is in\" from the right-click menu on the translate button.": "歌词所用的语言。除非经常识别错误，否则保持“自动检测”。要修正单首歌，请在翻译按钮的右键菜单中使用“这首歌的语言是”。",
    "The language you read in, how translations sit on the lyrics, and when they run.": "你阅读的语言、翻译在歌词上如何显示以及何时翻译。",
    "The translation service did not answer.": "翻译服务没有响应。",
    "The update couldn't be installed. Restart Spotify to try again.": "更新无法安装。请重启 Spotify 后重试。",
    "The update is downloaded, not applied yet": "更新已下载，尚未应用",
    "This copy was installed by hand, so grab the new build from the release page.": "此副本为手动安装，请从发布页获取新版本。",
    "This line": "这一行", "This song is back to automatic translation.": "这首歌已恢复自动翻译。",
    "This song is in": "这首歌的语言是", "Toggle Learning Mode": "切换学习模式", "Toggle Translation": "切换翻译",
    "Tokens (in/out)": "Token（输入/输出）", "Total users with extension installed": "安装了此扩展的用户总数",
    "Track ID:": "歌曲 ID：", "Track Length": "歌曲时长",
    "Translate the smaller background-vocal lines too, and show each translation under its line. Only lyrics with separate background vocals have them.": "也翻译较小的背景和声行，并把译文显示在各行下方。仅对有单独背景和声的歌词有效。",
    "Translate this repeat on its own without changing the others": "单独翻译这个重复行，不影响其他行",
    "Translate this song again": "重新翻译这首歌", "Translate this song yourself": "自己翻译这首歌",
    "Translated": "已翻译", "Translation": "翻译", "Translation API": "翻译服务", "Translation Display": "翻译显示方式",
    "Translation Display switched back to Replace - display None only makes sense with Learning Mode": "翻译显示方式已切回“替换”：“无”只在学习模式下有意义",
    "Translation cache": "翻译缓存", "Translation copied": "已复制翻译",
    "Translation endpoint or compatible API base URL": "翻译接口或兼容 API 的基础地址",
    "Translation failed. Please try again later.": "翻译失败，请稍后再试。", "Translation failed:": "翻译失败：",
    "Translation off": "翻译已关闭", "Translation on": "翻译已开启", "Translations": "翻译",
    "Translations From the Lyrics File": "歌词文件自带的翻译",
    "Translations and lyrics saved on this device.": "保存在本机的翻译和歌词。",
    "Translations come back once the connection does. Songs you already translated still work.": "连接恢复后翻译就会回来。已翻译过的歌曲仍可正常显示。",
    "Try again": "重试", "Try it": "试试", "Turn translation off": "关闭翻译", "Turn translation on": "开启翻译",
    "Turn translation on or off": "开启或关闭翻译", "Type": "类型", "Undo": "撤销", "Undone": "已撤销",
    "Unknown": "未知", "Unknown error": "未知错误", "Up": "上", "Up to date": "已是最新",
    "Update after this song": "这首歌结束后更新", "Update and reload": "更新并重新加载",
    "Update didn't install": "更新未安装", "Update queued": "更新已排队",
    "Update server could not be reached": "无法连接更新服务器", "Updates": "更新",
    "Updates are disabled in this local build.": "此本地版本已禁用更新。",
    "Updates, warnings and errors land here so you never miss one.": "更新、警告和错误都会汇总在这里，不会错过。",
    "Use Regional Variant": "使用地区变体", "Use automatic": "使用自动翻译",
    "Use the hosted endpoint with a key, or a self-hosted URL without one": "使用托管接口需填密钥，自建地址则不需要",
    "Use when in my language (default)": "是我的语言时使用（默认）", "Users installed": "安装用户数",
    "Version, updates, connection and shortcuts.": "版本、更新、连接和快捷键。",
    "View Cache": "查看缓存", "View Changelog": "查看更新日志", "View Lyrics": "查看歌词",
    "View Translation Cache": "查看翻译缓存", "What changed": "更新内容",
    "Which pop-up messages to show. Update prompts always appear, and warnings and errors are kept in the notification inbox either way.": "选择要显示哪些弹窗。更新提示总会出现，警告和错误也始终保留在通知收件箱中。",
    "Which service does the translating, plus its key and model.": "由哪个服务翻译，以及它的密钥和模型。",
    "Whole song": "整首歌",
    "Write the hiragana reading above the kanji in Japanese lyrics. Works with or without translation. The Japanese dictionary (about 18 MB) downloads the first time.": "在日语歌词的汉字上方标注平假名读音，开不开翻译都能用。首次使用会下载日语词典（约 18 MB）。",
    "You're offline": "你已离线", "You're up to date": "已是最新版本", "Your API keys were kept.": "你的 API 密钥已保留。",
    "Your Per-Language Targets leave it as it is.": "你的“按语言设置目标”规则让它保持原样。",
    "Your changes": "你的更改", "Your own translation is saved for the song that is playing.": "已为正在播放的歌曲保存你的翻译。",
    "Your translation": "你的翻译", "Your translation is saved": "你的翻译已保存",
    "Your translation was removed": "你的翻译已删除", "Yours": "你的",
    "Breakdown failed - click to try again": "拆解失败，点击重试",
    "Click for a word-by-word breakdown": "点击查看逐词拆解"
  };

  const SL = {
    "Advanced": "高级", "Animated Background": "动态背景", "App": "应用", "Appearance": "外观",
    "Applies once to": "仅应用一次于", "Apply to the current song only, until refresh": "仅应用于当前歌曲，刷新后失效",
    "Artist Header Visual": "艺人头图", "Artist Image": "艺人图片", "Artists": "艺人", "Back": "返回",
    "Background": "背景",
    "Background changes crossfade in place, including switching styles in Settings, and Cover Colors use the cover's deeper tones, changing with the song instead of a second later. Image backgrounds keep their edges instead of being cropped. Disable to bring back the sliding image transition and the brighter Cover Colors.": "背景切换（包括在设置里换样式）会原地淡入淡出，“封面颜色”使用封面更深的色调，并与歌曲同步变化而不是慢一秒。图片背景保留边缘而不被裁切。关闭则恢复滑动过渡和更亮的封面颜色。",
    "Bottom": "底部", "Center": "居中", "Cinema": "影院", "Cinema View": "影院视图",
    "Clear Stored Lyrics": "清除已保存的歌词", "Clear This Song's Cache": "清除这首歌的缓存", "Clear search": "清除搜索",
    "Clicking a line starts 300 ms before it, so Spotify's fade-in doesn't clip the first word. Best for rap and fast songs.": "点击某行时提前 300 毫秒开始播放，避免 Spotify 的淡入吞掉第一个字。适合说唱和快歌。",
    "Close Page": "关闭页面", "Close settings": "关闭设置", "Collapsed": "已收起", "Community lyrics": "社区歌词",
    "Confirm": "确认", "Confirm delete": "确认删除", "Copied": "已复制", "Copy details": "复制详情",
    "Could not retrieve TTML for this track.": "无法获取这首歌的 TTML。", "Couldn't copy": "无法复制",
    "Cover Art": "专辑封面", "Cover Colors": "封面颜色", "Credits Follow the Last Singer": "制作信息跟随最后的演唱者",
    "Current": "当前", "Currently playing": "正在播放", "Cyrillic": "西里尔字母", "Database": "数据库", "Days": "天",
    "Delete all saved lyrics. They are normally kept for up to 3 days.": "删除所有已保存的歌词。歌词通常最多保留 3 天。",
    "Developer": "开发者", "Developer Mode": "开发者模式", "Disable Romanization": "关闭罗马音",
    "Download TTML": "下载 TTML", "Dragging": "拖动中", "Drop the extra visual effects from the lyrics.": "去掉歌词的额外视觉效果。",
    "Drop the playing song's lyrics from memory only, so they load again.": "只从内存中清掉当前歌曲的歌词，让它重新加载。",
    "Drop to upload": "拖放以上传", "Duet Line Padding": "对唱行缩进", "Dynamic (Kawarp)": "动态（Kawarp）",
    "Dynamic (Kawarp) swirls the cover art in time with the music. Artist Image uses the artist's header photo, or the cover when there isn't one. None (Transparent) leaves the page see-through, so whatever is behind it shows.": "“动态（Kawarp）”会让专辑封面随音乐流动。“艺人图片”使用艺人头图，没有时用封面。“无（透明）”让页面透明，显示后面的内容。",
    "Dynamic Background": "动态背景", "Early Scroll": "提前滚动", "Early Scroll Time": "提前滚动时间",
    "Emphasis": "强调", "Enable Romanization": "开启罗马音", "Enabled": "已开启", "Enter Fullscreen": "进入全屏",
    "Error": "错误", "Error fetching lyrics": "获取歌词出错", "Error reading TTML file.": "读取 TTML 文件出错。",
    "Exit Expanded": "退出展开", "Expand Lyrics": "展开歌词", "Expanded": "已展开", "Experiments": "实验功能",
    "Explain why a song has no lyrics. Off hides it in the lyrics page, Fullscreen and Popup Lyrics, leaving just the song info. Errors still show their notice.": "说明歌曲为什么没有歌词。关闭后，歌词页、全屏和弹出歌词中都不显示，只留歌曲信息。出错时仍会显示提示。",
    "Extra logging and debug tools.": "额外的日志和调试工具。",
    "Features still being shaped. Turn one off if you prefer how things worked before.": "仍在打磨中的功能。如果更喜欢以前的样子，可以关掉。",
    "Filled": "已填充", "Forced off": "已强制关闭", "Frame Rate": "帧率",
    "Frames per second while the limit is on.": "开启限制时的每秒帧数。", "Fullscreen": "全屏",
    "Get help on Discord": "在 Discord 上获取帮助", "Glide from line to line instead of jumping.": "行与行之间平滑滑动，而不是跳动。",
    "Header": "顶部", "Heart": "收藏", "Hidden": "已隐藏", "Hide Lyrics": "隐藏歌词",
    "Hide Spotify's Lyrics Button": "隐藏 Spotify 自带的歌词按钮", "Hide When a Song Has No Lyrics": "歌曲没有歌词时隐藏",
    "Hide lines that have already been sung in Fullscreen and Cinema View.": "在全屏和影院视图中隐藏已唱过的行。",
    "High": "高", "Highlight on Hover": "悬停高亮", "Hold to see the lyrics behind the settings": "按住可透视设置后面的歌词",
    "Hours": "小时", "How far ahead of the line the scroll starts.": "在该行之前多早开始滚动。",
    "Image Blur": "图片模糊", "Indent each singer's lines toward their side, so duets read as two columns.": "把每位演唱者的行缩进到各自一侧，让对唱像两栏一样易读。",
    "Interface": "界面", "Join Split Words": "合并拆开的词", "Just once": "仅此一次",
    "Keep the media box from resizing while Forced Compact Mode is on.": "开启强制紧凑模式时，媒体框不改变大小。",
    "Lead": "主唱", "Leaving": "离开中", "Let lyrics open in a floating window.": "让歌词在浮动窗口中打开。",
    "Limit Frame Rate": "限制帧率", "Line": "逐行", "Lines": "行", "Loading Lyrics": "正在加载歌词",
    "Lock Media Box in Compact Mode": "紧凑模式下锁定媒体框", "Loop": "循环",
    "Lots of songs were requested in a short time, so we're holding off for a moment. Wait a few seconds and try again.": "短时间内请求了太多歌曲，稍等片刻。请等几秒后重试。",
    "Low": "低", "Lyrics": "歌词", "Lyrics Cache": "歌词缓存", "Lyrics Card": "歌词卡片",
    "Lyrics Loading Skeleton": "歌词加载占位", "Lyrics Manager": "歌词管理", "Lyrics View": "歌词视图",
    "Lyrics are temporarily unavailable": "歌词暂时不可用", "Lyrics aren't available with the DJ": "DJ 模式下没有歌词",
    "Lyrics need an internet connection the first time you play a song. Songs you've played recently still have theirs saved. Reconnect and try again.": "首次播放歌曲时需要联网获取歌词。最近播放过的歌曲仍有保存的歌词。请重新联网后再试。",
    "Lyrics only work on regular audio tracks for now. Switch this song to its audio version to see them.": "目前歌词只支持普通音频歌曲。请把这首歌切换到音频版本再查看。",
    "Made by": "制作者", "Metadata": "元数据", "Minimal Lyrics Mode": "极简歌词模式", "Months": "个月",
    "Music video lyrics aren't supported yet": "暂不支持音乐视频的歌词", "Muted": "已静音",
    "NPV Canvas Background": "正在播放视图 Canvas 背景", "New SliderBar Styling": "新版进度条样式",
    "New glass-like style for the SliderBar. Disable to revert back to the original one.": "进度条的新玻璃质感样式。关闭则恢复原样式。",
    "No Lyrics Notice": "无歌词提示", "No experiments right now.": "目前没有实验功能。",
    "No lyrics for local files": "本地文件没有歌词", "No lyrics for this song yet": "这首歌还没有歌词",
    "No lyrics saved yet": "还没有保存的歌词", "No track is currently playing.": "当前没有播放歌曲。",
    "None": "无", "None (Transparent)": "无（透明）", "Notice": "提示", "Notifications": "通知",
    "Now Bar left": "Now Bar 在左", "Now Bar right": "Now Bar 在右", "Now Playing Sidebar": "“正在播放”侧边栏",
    "Online": "在线", "Only applies to Artist Image and Cover Art.": "只适用于“艺人图片”和“专辑封面”。",
    "Only available with Spotify's new navigation layout.": "仅在 Spotify 新版导航布局下可用。",
    "Open Spicy Lyrics": "打开 Spicy Lyrics",
    "Our lyrics service isn't responding right now. Nothing is wrong on your end. Give it a minute and try again.": "我们的歌词服务暂时没有响应，不是你这边的问题。请稍等一分钟再试。",
    "Our server returned an error for this song. Try again in a moment. If it keeps happening, copy the details and send them to us on Discord.": "服务器处理这首歌时出错。请稍后再试。如果一直这样，请复制详情并在 Discord 上发给我们。",
    "An unexpected error stopped the lyrics from loading. Try again, and if it keeps happening, copy the details and send them to us on Discord.": "发生意外错误，歌词没能加载。请重试，如果一直这样，请复制详情并在 Discord 上发给我们。",
    "Page": "页面", "Page View": "页面视图", "Pause": "暂停", "Paused": "已暂停", "Peek at the lyrics": "透视歌词",
    "Performance": "性能", "Play": "播放", "Playback": "播放", "Playback Offset": "播放偏移", "Playing": "正在播放",
    "Podcast episodes don't have lyrics": "播客节目没有歌词", "Popup": "弹出", "Popup Lyrics": "弹出歌词",
    "Popup Player Dock": "弹出窗口播放栏",
    "Popup lyrics fill the whole window, with the player docked along the bottom like the Canvas Stage: title and artist at rest, the timeline and controls rising in when you move the mouse. Disable to bring back the cover header and the controls over the enlarged cover.": "弹出歌词铺满整个窗口，播放栏像 Canvas 舞台一样停靠在底部：平时只显示歌名和艺人，移动鼠标时进度条和控制按钮才浮现。关闭则恢复封面头部和放大封面上的控制按钮。",
    "Pressed": "已按下",
    "Redraw the lyrics, background and scroll less often to save CPU, especially on high refresh rate displays.": "降低歌词、背景和滚动的重绘频率以节省 CPU，高刷新率屏幕上尤其有用。",
    "Refined Background": "优化背景", "Refreshed Simple Lyrics Mode": "新版简单歌词模式",
    "Remove Spotify's own lyrics button from the playback bar. The Spicy Lyrics button stays.": "从播放栏移除 Spotify 自带的歌词按钮，保留 Spicy Lyrics 按钮。",
    "Remove everything cached for the song that's playing now.": "删除当前播放歌曲的所有缓存。",
    "Remove the card instead of showing a notice. It comes back on the next song with lyrics.": "直接移除卡片而不是显示提示。下一首有歌词的歌会恢复。",
    "Reset": "重置", "Reset This Song's Lyrics": "重置这首歌的歌词", "Results": "结果",
    "Save": "保存", "Saves to Local DB for": "保存到本地数据库，保留", "Scrolling": "滚动",
    "Search all settings": "搜索所有设置", "Search results": "搜索结果", "Search settings": "搜索设置",
    "Seek Fade-in Compensation": "跳转淡入补偿", "Service": "服务",
    "Set by Spicy Lyrics, so it can't be changed here.": "由 Spicy Lyrics 设定，此处无法更改。",
    "Settings": "设置", "Settings sections": "设置分区",
    "Shift the lyrics in time. Negative shows them earlier, positive later.": "调整歌词时间。负数提前显示，正数延后显示。",
    "Show Lyrics": "显示歌词", "Show a soft box behind a line when you point at it.": "鼠标指向某行时在其后显示柔和的底框。",
    "Show a volume control on the artwork in Fullscreen, Cinema View and Popup Lyrics.": "在全屏、影院视图和弹出歌词的封面上显示音量控制。",
    "Show a word that's sung in syllables as one word, when its parts line up evenly.": "按音节唱出的词，在各部分均匀对齐时显示为一个词。",
    "Show lyrics in the Now Playing sidebar.": "在“正在播放”侧边栏中显示歌词。",
    "Show the Dynamic (Kawarp) background behind the Now Playing sidebar.": "在“正在播放”侧边栏后显示动态（Kawarp）背景。",
    "Show the playback timeline in the NowBar header instead of inside the media box. Compact Mode and PiP keep it inside.": "把播放进度条放在 NowBar 顶部而不是媒体框内。紧凑模式和画中画仍放在框内。",
    "Shows placeholder lines and a small \"Loading Lyrics\" label while lyrics fetch and render, instead of the blurred spinner. Disable to bring the spinner back.": "获取和渲染歌词时显示占位行和一个小的“正在加载歌词”标签，而不是模糊的加载圈。关闭则恢复加载圈。",
    "Simple Lyrics Mode": "简单歌词模式", "Slow down a little": "请慢一点", "Smooth Scrolling": "平滑滚动",
    "Softens the Artist Image and Cover Art backgrounds.": "柔化“艺人图片”和“专辑封面”背景。",
    "Something went wrong": "出错了", "Spicy Lyrics Settings": "Spicy Lyrics 设置",
    "Spicy Lyrics only shows lyrics for songs. Podcast episodes aren't supported.": "Spicy Lyrics 只显示歌曲的歌词，不支持播客节目。",
    "Spicy Lyrics only shows lyrics for songs. Video podcast episodes aren't supported.": "Spicy Lyrics 只显示歌曲的歌词，不支持视频播客节目。",
    "Spotify didn't tell us what's playing, so we don't know which lyrics to look up. Skipping to the next song and back usually fixes this.": "Spotify 没有告诉我们正在播放什么，所以不知道该查哪首歌的歌词。切到下一首再切回来通常能解决。",
    "Start scrolling to the next line just before it's sung.": "在下一行开唱前就开始滚动过去。",
    "Static": "静态", "Style": "样式", "Sung": "已唱", "Swap NowBar Side": "交换 NowBar 位置", "Syllable": "逐音节",
    "Text": "文字",
    "The DJ mixes songs and voiceovers together, so there's nothing for us to line lyrics up with. Play a song directly to see its lyrics.": "DJ 会把歌曲和解说混在一起，没法对齐歌词。请直接播放歌曲查看歌词。",
    "The lyrics server ran into a problem": "歌词服务器出了问题", "Theme": "主题",
    "These lyrics have been provided by our community": "这些歌词由社区提供",
    "This song is a file on your computer, so we can't look it up online. You can add your own lyrics for it as a TTML file from the Local Lyrics DB.": "这首歌是你电脑上的文件，无法在线查找。你可以在“本地歌词库”中为它添加 TTML 格式的歌词。",
    "Time": "时间", "Timeline": "进度条", "Timeline Outside Media Box": "进度条放在媒体框外", "Timeout": "超时",
    "Timing": "时间", "Top": "顶部", "Track": "歌曲",
    "Turn on Early Scroll to change this.": "开启“提前滚动”后才能修改。",
    "Turn on Limit Frame Rate to change this.": "开启“限制帧率”后才能修改。",
    "Turn on Lyrics Card to change this.": "开启“歌词卡片”后才能修改。",
    "Unknown Song": "未知歌曲", "Up to date": "已是最新", "Update": "更新", "Update available": "有可用更新",
    "Update check failed": "检查更新失败", "Upload TTML": "上传 TTML", "Upload mode": "上传模式",
    "Uploaded by": "上传者", "Uploader": "上传者", "Use System Font": "使用系统字体",
    "Use your system font instead of the Spicy Lyrics font.": "使用系统字体代替 Spicy Lyrics 字体。",
    "Version": "版本", "Vertical": "垂直", "Video podcasts don't have lyrics": "视频播客没有歌词", "View": "视图",
    "View Controls": "视图控制", "View Controls Position": "视图控制位置", "Visible": "可见",
    "Volume": "音量", "Volume Slider": "音量滑块",
    "We couldn't find lyrics for this track in any of our sources. New lyrics are added all the time, so check back later. If you know this song has lyrics, copy the details and send them to us so we can look into it.": "我们在所有来源中都没找到这首歌的歌词。歌词一直在增加，请过段时间再来看看。如果你确定这首歌有歌词，请复制详情发给我们，我们会去查。",
    "We couldn't read this track": "无法读取这首歌",
    "When a song ends on a duet line on the right, show the songwriter and provider lines on the right too.": "歌曲以右侧的对唱行结尾时，词曲作者和来源信息也显示在右侧。",
    "When a song has a Spotify Canvas, it fills the Now Bar side of the screen in place of the album cover, and its colors drive the page background. Only applies with the dynamic background. Disable to keep the cover and the animated cover background.": "歌曲有 Spotify Canvas 时，它会代替专辑封面铺满屏幕的 Now Bar 一侧，并用它的颜色驱动页面背景。仅在动态背景下生效。关闭则保留封面和动态封面背景。",
    "When a song has a Spotify Canvas, the Now Playing View's dynamic background is drawn from the Canvas video playing there, frame for frame, instead of the album cover. Disable to keep the cover.": "歌曲有 Spotify Canvas 时，“正在播放”视图的动态背景会逐帧取自那里播放的 Canvas 视频，而不是专辑封面。关闭则保留封面。",
    "Where the view controls (play, scroll and so on) sit.": "视图控制按钮（播放、滚动等）的位置。",
    "Windows and Buttons": "窗口和按钮", "You're offline": "你已离线",
    "Your request is in the queue. Hang tight, your lyrics are on the way!": "你的请求正在排队，请稍候，歌词马上就到！",
    "Canvas Immersive": "Canvas 沉浸", "Canvas NPV Background": "Canvas 正在播放背景", "Canvas Stage": "Canvas 舞台",
    "Canvas Video": "Canvas 视频", "Local Lyrics DB": "本地歌词库", "Lyrics Virtualizer": "歌词虚拟化",
    "Remote Config": "远程配置", "Interval Manager": "定时管理器", "Query Breaker": "请求熔断器",
    "Answered by": "响应来源", "Detected content type": "检测到的内容类型", "Build": "构建",
    "Checking for changes": "正在检查更改", "Fetch requested": "已请求获取"
  };

  // Strings with variable parts.
  const PATTERNS = [
    [/^A patch for v(.+) is ready$/, "v$1 的补丁已就绪"],
    [/^Spicy Lyric Translator v(.+) is out$/, "Spicy Lyric Translator v$1 已发布"],
    [/^You're on v(.+)\.$/, "你当前是 v$1。"],
    [/^v(.+) ready$/, "v$1 已就绪"],
    [/^Translate "(.+)"$/, "翻译“$1”"],
    [/^Every (.+) in this song$/, "这首歌中的每个 $1"],
    [/^Filled (\d+) of (\d+) lines$/, "已填充 $1/$2 行"],
    [/^Notifications \((\d+) new\)$/, "通知（$1 条新消息）"],
    [/^Reset (.+) to default$/, "将“$1”恢复默认"],
    [/^Breakdown failed - click(.*) to try again$/, "拆解失败，点击$1重试"],
    [/^Click(.*) for a word-by-word breakdown$/, "点击$1查看逐词拆解"],
    [/^Lyrics already in (.+)$/, "歌词已是$1"],
    [/^Translated to (.+)$/, "已翻译成$1"],
    [/^Not showing: Background is set to (.+)\. Switch it to Dynamic \(Kawarp\) to use this\.$/, "未显示：背景设为“$1”。切换到“动态（Kawarp）”才能使用。"],
    [/^Found transliterations for (\d+) line\(s\)$/, "找到 $1 行音译"],
    [/^(\d+)% \(default\)$/, "$1%（默认）"]
  ];

  const DICT = new Map();
  for (const table of [LANG, SL, SLT]) for (const k in table) DICT.set(k, table[k]);

  function translate(text) {
    const key = text.trim();
    if (!key || !/[A-Za-z]/.test(key)) return null;
    let out = DICT.get(key);
    if (out === undefined) {
      for (const [re, rep] of PATTERNS) {
        if (re.test(key)) { out = key.replace(re, rep); break; }
      }
    }
    if (out === undefined) return null;
    // Keep surrounding whitespace.
    const lead = text.match(/^\s*/)[0];
    const trail = text.match(/\s*$/)[0];
    return lead + out + trail;
  }

  const ATTRS = ["title", "aria-label", "placeholder", "data-tooltip", "data-tippy-content"];

  function skipped(el) {
    return !el || (el.closest && el.closest(SKIP));
  }

  function doText(node) {
    const parent = node.parentElement;
    if (!parent || skipped(parent)) return;
    const t = translate(node.nodeValue);
    if (t !== null && t !== node.nodeValue) node.nodeValue = t;
  }

  function doAttrs(el) {
    if (skipped(el)) return;
    for (const a of ATTRS) {
      const v = el.getAttribute(a);
      if (!v) continue;
      const t = translate(v);
      if (t !== null && t !== v) el.setAttribute(a, t);
    }
  }

  function walk(root) {
    if (root.nodeType === 3) return doText(root);
    if (root.nodeType !== 1 && root.nodeType !== 11) return;
    if (root.nodeType === 1) {
      if (skipped(root)) return;
      doAttrs(root);
    }
    const w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        if (n.nodeType === 1 && n.matches(SKIP)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    let n;
    while ((n = w.nextNode())) {
      if (n.nodeType === 3) doText(n);
      else doAttrs(n);
    }
  }

  let pending = new Set();
  let scheduled = false;
  function flush() {
    scheduled = false;
    const nodes = pending;
    pending = new Set();
    observer.disconnect();
    try {
      for (const n of nodes) if (n.isConnected) walk(n);
    } finally {
      observe();
    }
  }
  function queue(n) {
    pending.add(n);
    if (!scheduled) { scheduled = true; requestAnimationFrame(flush); }
  }

  const observer = new MutationObserver((muts) => {
    for (const m of muts) {
      if (m.type === "childList") m.addedNodes.forEach(queue);
      else if (m.type === "characterData") queue(m.target);
      else if (m.type === "attributes") queue(m.target);
    }
  });
  function observe() {
    observer.observe(document.body, {
      childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ATTRS
    });
  }

  function start() {
    if (!document.body) return setTimeout(start, 200);
    walk(document.body);
    observe();
    console.info("[zh-ui] Spicy Lyrics / SLT Chinese UI active,", DICT.size, "strings");
  }
  start();
})();
