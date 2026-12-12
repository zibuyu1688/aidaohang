const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const expected = ['zh-CN', 'zh-TW', 'en', 'ja', 'ko', 'fr', 'de', 'it', 'ru'];

function makeDocument() {
    function el() {
        return {
            children: [],
            attrs: {},
            textContent: '',
            className: '',
            id: '',
            value: '',
            innerHTML: '',
            style: {},
            classList: { add() {}, remove() {}, contains() { return false; } },
            dataset: {},
            setAttribute(name, value) { this.attrs[name] = String(value); if (name === 'id') this.id = String(value); },
            getAttribute(name) { return this.attrs[name]; },
            appendChild(child) { this.children.push(child); return child; },
            insertBefore(child) { this.children.unshift(child); return child; },
            addEventListener() {},
            querySelectorAll() { return []; }
        };
    }

    const document = {
        readyState: 'interactive',
        title: '',
        documentElement: el(),
        head: el(),
        body: el(),
        createElement: el,
        getElementById() { return null; },
        querySelector() { return null; },
        querySelectorAll() { return []; },
        addEventListener() {},
        dispatchEvent() {}
    };
    document.documentElement.lang = '';
    return document;
}

function boot(languages, stored) {
    const storage = Object.assign({}, stored || {});
    const document = makeDocument();
    const context = {
        console,
        document,
        navigator: {
            languages: languages.slice(),
            language: languages[0] || ''
        },
        localStorage: {
            getItem(key) { return Object.prototype.hasOwnProperty.call(storage, key) ? storage[key] : null; },
            setItem(key, value) { storage[key] = String(value); }
        },
        CustomEvent: function CustomEvent(type, init) {
            this.type = type;
            this.detail = init && init.detail;
        },
        window: {}
    };
    context.window = context;
    context.globalThis = context;
    vm.createContext(context);
    vm.runInContext(fs.readFileSync(path.join(root, 'i18n.js'), 'utf8'), context, { filename: 'i18n.js' });
    vm.runInContext(fs.readFileSync(path.join(root, 'i18n-catalog.js'), 'utf8'), context, { filename: 'i18n-catalog.js' });
    context.__storage = storage;
    return context;
}

function leaves(value, prefix, out) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
        out.push(prefix);
        return;
    }
    if ('one' in value || 'other' in value || 'few' in value || 'many' in value) {
        out.push(prefix);
        return;
    }
    Object.keys(value).forEach(function (key) {
        leaves(value[key], prefix ? prefix + '.' + key : key, out);
    });
}

function assert(condition, message) {
    if (!condition) {
        throw new Error(message);
    }
}

const base = boot(['zh-CN']);
const api = base.AisouI18n;
assert(api.supported.join(',') === expected.join(','), 'supported list mismatch: ' + api.supported.join(','));

const zhLeaves = [];
leaves(api.messages['zh-CN'], '', zhLeaves);
expected.forEach(function (lang) {
    const found = [];
    leaves(api.messages[lang], '', found);
    const missing = zhLeaves.filter(function (key) { return found.indexOf(key) === -1; });
    const extra = found.filter(function (key) { return zhLeaves.indexOf(key) === -1; });
    assert(!missing.length && !extra.length, lang + ' key mismatch missing=' + missing.join(',') + ' extra=' + extra.join(','));
    found.forEach(function (key) {
        if (key.indexOf('catNames.') === 0 || key.indexOf('catDescs.') === 0) return;
        api.setLang(lang);
        const sample = api.t(key, { n: 5, message: 'x', sites: 2, cats: 3, name: 'N' });
        assert(sample && sample.indexOf(key) !== 0, lang + ' empty translation for ' + key);
    });
});

api.setLang('ru');
assert(api.t('results.count', { n: 1 }) === '1 результат', api.t('results.count', { n: 1 }));
assert(api.t('results.count', { n: 2 }) === '2 результата', api.t('results.count', { n: 2 }));
assert(api.t('results.count', { n: 5 }) === '5 результатов', api.t('results.count', { n: 5 }));
assert(api.t('results.count', { n: 11 }) === '11 результатов', api.t('results.count', { n: 11 }));
assert(api.t('results.count', { n: 21 }) === '21 результат', api.t('results.count', { n: 21 }));
api.setLang('fr');
assert(api.t('results.count', { n: 1 }) === '1 résultat', api.t('results.count', { n: 1 }));
assert(api.t('results.count', { n: 0 }) === '0 résultats', api.t('results.count', { n: 0 }));

const cases = [
    [['fr-FR'], null, 'fr'],
    [['fr-CA', 'en-US'], null, 'fr'],
    [['de-AT', 'en'], null, 'de'],
    [['de-CH'], null, 'de'],
    [['it-IT'], null, 'it'],
    [['ru-RU'], null, 'ru'],
    [['ja-JP'], null, 'ja'],
    [['ko-KR'], null, 'ko'],
    [['en-GB'], null, 'en'],
    [['zh'], null, 'zh-CN'],
    [['zh-CN', 'en'], null, 'zh-CN'],
    [['zh-Hans-CN'], null, 'zh-CN'],
    [['zh-SG'], null, 'zh-CN'],
    [['zh-TW'], null, 'zh-TW'],
    [['zh-HK', 'zh-CN'], null, 'zh-TW'],
    [['zh-Hant'], null, 'zh-TW'],
    [['pt-BR'], null, 'en'],
    [['pt-BR', 'es-ES'], null, 'en'],
    [['es-ES', 'de'], null, 'de'],
    [['fr-FR'], 'ja', 'ja']
];

cases.forEach(function (item) {
    const stored = item[1] ? { 'aisou.lang': item[1] } : {};
    const ctx = boot(item[0], stored);
    assert(ctx.AisouI18n.getLang() === item[2], item[0].join(',') + ' stored=' + item[1] + ' got ' + ctx.AisouI18n.getLang() + ' expected ' + item[2]);
    assert(!ctx.__storage['aisou.lang'] || item[1], 'auto detect wrote storage for ' + item[0].join(','));
});

const manual = boot(['fr-FR']);
manual.AisouI18n.setLang('de', { persist: true });
assert(manual.__storage['aisou.lang'] === 'de', 'manual choice was not stored');
manual.navigator.languages = ['ru-RU'];
manual.navigator.language = 'ru-RU';
assert(manual.AisouI18n.detectLocale() === 'de', 'manual choice was overridden by navigator');

const files = ['index.html', 'all-sites.html', 'categories.html', 'stats.html', 'setup.html', 'app.js'];
const used = new Set();
files.forEach(function (file) {
    const text = fs.readFileSync(path.join(root, file), 'utf8');
    const attr = /data-i18n(?:-html|-placeholder|-aria)?="([^"]+)"/g;
    const call = /\bt\(\s*'([^']+)'/g;
    let match;
    while ((match = attr.exec(text))) used.add(match[1]);
    while ((match = call.exec(text))) used.add(match[1]);
});

api.setLang('en');
used.forEach(function (key) {
    const value = api.t(key, { n: 2, message: 'x', sites: 1, cats: 1, name: 'N' });
    assert(value !== key, 'missing translation for ' + key);
});

const zhNames = Object.keys(api.messages['zh-CN'].catNames);
expected.forEach(function (lang) {
    const names = Object.keys(api.messages[lang].catNames);
    const descs = Object.keys(api.messages[lang].catDescs);
    assert(names.join('\n') === zhNames.join('\n'), lang + ' category names differ');
    assert(descs.join('\n') === zhNames.join('\n'), lang + ' category descriptions differ');
});

console.log('i18n checks passed for ' + expected.join(', '));
