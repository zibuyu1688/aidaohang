const { websitesDatabase } = require('../websites.js');
const hot = require('../hot-tools.js');

function assert(condition, message) {
    if (!condition) throw new Error(message);
}

const expected = [
    'https://chat.openai.com',
    'https://gemini.google.com',
    'https://claude.ai',
    'https://chat.deepseek.com',
    'https://www.doubao.com/chat/',
    'https://x.ai',
    'https://yiyan.baidu.com',
    'https://kimi.moonshot.cn',
    'https://www.perplexity.ai',
    'https://copilot.microsoft.com',
    'https://muse.ai/',
    'https://www.workbuddy.cn/',
    'https://cursor.sh',
    'https://jimeng.jianying.com/',
    'https://www.midjourney.com',
    'https://suno.ai'
];

const langs = ['zh-CN', 'zh-TW', 'en', 'ja', 'ko', 'fr', 'de', 'it', 'ru'];
const urls = hot.HOT_TOOL_POOL.map(function (entry) { return entry.url; });

assert(urls.join('|') === expected.join('|'), 'featured list changed: ' + urls.join(', '));
assert(hot.getFeaturedHotTools().map(function (entry) { return entry.url; }).join('|') === expected.join('|'), 'getFeaturedHotTools should return the full list');
assert(typeof hot.getWeeklyHotTools !== 'function', 'weekly rotation should not swap the homepage set');

hot.HOT_TOOL_POOL.forEach(function (entry) {
    assert(websitesDatabase.some(function (site) { return site.url === entry.url; }), 'missing from database: ' + entry.url);
    langs.forEach(function (lang) {
        const text = entry.descriptions[lang];
        assert(typeof text === 'string' && text.trim(), entry.url + ' missing ' + lang);
    });
});

const first = hot.getFeaturedHotTools()[0];
assert(hot.hotToolBlurb(first, 'fr') !== hot.hotToolBlurb(first, 'zh-CN'), 'French blurb should differ from Simplified Chinese');
assert(hot.hotToolBlurb(first, 'ru').length > 0, 'Russian blurb');

console.log('hot tool checks passed:', hot.HOT_TOOL_POOL.length, 'featured AI tools');
