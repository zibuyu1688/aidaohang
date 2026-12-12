// 2026-12-12 按 25 个工具类目补充热门 AI 网站到 websites.js
// 数据来源：candidates-final.json（已去重 + 域名核验）
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const websitesFile = path.join(root, 'websites.js');
const dataFile = path.join(root, 'candidates-final.json');

const newSites = JSON.parse(fs.readFileSync(dataFile, 'utf8'));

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
const existing = new Set(db.map(s => norm(s.url)));

const toAdd = [];
const skipped = [];
const seen = new Set();

newSites.forEach(site => {
    const n = norm(site.url);
    if (existing.has(n)) {
        skipped.push({ name: site.name, url: site.url, reason: '库中已存在' });
    } else if (seen.has(n)) {
        skipped.push({ name: site.name, url: site.url, reason: '候选内重复' });
    } else {
        seen.add(n);
        toAdd.push(site);
    }
});

console.log('库中现有条目:', db.length);
console.log('候选:', newSites.length);
console.log('实际新增:', toAdd.length);
console.log('跳过:', skipped.length);
if (skipped.length) {
    skipped.forEach(s => console.log('  跳过 ' + s.name + ' | ' + s.url + ' | ' + s.reason));
}

if (toAdd.length === 0) {
    console.log('无新增内容，退出');
    process.exit(0);
}

// 生成与现有条目一致的 4 空格缩进格式
const block = toAdd.map(site => {
    const tags = site.tags.map(t => JSON.stringify(t)).join(', ');
    return [
        '    {',
        '        "name": ' + JSON.stringify(site.name) + ',',
        '        "description": ' + JSON.stringify(site.description) + ',',
        '        "url": ' + JSON.stringify(site.url) + ',',
        '        "category": ' + JSON.stringify(site.category) + ',',
        '        "subtype": ' + JSON.stringify(site.subtype) + ',',
        '        "tags": [' + tags + ']',
        '    }'
    ].join('\n');
}).join(',\n');

let content = fs.readFileSync(websitesFile, 'utf8');

// 定位 websitesDatabase 数组结尾：以 hotWebsites 声明为上界
const arrayStart = content.indexOf('const websitesDatabase = [');
const hotStart = content.indexOf('const hotWebsites');
if (arrayStart === -1 || hotStart === -1) {
    console.error('未找到数组声明，中止');
    process.exit(1);
}
const closeRe = /\n[ \t]*\];/g;
let marker = -1;
let m;
while ((m = closeRe.exec(content)) !== null) {
    if (m.index > arrayStart && m.index < hotStart) {
        marker = m.index;
    }
}
if (marker === -1) {
    console.error('未找到 websitesDatabase 结尾，中止');
    process.exit(1);
}

const head = content.slice(0, marker).replace(/\s+$/, '');
const needsComma = !head.endsWith(',') && !head.endsWith('[');
content = head + (needsComma ? ',\n' : '\n') + block + '\n' + content.slice(marker);

fs.writeFileSync(websitesFile, content, 'utf8');

// ===== 写入校验 =====
delete require.cache[require.resolve(websitesFile)];
const after = require(websitesFile);
console.log('\n写入后条目数:', after.websitesDatabase.length);
console.log('净增:', after.websitesDatabase.length - db.length);

if (after.websitesDatabase.length - db.length !== toAdd.length) {
    console.error('⚠️ 净增数量与预期不符，中止');
    process.exit(1);
}

// 字段完整性
const bad = toAdd.filter(s => {
    const hit = after.websitesDatabase.find(x => norm(x.url) === norm(s.url));
    return !hit || !hit.name || !hit.description || !hit.category || !hit.subtype || !Array.isArray(hit.tags) || !hit.tags.length;
});
if (bad.length) {
    console.error('⚠️ 字段缺失或未写入:', bad.map(s => s.name).join(', '));
    process.exit(1);
}
console.log('✅ 全部条目已写入且字段完整');

// hotWebsites 未被污染
if (!Array.isArray(after.hotWebsites) || after.hotWebsites.length !== before.hotWebsites.length) {
    console.error('⚠️ hotWebsites 被改动');
    process.exit(1);
}
console.log('✅ hotWebsites 完好（' + after.hotWebsites.length + ' 条）');

// 原有条目未被破坏（抽样比对前 5 条与后 5 条）
const sample = [0, 1, 2, 3, 4, db.length - 5, db.length - 4, db.length - 3, db.length - 2, db.length - 1];
const broke = sample.filter(i => JSON.stringify(after.websitesDatabase[i]) !== JSON.stringify(db[i]));
if (broke.length) {
    console.error('⚠️ 原有条目被改动，索引:', broke.join(', '));
    process.exit(1);
}
console.log('✅ 原有条目抽样比对无改动');

// 分类分布
const catCount = {};
toAdd.forEach(s => { catCount[s.category] = (catCount[s.category] || 0) + 1; });
console.log('\n--- 新增分类分布 ---');
Object.entries(catCount).sort((a, b) => b[1] - a[1]).forEach(([k, v]) => console.log('  ' + String(v).padStart(3) + '  ' + k));
