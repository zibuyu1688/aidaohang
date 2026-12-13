// 2026-12-13 添加 Google 搜索中心到 websites.js
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const websitesFile = path.join(root, 'websites.js');

const site = {
    name: 'Google 搜索中心',
    description: 'Google 官方搜索开发者文档中心，提供搜索优化指南、算法更新与 Search Console 使用说明',
    url: 'https://developers.google.com/search?hl=zh-cn',
    category: 'SEO工具',
    subtype: '官方资源',
    tags: ['SEO', 'Google', '官方文档', '站长']
};

function norm(u) {
    try {
        const x = new URL(u);
        return (x.hostname.replace(/^www\./, '') + x.pathname.replace(/\/+$/, '')).toLowerCase();
    } catch (e) {
        return String(u || '').toLowerCase().replace(/\/+$/, '');
    }
}

const before = require(websitesFile);
const db = before.websitesDatabase;
const n = norm(site.url);
if (db.some(s => norm(s.url) === n)) {
    console.error('已存在该 URL，中止');
    process.exit(1);
}

const block = [
    '    {',
    '        "name": ' + JSON.stringify(site.name) + ',',
    '        "description": ' + JSON.stringify(site.description) + ',',
    '        "url": ' + JSON.stringify(site.url) + ',',
    '        "category": ' + JSON.stringify(site.category) + ',',
    '        "subtype": ' + JSON.stringify(site.subtype) + ',',
    '        "tags": [' + site.tags.map(t => JSON.stringify(t)).join(', ') + ']',
    '    }'
].join('\n');

let content = fs.readFileSync(websitesFile, 'utf8');
const arrayStart = content.indexOf('const websitesDatabase = [');
const hotStart = content.indexOf('const hotWebsites');
if (arrayStart === -1 || hotStart === -1) { console.error('未找到数组声明，中止'); process.exit(1); }
const closeRe = /\n[ \t]*\];/g;
let marker = -1, m;
while ((m = closeRe.exec(content)) !== null) {
    if (m.index > arrayStart && m.index < hotStart) marker = m.index;
}
if (marker === -1) { console.error('未找到 websitesDatabase 结尾，中止'); process.exit(1); }

const head = content.slice(0, marker).replace(/\s+$/, '');
const needsComma = !head.endsWith(',') && !head.endsWith('[');
content = head + (needsComma ? ',\n' : '\n') + block + '\n' + content.slice(marker);
fs.writeFileSync(websitesFile, content, 'utf8');

delete require.cache[require.resolve(websitesFile)];
const after = require(websitesFile);
console.log('写入后条目数:', after.websitesDatabase.length, '| 净增:', after.websitesDatabase.length - db.length);
if (after.websitesDatabase.length - db.length !== 1) { console.error('净增不符，中止'); process.exit(1); }
if (!Array.isArray(after.hotWebsites) || after.hotWebsites.length !== before.hotWebsites.length) { console.error('hotWebsites 被改动'); process.exit(1); }
const hit = after.websitesDatabase.find(s => norm(s.url) === n);
console.log('✅ 已写入:', JSON.stringify(hit));
console.log('✅ hotWebsites 完好（' + after.hotWebsites.length + ' 条）');
