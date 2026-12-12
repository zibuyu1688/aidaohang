const { websitesDatabase } = require('../websites.js');
const hot = require('../hot-tools.js');

function assert(condition, message) {
    if (!condition) throw new Error(message);
}

const langs = ['zh-CN', 'zh-TW', 'en', 'ja', 'ko', 'fr', 'de', 'it', 'ru'];
const urls = new Set();

assert(hot.HOT_TOOL_POOL.length > 8, 'pool should be larger than one week');
assert(hot.HOT_TOOL_POOL.length % hot.HOT_TOOLS_PER_WEEK === 0, 'pool length must be a multiple of the weekly size');

hot.HOT_TOOL_POOL.forEach(function (entry) {
    assert(!urls.has(entry.url), 'duplicate url ' + entry.url);
    urls.add(entry.url);
    assert(websitesDatabase.some(function (site) { return site.url === entry.url; }), 'missing from database: ' + entry.url);
    langs.forEach(function (lang) {
        const text = entry.descriptions[lang];
        assert(typeof text === 'string' && text.trim(), entry.url + ' missing ' + lang);
    });
});

const weekOf = new Date('2026-12-12T04:00:00Z');
const shown = hot.getWeeklyHotTools(weekOf);
assert(shown.length === hot.HOT_TOOLS_PER_WEEK, 'weekly set size');
assert(shown[0].url === 'https://chat.deepseek.com', '2026-12-12 Shanghai should show the updated flagship set, got ' + shown[0].url);

const sameWeek = hot.getWeeklyHotTools(new Date('2026-12-13T15:59:00Z'));
assert(sameWeek.map(function (item) { return item.url; }).join('|') === shown.map(function (item) { return item.url; }).join('|'), 'Sunday evening Shanghai still the same week');

const nextWeek = hot.getWeeklyHotTools(new Date('2026-12-13T16:00:00Z'));
assert(nextWeek[0].url !== shown[0].url, 'Monday 00:00 Shanghai starts the next set');
assert(nextWeek[0].url === 'https://cursor.sh', 'next week starts with Cursor, got ' + nextWeek[0].url);

assert(hot.hotToolBlurb(shown[0], 'fr') !== hot.hotToolBlurb(shown[0], 'zh-CN'), 'French blurb should differ from Simplified Chinese');
assert(hot.hotToolBlurb(shown[0], 'de').length > 0, 'German blurb');

console.log('hot tool checks passed:', hot.HOT_TOOL_POOL.length, 'candidates,', shown.length, 'per week');
