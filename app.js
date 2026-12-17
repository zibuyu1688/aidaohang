// DOM元素
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const loading = document.getElementById('loading');
const results = document.getElementById('results');
const resultsList = document.getElementById('resultsList');
const resultsTitle = document.getElementById('resultsTitle');
const resultsCount = document.getElementById('resultsCount');
const hotSites = document.getElementById('hotSites');
const hotList = document.getElementById('hotList');
const loadMoreContainer = document.getElementById('loadMoreContainer');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const loadMoreText = document.getElementById('loadMoreText');
let resultsHintTimer = null;

// 全局状态
let allSearchResults = [];
let currentDisplayedCount = 0;
let columnsPerRow = 3;
let localResults = [];        // 本地搜索结果
let aiResults = [];           // AI搜索结果
let aiSearchComplete = false; // AI搜索是否完成
let isFetchingAI = false;     // 是否正在拉取AI结果
let currentQuery = '';
let resultsView = 'idle';
let resultsCountMode = 'shown';
const AI_BATCH_LIMIT = 6;     // 每次AI仅返回最多6条

function escapeHtml(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function renderResultsCount() {
    if (resultsCountMode === 'local') {
        resultsCount.textContent = t('results.localCount', { n: localResults.length });
        return;
    }
    if (resultsCountMode === 'none') {
        resultsCount.textContent = t('results.noneCount');
        return;
    }
    if (resultsCountMode === 'hidden') {
        resultsCount.textContent = '';
        return;
    }
    resultsCount.textContent = t('results.count', { n: currentDisplayedCount });
}

// 分类颜色映射缓存
const categoryColorCache = new Map();

// 预定义的颜色方案（渐变色）
const colorSchemes = [
    { bg: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', text: '#fff' },  // 紫色
    { bg: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', text: '#fff' },  // 粉红
    { bg: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', text: '#fff' },  // 青色
    { bg: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', text: '#fff' },  // 绿色
    { bg: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)', text: '#fff' },  // 橙粉
    { bg: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)', text: '#fff' },  // 蓝紫
    { bg: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)', text: '#333' },  // 浅色
    { bg: 'linear-gradient(135deg, #ff9a56 0%, #ff6a88 100%)', text: '#fff' },  // 珊瑚
    { bg: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)', text: '#333' },  // 桃色
    { bg: 'linear-gradient(135deg, #ff6e7f 0%, #bfe9ff 100%)', text: '#fff' },  // 红蓝
    { bg: 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)', text: '#333' },  // 淡紫蓝
    { bg: 'linear-gradient(135deg, #f77062 0%, #fe5196 100%)', text: '#fff' },  // 红粉
    { bg: 'linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)', text: '#333', border: '#999' },  // 浅灰
    { bg: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)', text: '#fff' },  // 天蓝
    { bg: 'linear-gradient(135deg, #fddb92 0%, #d1fdff 100%)', text: '#333' },  // 暖黄
    { bg: 'linear-gradient(135deg, #9890e3 0%, #b1f4cf 100%)', text: '#333' },  // 紫绿
    { bg: 'linear-gradient(135deg, #ebc0fd 0%, #d9ded8 100%)', text: '#333' },  // 淡紫灰
    { bg: 'linear-gradient(135deg, #96fbc4 0%, #f9f586 100%)', text: '#333' },  // 绿黄
    { bg: 'linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%)', text: '#333' },  // 金黄
    { bg: 'linear-gradient(135deg, #74ebd5 0%, #acb6e5 100%)', text: '#fff' },  // 薄荷紫
];

// 为分类生成颜色
function getCategoryColor(category) {
    // AI推荐使用固定颜色
    if (category === 'AI推荐') {
        return { bg: 'linear-gradient(135deg, #FF9500 0%, #FF6B00 100%)', text: '#fff' };
    }
    
    // 检查缓存
    if (categoryColorCache.has(category)) {
        return categoryColorCache.get(category);
    }
    
    // 使用分类名称的哈希值来分配颜色（确保相同分类总是相同颜色）
    let hash = 0;
    for (let i = 0; i < category.length; i++) {
        hash = ((hash << 5) - hash) + category.charCodeAt(i);
        hash = hash & hash;
    }
    
    const colorIndex = Math.abs(hash) % colorSchemes.length;
    const color = colorSchemes[colorIndex];
    
    // 缓存结果
    categoryColorCache.set(category, color);
    
    return color;
}

// 计算每行显示的列数
function getColumnsPerRow() {
    const width = window.innerWidth;
    if (width < 480) return 1;
    if (width < 768) return 2;
    if (width < 1200) return 3;
    return 3;  // 默认3列
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    // 确保 DOM 完全加载后再加载热门网站
    if (document.readyState === 'loading') {
        // 页面还在加载中，等待完成
        setTimeout(() => {
            loadHotSites();
            console.log('✅ 热门网站已加载');
        }, 100);
    } else {
        // 页面已加载完成
        loadHotSites();
        console.log('✅ 热门网站已加载');
    }
    
    // 检查URL参数，自动搜索
    const urlParams = new URLSearchParams(window.location.search);
    const autoQuery = urlParams.get('q');
    if (autoQuery) {
        searchInput.value = autoQuery;
        setTimeout(() => handleSearch(), 500);
    }
    
    // 事件监听
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });
    
    // 模型选择器事件
    const deepseekBtn = document.getElementById('deepseekBtn');
    const qwenBtn = document.getElementById('qwenBtn');

    if (deepseekBtn) {
        if (getCurrentProvider() === 'deepseek') {
            deepseekBtn.classList.add('active');
        }
        deepseekBtn.addEventListener('click', () => {
            switchAIProvider('deepseek');
            deepseekBtn.classList.add('active');
            if (qwenBtn) {
                qwenBtn.classList.remove('active');
            }
            console.log('✅ 已切换到 DeepSeek 模型');
        });
    }

    if (qwenBtn) {
        if (getCurrentProvider() === 'qwen') {
            qwenBtn.classList.add('active');
        }
        qwenBtn.addEventListener('click', () => {
            switchAIProvider('qwen');
            qwenBtn.classList.add('active');
            if (deepseekBtn) {
                deepseekBtn.classList.remove('active');
            }
            console.log('✅ 已切换到 Qwen 3.5 Plus 模型');
        });
    }
    
    // 加载更多按钮事件
    loadMoreBtn.addEventListener('click', handleLoadMore);
    
    // 监听窗口大小变化
    window.addEventListener('resize', () => {
        columnsPerRow = getColumnsPerRow();
    });
    
    columnsPerRow = getColumnsPerRow();
    bindHotScroller();
});

const hotSitesByUrl = new Map();
const HOT_PAGE_COLUMNS = 4;
const HOT_ROWS = 2;
const HOT_AUTO_MS = 3000;
let hotDragged = false;
let hotPausedHover = false;
let hotPausedDrag = false;
let hotAutoTimer = null;

function currentUiLang() {
    return window.AisouI18n && typeof AisouI18n.getLang === 'function'
        ? AisouI18n.getLang()
        : 'zh-CN';
}

function findHotSite(url) {
    return websitesDatabase.find(site => site.url === url) || null;
}

function hotVisibleColumns() {
    if (window.matchMedia('(max-width: 480px)').matches) return 1;
    if (window.matchMedia('(max-width: 768px)').matches) return 2;
    return HOT_PAGE_COLUMNS;
}

function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function placeHotCard(element, index) {
    const perPage = HOT_PAGE_COLUMNS * HOT_ROWS;
    const page = Math.floor(index / perPage);
    const within = index % perPage;
    const row = Math.floor(within / HOT_PAGE_COLUMNS) + 1;
    const column = page * HOT_PAGE_COLUMNS + (within % HOT_PAGE_COLUMNS) + 1;
    element.style.gridRow = String(row);
    element.style.gridColumn = String(column);
}

// 加载固定的 16 个热门 AI 工具
function loadHotSites() {
    hotList.innerHTML = '';
    hotSitesByUrl.clear();

    if (typeof getFeaturedHotTools !== 'function') {
        console.warn('hot-tools.js 未加载，热门卡片无法展示。');
        return;
    }

    const entries = getFeaturedHotTools();
    let placed = 0;
    entries.forEach(entry => {
        const site = findHotSite(entry.url);
        if (!site) {
            console.warn(`Hot site with URL ${entry.url} not found in database.`);
            return;
        }
        hotSitesByUrl.set(entry.url, entry);
        const card = createHotSiteElement(site, entry);
        placeHotCard(card, placed);
        hotList.appendChild(card);
        placed += 1;
    });
    requestAnimationFrame(startHotAutoSlide);
}

function hotBlurb(entry) {
    if (typeof hotToolBlurb === 'function') {
        return hotToolBlurb(entry, currentUiLang());
    }
    return '';
}

function refreshHotCardDescriptions() {
    hotList.querySelectorAll('.hot-item').forEach(card => {
        const entry = hotSitesByUrl.get(card.dataset.url);
        const text = card.querySelector('p');
        if (entry && text) text.textContent = hotBlurb(entry);
    });
}

// 创建热门网站元素。名称用数据库品牌名，说明用当前界面语言。
// 使用真实 <a> 标签并声明 rel="nofollow noopener"：外链不传递权重，同时避免 window.opener 泄露。
function createHotSiteElement(site, entry) {
    const div = document.createElement('a');
    div.className = 'hot-item';
    div.setAttribute('role', 'listitem');
    div.dataset.url = entry.url;
    div.href = site.url;
    div.target = '_blank';
    div.rel = 'nofollow noopener noreferrer';

    const title = document.createElement('h4');
    title.textContent = typeof hotToolName === 'function' ? hotToolName(entry, site.name) : site.name;
    const text = document.createElement('p');
    text.textContent = hotBlurb(entry);
    div.append(title, text);

    // 横向拖拽时拦截误触发跳转
    div.addEventListener('click', (e) => {
        if (hotDragged) {
            e.preventDefault();
        }
    });

    return div;
}

function hotScrollMetrics() {
    const card = hotList.querySelector('.hot-item');
    const gap = parseFloat(getComputedStyle(hotList).columnGap) || 12;
    const column = card ? card.getBoundingClientRect().width + gap : 200;
    const max = Math.max(0, hotList.scrollWidth - hotList.clientWidth);
    const page = Math.min(max, Math.max(column, hotVisibleColumns() * column));
    return { column, page, max };
}

function scrollHotList(direction) {
    const { page, max } = hotScrollMetrics();
    const current = hotList.scrollLeft;
    let next = current + direction * page;
    let behavior = prefersReducedMotion() ? 'auto' : 'smooth';
    if (direction > 0 && current >= max - 4) {
        next = 0;
        behavior = 'auto';
    } else if (direction < 0 && current <= 4) {
        next = max;
        behavior = 'auto';
    } else {
        next = Math.max(0, Math.min(max, next));
    }
    hotList.scrollTo({ left: next, behavior });
}

function hotAutoPaused() {
    return hotPausedHover || hotPausedDrag || document.hidden || prefersReducedMotion() || hotSites.classList.contains('hidden');
}

function stopHotAutoSlide() {
    if (hotAutoTimer) {
        clearInterval(hotAutoTimer);
        hotAutoTimer = null;
    }
}

function startHotAutoSlide() {
    stopHotAutoSlide();
    if (prefersReducedMotion()) return;
    hotAutoTimer = setInterval(() => {
        if (hotAutoPaused()) return;
        scrollHotList(1);
    }, HOT_AUTO_MS);
}

function bindHotScroller() {
    const prev = document.getElementById('hotPrev');
    const next = document.getElementById('hotNext');
    if (prev) prev.addEventListener('click', () => {
        scrollHotList(-1);
        startHotAutoSlide();
    });
    if (next) next.addEventListener('click', () => {
        scrollHotList(1);
        startHotAutoSlide();
    });

    let dragging = false;
    let startX = 0;
    let startScroll = 0;

    const pauseForHover = (event) => {
        if (event.pointerType === 'touch') return;
        hotPausedHover = true;
    };
    const resumeAfterHover = (event) => {
        if (event.pointerType === 'touch') return;
        hotPausedHover = false;
        startHotAutoSlide();
    };
    hotSites.addEventListener('pointerenter', pauseForHover);
    hotSites.addEventListener('pointerleave', resumeAfterHover);

    hotList.addEventListener('pointerdown', (event) => {
        startX = event.clientX;
        hotDragged = false;
        hotPausedDrag = true;
        if (event.pointerType === 'touch' || event.button !== 0) return;
        dragging = true;
        startScroll = hotList.scrollLeft;
        hotList.classList.add('is-dragging');
        hotList.setPointerCapture(event.pointerId);
    });

    hotList.addEventListener('pointermove', (event) => {
        if (event.pointerType === 'touch') {
            if (Math.abs(event.clientX - startX) > 6) hotDragged = true;
            return;
        }
        if (!dragging) return;
        const delta = event.clientX - startX;
        if (Math.abs(delta) > 6) hotDragged = true;
        hotList.scrollLeft = startScroll - delta;
    });

    const endDrag = () => {
        hotPausedDrag = false;
        if (!dragging) {
            startHotAutoSlide();
            return;
        }
        dragging = false;
        hotList.classList.remove('is-dragging');
        startHotAutoSlide();
    };
    hotList.addEventListener('pointerup', endDrag);
    hotList.addEventListener('pointercancel', endDrag);
    hotList.addEventListener('click', (event) => {
        if (!hotDragged) return;
        event.preventDefault();
        event.stopPropagation();
        hotDragged = false;
    }, true);

    hotList.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowRight') {
            event.preventDefault();
            scrollHotList(1);
            startHotAutoSlide();
        } else if (event.key === 'ArrowLeft') {
            event.preventDefault();
            scrollHotList(-1);
            startHotAutoSlide();
        }
    });
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) stopHotAutoSlide();
        else startHotAutoSlide();
    });
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (typeof motion.addEventListener === 'function') {
        motion.addEventListener('change', startHotAutoSlide);
    }
}

document.addEventListener('aisou:lang', refreshHotCardDescriptions);

// 处理搜索
async function handleSearch() {
    const query = searchInput.value.trim();
    
    if (!query) {
        alert(t('search.emptyAlert'));
        return;
    }
    
    console.log('🔎 用户搜索:', query);
    
    resultsView = 'idle';
    // 隐藏热门推荐，显示加载动画
    hotSites.classList.add('hidden');
    results.classList.add('hidden');
    loading.classList.remove('hidden');
    
    try {
        // 检查缓存
        const cached = getCache(query);
        if (cached) {
            // 缓存命中（只会是非空结果，因为 setCache 不缓存空结果）
            if (cached.length > 0) {
                console.log('💾 使用缓存结果，共', cached.length, '个');
                displayResults(cached, query);
                return;
            }
        }
        
        console.log('🌐 开始搜索（先本地，AI按需加载）...');
        
        // 重置全局搜索状态
        localResults = [];
        aiResults = [];
        aiSearchComplete = false;
        isFetchingAI = false;
        currentQuery = query;
        
        const provider = getCurrentProvider();
        
        // 1️⃣ 立即执行本地搜索
        console.log('1️⃣ 执行本地搜索...');
        localResults = searchLocalDatabase(query);
        console.log('✅ 本地搜索完成:', localResults.length, '个结果');
        
        // 2️⃣ 立即显示本地结果（不等 AI）
        loading.classList.add('hidden');
        results.classList.remove('hidden');
        resultsTitle.textContent = '';
        allSearchResults = [...localResults];
        currentDisplayedCount = 0;
        resultsList.innerHTML = '';
        displayMore();
        
        // 3️⃣ 记录 AI 状态（首次点击“更多推荐”时才调用）
        console.log(`🔑 AI 代理检查 - 提供商: ${provider}`);
        console.log('🤖 AI 将在用户点击“更多推荐”后通过本地代理触发');
        
        updateLoadMoreButton();
        
    } catch (error) {
        console.error('❌ 搜索错误:', error);
        console.error('💥 完整错误信息:', {
            message: error.message,
            stack: error.stack,
            error: error
        });
        
        resultsView = 'error-search';
        resultsCountMode = 'hidden';
        loading.classList.add('hidden');
        results.classList.remove('hidden');
        resultsTitle.textContent = t('results.errorTitle');
        resultsCount.textContent = '';
        resultsList.innerHTML = '<p style="text-align:center;color:#ff3b30;padding:40px;">' + escapeHtml(t('results.errorNetwork')) + '</p>';
        loadMoreContainer.classList.add('hidden');
    }
}

// 用户点击后按需加载 AI 推荐
async function loadNextAIBatch() {
    if (isFetchingAI) {
        console.log('⚠️ AI 搜索正在进行中，忽略重复请求');
        return;
    }
    
    if (aiSearchComplete) {
        console.log('ℹ️ AI 搜索已完成，无需再次请求');
        return;
    }
    
    isFetchingAI = true;
    updateLoadMoreButton();
    
    try {
        console.log('📡 请求 AI 推荐...');
        const existingResults = [...localResults, ...aiResults];
        const aiPayload = await getAIRecommendations(
            currentQuery,
            existingResults,
            AI_BATCH_LIMIT
        );
        const intent = aiPayload?.intent || {
            userIntent: '其他',
            category: 'AI推荐',
            keywords: [currentQuery],
            intent: `搜索${currentQuery}相关内容`,
            isBrandSearch: false
        };
        const recommendations = aiPayload?.recommendations || [];
        const rawCount = Array.isArray(recommendations) ? recommendations.length : 0;
        console.log('✅ AI 推荐获取完成:', rawCount, '个原始结果');
        
        const prepared = prepareAIRecommendations(
            recommendations,
            intent,
            currentQuery,
            existingResults
        );
        console.log('✅ 过滤后保留:', prepared.length, '个推荐');
        
        if (prepared.length === 0) {
            aiSearchComplete = true;
            console.log('ℹ️ 本轮 AI 未返回可用结果，标记为完成');
            return;
        }
        
        aiResults = aiResults.concat(prepared);
        allSearchResults = allSearchResults.concat(prepared);
        
        if (prepared.length < AI_BATCH_LIMIT) {
            aiSearchComplete = true;
            console.log('ℹ️ AI 返回结果不足上限，视为已无更多推荐');
        }
        
        displayMore();
    } catch (error) {
        console.error('❌ AI 推荐加载失败:', error);
        aiSearchComplete = true;
        if (currentDisplayedCount <= localResults.length) {
            results.classList.remove('hidden');
            resultsCountMode = 'local';
            if (resultsView === 'idle') resultsView = 'list';
            renderResultsCount();
        }
        const detail = (window.AisouI18n && AisouI18n.translateError(error.message)) || error.message || t('results.aiFailFallback');
        alert(t('results.aiFail', { message: detail || t('results.aiFailFallback') }));
    } finally {
        isFetchingAI = false;
        updateLoadMoreButton();
    }
}

// 过滤并标准化 AI 推荐结果
function prepareAIRecommendations(recommendations, intent, query, existingResults) {
    if (!Array.isArray(recommendations)) {
        return [];
    }
    
    const normalized = [];
    const existingUrls = new Set();
    const existingNames = new Set();
    
    [...(existingResults || []), ...(allSearchResults || [])].forEach(item => {
        if (item?.url) {
            existingUrls.add(item.url.toLowerCase());
        }
        if (item?.name) {
            existingNames.add(item.name.toLowerCase());
        }
    });
    
    const keywords = buildKeywordList(query, intent);
    const fallbackCategory = intent?.category || 'AI推荐';
    
    for (const rec of recommendations) {
        if (!rec || typeof rec !== 'object') {
            continue;
        }
        
        const name = (rec.name || '').trim();
        const url = (rec.url || '').trim();
        const description = (rec.description || '').trim();
        
        if (!name || !url || !isHttpUrl(url)) {
            console.log('� 跳过字段缺失或URL非法的推荐:', rec);
            continue;
        }
        
        const matchText = `${name} ${description}`.toLowerCase();
        const isRelevant = keywords.some(keyword => keyword && matchText.includes(keyword));
        if (!isRelevant) {
            console.log('🚫 跳过与关键词无关的推荐:', name);
            continue;
        }
        
        const lowerUrl = url.toLowerCase();
        const lowerName = name.toLowerCase();
        if (existingUrls.has(lowerUrl) || existingNames.has(lowerName)) {
            console.log('🚫 跳过重复推荐:', name);
            continue;
        }
        
        existingUrls.add(lowerUrl);
        existingNames.add(lowerName);
        
        normalized.push({
            name,
            url,
            description,
            category: rec.category || fallbackCategory,
            type: rec.type || '其他',
            source: 'ai'
        });
        
        if (normalized.length >= AI_BATCH_LIMIT) {
            break;
        }
    }
    
    return normalized;
}

function buildKeywordList(query, intent) {
    const keywordSet = new Set();
    if (typeof query === 'string') {
        const lower = query.trim().toLowerCase();
        if (lower) {
            keywordSet.add(lower);
        }
        lower.split(/[\s,，、]+/).forEach(part => {
            const token = part.trim();
            if (token) {
                keywordSet.add(token.toLowerCase());
            }
        });
    }
    
    if (intent?.keywords && Array.isArray(intent.keywords)) {
        intent.keywords.forEach(keyword => {
            const token = (keyword || '').trim().toLowerCase();
            if (token) {
                keywordSet.add(token);
            }
        });
    }
    
    return Array.from(keywordSet).filter(Boolean);
}

function normalizeSearchText(value) {
    return String(value || '').trim().toLowerCase();
}

function getSiteSearchFields(site) {
    return {
        name: normalizeSearchText(site?.name),
        description: normalizeSearchText(site?.description),
        category: normalizeSearchText(site?.category),
        subtype: normalizeSearchText(site?.subtype),
        tags: Array.isArray(site?.tags) ? site.tags.map(tag => normalizeSearchText(tag)).filter(Boolean) : []
    };
}

function calculateSiteSearchScore(site, keywords, exactQuery, options = {}) {
    const { isBrandSearch = false, intentCategory = '' } = options;
    const fields = getSiteSearchFields(site);
    let score = 0;

    if (intentCategory && fields.category === normalizeSearchText(intentCategory)) {
        score += 12;
    }

    const applyKeywordScore = (keyword, multiplier = 1) => {
        if (!keyword) {
            return;
        }

        if (fields.tags.some(tag => tag.includes(keyword))) score += 12 * multiplier;
        if (fields.subtype.includes(keyword)) score += 10 * multiplier;
        if (fields.name.includes(keyword)) score += 8 * multiplier;
        if (fields.category.includes(keyword)) score += 5 * multiplier;
        if (fields.description.includes(keyword)) score += 2 * multiplier;
    };

    if (isBrandSearch) {
        applyKeywordScore(exactQuery, 3);
    }

    keywords.forEach(keyword => applyKeywordScore(keyword, 1));

    if (exactQuery) {
        applyKeywordScore(exactQuery, 1.5);
    }

    return score;
}

function isHttpUrl(url) {
    return /^https?:\/\//i.test(url || '');
}

// 智能搜索主函数
async function intelligentSearch(query) {
    try {
        console.log('🔍 智能搜索开始，查询词:', query);
        
        // 1. 先本地搜索
        console.log('1️⃣ 匹配本地数据库...');
        const localResults = searchLocalDatabase(query);
        console.log('✅ 本地匹配结果:', localResults.length, '个');
        
        // 2. 单次 AI 调用补充推荐
        console.log('2️⃣ 获取AI推荐...');
        const aiPayload = await getAIRecommendations(query, localResults);
        const intent = aiPayload?.intent || {
            userIntent: '其他',
            category: 'AI推荐',
            keywords: [query],
            intent: `搜索${query}相关内容`,
            isBrandSearch: false
        };
        const aiRecommendations = prepareAIRecommendations(aiPayload?.recommendations || [], intent, query, localResults);
        console.log('✅ AI推荐结果:', aiRecommendations.length, '个');
        
        // 4. 合并结果：本地优先，然后AI推荐
        const allResults = [
            ...localResults.map(r => ({...r, source: 'local'})),
            ...aiRecommendations.map(r => ({...r, source: 'ai'}))
        ];
        
        console.log('✅ 智能搜索完成，总共:', allResults.length, '个结果');
        return allResults;
        
    } catch (error) {
        console.error('❌ AI搜索失败:', error.message);
        console.error('📌 完整错误:', error);
        console.log('📌 回退到本地搜索...');
        // AI失败时回退到本地搜索
        const localResults = searchLocalDatabase(query);
        console.log('✓ 本地搜索返回:', localResults.length, '个结果');
        return localResults;
    }
}

// 本地数据库简单搜索（无AI时使用）
function searchLocalDatabase(query) {
    const lowerQuery = normalizeSearchText(query);
    const keywords = buildKeywordList(query, { keywords: [query] });

    return websitesDatabase
        .map(site => {
            const score = calculateSiteSearchScore(site, keywords, lowerQuery, {
                isBrandSearch: false,
                intentCategory: ''
            });

            return score > 0 ? { ...site, score, source: 'local' } : null;
        })
        .filter(Boolean)
        .sort((a, b) => b.score - a.score);
}

// 根据意图匹配本地数据库
function matchLocalDatabase(intent, originalQuery) {
    const results = [];
    const lowerQuery = normalizeSearchText(originalQuery);
    const isBrandSearch = intent.isBrandSearch === true;
    const keywords = Array.isArray(intent?.keywords) && intent.keywords.length > 0
        ? buildKeywordList(originalQuery, intent)
        : buildKeywordList(originalQuery, { keywords: [originalQuery] });
    
    websitesDatabase.forEach(site => {
        const score = calculateSiteSearchScore(site, keywords, lowerQuery, {
            isBrandSearch,
            intentCategory: intent?.category || ''
        });
        
        // 添加到结果集
        if (score > 0) {
            results.push({...site, score});
        }
    });
    
    // 按分数排序并返回
    return Array.from(results)
        .sort((a, b) => b.score - a.score)
        .slice(0, isBrandSearch ? 15 : 10);  // 品牌搜索时取更多结果
}

// AI推荐补充网站（单次调用，同时返回意图和推荐）
async function getAIRecommendations(query, existingResults, limit = AI_BATCH_LIMIT) {
    const names = (existingResults || []).map(r => r && r.name).filter(Boolean);
    const urls = (existingResults || []).map(r => r && r.url).filter(Boolean);
    const existingNames = names.join('、');
    const existingUrls = urls.join('、');
    const apiConfig = getAPIConfig();

        const systemPrompt = `你是一个专业的网站推荐助手。
请一次性完成“用户意图分析 + 网站推荐”，并且必须严格返回 JSON 对象。
禁止 Markdown、禁止解释、禁止代码块、禁止多余前后缀。
JSON 格式固定为：
{
    "intent": {
        "userIntent": "",
        "category": "",
        "keywords": [""],
        "intent": "",
        "isBrandSearch": false
    },
    "recommendations": [
        {
            "name": "",
            "url": "https://...",
            "description": "不超过28个字",
            "category": "",
            "type": "官方|工具|资讯|社区|教程|数据|其他"
        }
    ]
}
规则：
1. 仅推荐高度相关的网站；
2. 最多返回 ${limit} 个网站；
3. 不要返回已出现的网站；
4. description 必须简短，不超过 28 个字；
5. 如果拿不准，就少返回，不要编造。`;

    const userPrompt = `用户搜索词：${query}
已存在网站名称：${existingNames || '无'}
已存在网站链接：${existingUrls || '无'}
请识别用户意图，并推荐最多 ${limit} 个未出现过、与搜索需求强相关的网站。
返回严格 JSON 对象，不要任何解释。`;

    const response = await fetch(apiConfig.apiUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            model: apiConfig.model,
            task: 'search-assistant',
            query,
            limit,
            existingResults,
            systemPrompt,
            userPrompt,
            temperature: 0.2,
            top_p: 0.9
        })
    });
    
    console.log('🔄 AI 推荐 API 响应状态:', response.status);
    
    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`AI推荐 API 状态错误: ${response.status} ${response.statusText} ${errorText}`.trim());
    }
    
    let data;
    try {
        data = await response.json();
        console.log('✅ JSON 解析完成');
    } catch (parseError) {
        console.error('❌ 响应 JSON 解析失败:', parseError.message);
        throw parseError;
    }
    
    if (!data.data || typeof data.data !== 'object') {
        console.error('❌ API 响应格式错误，完整响应:', JSON.stringify(data).substring(0, 500));
        throw new Error('AI 推荐响应格式错误：缺少 data 字段');
    }

    const intent = data.data.intent && typeof data.data.intent === 'object'
        ? data.data.intent
        : {
            userIntent: '其他',
            category: 'AI推荐',
            keywords: [query],
            intent: `搜索${query}相关内容`,
            isBrandSearch: false
        };
    const recommendations = Array.isArray(data.data.recommendations)
        ? data.data.recommendations
        : [];

    console.log(`✅ AI 为"${query}"推荐了 ${recommendations.length} 个网站`);
    return { intent, recommendations };
}

// 显示搜索结果
function displayResults(searchResults, query) {
    console.log('displayResults called with', searchResults.length, 'results');
    loading.classList.add('hidden');
    
    if (!Array.isArray(searchResults)) {
        console.error('searchResults 不是数组:', searchResults);
        resultsView = 'error-generic';
        resultsCountMode = 'hidden';
        results.classList.remove('hidden');
        resultsTitle.textContent = t('results.errorTitle');
        resultsCount.textContent = '';
        resultsList.innerHTML = '<p style="text-align:center;color:#666;padding:40px;">' + escapeHtml(t('results.errorGeneric')) + '</p>';
        loadMoreContainer.classList.add('hidden');
        return;
    }
    
    if (searchResults.length === 0) {
        resultsView = 'empty';
        resultsCountMode = 'hidden';
        results.classList.remove('hidden');
        resultsTitle.textContent = t('results.noneTitle');
        resultsCount.textContent = '';
        resultsList.innerHTML = '<p style="text-align:center;color:#666;padding:40px;">' + t('results.noneBody') + '</p>';
        loadMoreContainer.classList.add('hidden');
        return;
    }
    
    console.log('显示', searchResults.length, '个结果');
    
    // 重置并保存所有搜索结果
    currentQuery = query;
    isFetchingAI = false;
    localResults = searchResults.filter(item => item && item.source === 'local');
    aiResults = searchResults.filter(item => item && item.source === 'ai');

    if (localResults.length === 0 && aiResults.length === 0) {
        localResults = searchResults.map(item => ({...item, source: item?.source || 'local'}));
        aiResults = [];
    }
    
    allSearchResults = [...localResults, ...aiResults];
    aiSearchComplete = false;
    currentDisplayedCount = 0;
    
    // 清空之前的结果
    resultsList.innerHTML = '';
    
    // 显示初始结果
    results.classList.remove('hidden');
    resultsTitle.textContent = '';
    resultsCountMode = 'shown';
    resultsCount.textContent = t('results.count', { n: allSearchResults.length });
    
    // 显示第一批结果
    displayMore();
}

// 计算要显示的数量（分批加载）
function calculateDisplayCount(columnsPerRow) {
    // 每次加载 10 个结果，让用户分批查看
    // 10个结果足够用户做出初步选择
    // 需要更多时再点击"更多推荐"
    return 10;
}

// 显示更多结果
async function handleLoadMore() {
    if (isFetchingAI) {
        console.log('⚠️ AI 搜索进行中，请稍候...');
        return;
    }
    
    loadMoreBtn.disabled = true;
    loadMoreText.textContent = t('loadMore.loading');
    
    try {
        if (currentDisplayedCount < allSearchResults.length) {
            console.log('⬇️ 展示缓冲中的更多结果');
            displayMore();
        } else if (currentDisplayedCount < localResults.length) {
            console.log('⬇️ 还有本地结果待展示');
            displayMore();
        } else {
            console.log('🤖 触发 AI 推荐批次加载');
            await loadNextAIBatch();
        }
    } finally {
        if (!isFetchingAI) {
            loadMoreBtn.disabled = false;
        }
        updateLoadMoreButton();
    }
}

function showResultsHint(message, duration = 2600) {
    let hint = document.getElementById('resultsHint');

    if (!hint) {
        hint = document.createElement('div');
        hint.id = 'resultsHint';
        hint.className = 'results-hint';
        results.insertBefore(hint, resultsList);
    }

    hint.dataset.i18nKey = message;
    hint.textContent = t(message);
    hint.classList.add('visible');

    if (resultsHintTimer) {
        clearTimeout(resultsHintTimer);
    }

    resultsHintTimer = setTimeout(() => {
        hint.classList.remove('visible');
    }, duration);
}

// 执行显示更多逻辑
function displayMore() {
    // 防御性检查
    if (!Array.isArray(allSearchResults)) {
        console.error('displayMore: allSearchResults 无效');
        return;
    }
    
    // 如果本地结果为空，显示加载提示
    if (allSearchResults.length === 0) {
        console.log('⏳ 当前无结果，提示用户点击 AI 推荐...');
        resultsView = 'awaiting';
        resultsCountMode = 'none';
        resultsCount.textContent = t('results.noneCount');
        resultsList.innerHTML = '';
        showResultsHint('results.emptyHint');
        updateLoadMoreButton();
        return;
    }
    
    // 每次加载 10 个结果
    const itemsPerLoad = 10;
    const startIndex = currentDisplayedCount;
    const endIndex = Math.min(currentDisplayedCount + itemsPerLoad, allSearchResults.length);
    
    // 防止无效的索引范围
    if (startIndex >= endIndex) {
        console.log('⚠️ displayMore: 无效的索引范围，startIndex(' + startIndex + ') >= endIndex(' + endIndex + ')');
        console.log('📊 当前状态: 已显示 ' + currentDisplayedCount + '/' + allSearchResults.length);
        return;
    }
    
    console.log(`displayMore: 显示第 ${startIndex+1} 到 ${endIndex} 个，共 ${allSearchResults.length} 个`);
    
    // 将新结果添加到列表
    for (let i = startIndex; i < endIndex; i++) {
        try {
            const site = allSearchResults[i];
            if (!site) {
                console.error('site 为空:', i);
                continue;
            }
            const item = createResultElement(site);
            if (item) {
                resultsList.appendChild(item);
            }
        } catch (e) {
            console.error('创建结果元素失败:', e, i);
        }
    }
    
    currentDisplayedCount = endIndex;
    resultsView = 'list';
    resultsCountMode = 'shown';
    
    // 更新结果计数
    resultsCount.textContent = t('results.count', { n: currentDisplayedCount });
    
    // 更新"更多推荐"按钮
    updateLoadMoreButton();
}

// 更新"更多推荐"按钮状态
function updateLoadMoreButton() {
    const remainingBuffered = allSearchResults.length - currentDisplayedCount;
    const canShowBuffered = remainingBuffered > 0;
    const providerLabel = getCurrentProvider() === 'deepseek' ? 'DeepSeek' : 'Qwen';
    const localRemaining = Math.max(localResults.length - currentDisplayedCount, 0);
    const canTriggerAI = !aiSearchComplete && currentDisplayedCount >= localResults.length;
    
    console.log('📍 按钮状态检查:', {
        currentDisplayed: currentDisplayedCount,
        totalResultsCached: allSearchResults.length,
        localRemaining,
        remainingBuffered,
        aiComplete: aiSearchComplete,
        isFetchingAI,
        canTriggerAI
    });
    
    if (canShowBuffered) {
        loadMoreContainer.classList.remove('hidden');
        loadMoreBtn.disabled = false;
        loadMoreText.textContent = t('loadMore.remaining', { n: remainingBuffered });
        return;
    }
    
    if (isFetchingAI) {
        loadMoreContainer.classList.remove('hidden');
        loadMoreBtn.disabled = true;
        loadMoreText.textContent = t('loadMore.aiSearching');
        return;
    }
    
    if (canTriggerAI) {
        loadMoreContainer.classList.remove('hidden');
        loadMoreBtn.disabled = false;
        loadMoreText.textContent = t('loadMore.ai');
        return;
    }
    
    if (localRemaining > 0) {
        loadMoreContainer.classList.remove('hidden');
        loadMoreBtn.disabled = false;
        loadMoreText.textContent = t('loadMore.remaining', { n: localRemaining });
        return;
    }
    
    loadMoreContainer.classList.add('hidden');
    loadMoreBtn.disabled = true;
    console.log('✅ 没有更多结果，隐藏按钮');
}

// 创建结果元素。使用真实 <a> 标签并声明 rel="nofollow noopener"，外链不传递权重。
function createResultElement(site) {
    const link = document.createElement('a');
    link.className = 'result-item';
    link.href = site.url;
    link.target = '_blank';
    link.rel = 'nofollow noopener noreferrer';

    const isAI = site.source === 'ai';
    const tagText = isAI ? t('tag.ai') : site.category;
    const subtypeText = !isAI && site.subtype ? site.subtype : '';

    // 获取分类颜色。AI 标签用固定原文键，避免译文改变配色。
    const colorScheme = getCategoryColor(isAI ? 'AI推荐' : tagText);

    // 创建标签样式
    const tagStyle = `background: ${colorScheme.bg}; color: ${colorScheme.text};`;
    const subtypeStyle = 'background: rgba(102, 126, 234, 0.12); color: #4c51bf;';
    const subtypeHtml = subtypeText
        ? `<span class="tag subtype-tag" style="${subtypeStyle}">${escapeHtml(subtypeText)}</span>`
        : '';

    // 动态文本一律转义，避免数据里的特殊字符破坏结构
    link.innerHTML = `
        <div class="result-header">
        <span class="tag category-tag" style="${tagStyle}">${escapeHtml(tagText)}</span>
        ${subtypeHtml}
        <h3>${escapeHtml(site.name)}</h3>
        </div>
        <div class="url">${escapeHtml(site.url)}</div>
        <p>${escapeHtml(site.description)}</p>
    `;

    return link;
}

function refreshHintText() {
    const hint = document.getElementById('resultsHint');
    if (hint && hint.dataset.i18nKey && hint.classList.contains('visible')) {
        hint.textContent = t(hint.dataset.i18nKey);
    }
}

function refreshLocalizedDynamicText() {
    if (!results || resultsView === 'idle' || results.classList.contains('hidden')) return;
    const mode = resultsCountMode;

    if (resultsView === 'error-search') {
        resultsTitle.textContent = t('results.errorTitle');
        resultsCountMode = 'hidden';
        renderResultsCount();
        resultsList.innerHTML = '<p style="text-align:center;color:#ff3b30;padding:40px;">' + escapeHtml(t('results.errorNetwork')) + '</p>';
        return;
    }

    if (resultsView === 'error-generic') {
        resultsTitle.textContent = t('results.errorTitle');
        resultsCountMode = 'hidden';
        renderResultsCount();
        resultsList.innerHTML = '<p style="text-align:center;color:#666;padding:40px;">' + escapeHtml(t('results.errorGeneric')) + '</p>';
        return;
    }

    if (resultsView === 'empty') {
        resultsTitle.textContent = t('results.noneTitle');
        resultsCountMode = 'hidden';
        renderResultsCount();
        resultsList.innerHTML = '<p style="text-align:center;color:#666;padding:40px;">' + t('results.noneBody') + '</p>';
        return;
    }

    if (resultsView === 'awaiting') {
        resultsCountMode = 'none';
        renderResultsCount();
        refreshHintText();
        updateLoadMoreButton();
        return;
    }

    if (resultsView === 'list') {
        const shown = currentDisplayedCount;
        resultsTitle.textContent = '';
        resultsList.innerHTML = '';
        for (let i = 0; i < shown; i += 1) {
            const site = allSearchResults[i];
            if (!site) continue;
            const item = createResultElement(site);
            if (item) resultsList.appendChild(item);
        }
        resultsCountMode = mode === 'local' ? 'local' : 'shown';
        renderResultsCount();
        refreshHintText();
        updateLoadMoreButton();
    }
}

document.addEventListener('aisou:lang', refreshLocalizedDynamicText);

