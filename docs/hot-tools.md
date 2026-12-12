# 首页热门工具

首页「热门工具」固定展示 `hot-tools.js` 里的 16 个 AI 工具，不再按周更换，也不会改回 `websites.js` 里的旧 `hotWebsites`。

当前顺序：ChatGPT、Gemini、Claude、DeepSeek、豆包、Grok、文心一言、Kimi、Perplexity、Microsoft Copilot、Meta Muse、WorkBuddy、Cursor、即梦AI、Midjourney、Suno。

## 怎么排、怎么滑

- 两行卡片绑在一起横向滑动。桌面宽度一屏看到 4 列（8 张），其余在右侧，滑过去才出现。
- 较窄的屏幕仍保持两行：宽度不超过 768px 时一屏 2 列，不超过 480px 时一屏 1 列。
- 顺序先填满第一屏的两行，再排到下一屏。名单里的前 8 个在第一屏，后 8 个在第二屏。
- 可以拖动、触控滑动，也可以用标题旁的箭头或方向键。每 3 秒自动向后滑一屏，到末尾回到开头。
- 指针停在热门区域上、正在拖动，或页面被切到后台时，自动滑动会暂停。系统开启「减少动态效果」时不自动滑动。

## 如何改名单

1. 打开 `hot-tools.js` 的 `HOT_TOOL_POOL`。
2. 工具的 `url` 必须已经存在于 `websites.js` 的 `websitesDatabase`。卡片名称用数据库里的品牌名。
3. 每条都要写齐 9 种说明：`zh-CN`、`zh-TW`、`en`、`ja`、`ko`、`fr`、`de`、`it`、`ru`。说明只出现在热门卡片上。
4. 改完后运行 `npm run check`。名单变更需要一次部署才会生效；部署后这 16 个会一直显示，不会再按周换掉。
