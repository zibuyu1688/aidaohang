// Visitor-facing interface strings. Catalog site names, descriptions, and tags stay as stored.
(function () {
    const STORAGE_KEY = 'aisou.lang';
    const LANG_OPTIONS = [
        ['zh-CN', '简体中文'],
        ['zh-TW', '繁體中文'],
        ['en', 'English'],
        ['ja', '日本語'],
        ['ko', '한국어'],
        ['fr', 'Français'],
        ['de', 'Deutsch'],
        ['it', 'Italiano'],
        ['ru', 'Русский']
    ];

    const MESSAGES = {
        'zh-CN': {
            meta: {
                title: '爱搜 AISearch - AI 驱动的精准导航',
                titleAll: '快速访问 - 爱搜 AISearch',
                titleCategories: '分类导航 - 爱搜 AISearch',
                titleStats: '网站统计 - 爱搜 AISearch',
                titleSetup: '快速配置 - AI导航'
            },
            subtitle: 'AI 驱动\u00a0\u00a0最简洁的导航网站',
            search: {
                placeholder: '搜索网站或描述你的需求，如：抠图、Ai去水印...',
                aria: '搜索',
                emptyAlert: '请输入搜索关键词'
            },
            model: { label: 'AI 模型:' },
            loading: '爱搜精准搜索中...',
            results: {
                title: '为你找到以下网站',
                errorTitle: '😢 搜索出错',
                errorNetwork: '搜索出错，请检查您的网络连接或稍后重试',
                errorGeneric: '搜索过程中出现错误，请稍后重试',
                noneTitle: '😢 没有找到相关网站',
                noneBody: '试试其他关键词吧<br><br>💡 试试搜索："抠图"、"去水印"、"AI绘画"',
                count: '{n} 个结果',
                localCount: '{n} 个本地结果',
                noneCount: '暂无结果',
                emptyHint: '暂无匹配结果，可点击下方“更多推荐（AI推荐）”获取网站建议',
                aiFail: 'AI 推荐加载失败：{message}',
                aiFailFallback: '请检查本地服务和控制台日志'
            },
            loadMore: {
                default: '更多推荐',
                loading: '加载中...',
                remaining: '更多推荐 (剩余 {n} 个)',
                aiSearching: 'AI 搜索中...',
                ai: '更多推荐 (AI推荐)'
            },
            hot: { title: '热门工具', prev: '向左查看', next: '向右查看' },
            lang: { label: '语言' },
            tag: { ai: 'AI推荐' },
            all: {
                title: '🌟 所有网站一览',
                stats: '共收录 {sites} 个网站 / {cats} 个分类',
                placeholder: '快速搜索网站名称、标签或描述...',
                empty: '未找到匹配的网站',
                searchHeading: '搜索结果 ({n}个)',
                back: '🏠 返回首页'
            },
            cat: {
                title: '📁 分类导航',
                subtitle: '按类别快速找到你需要的网站',
                aiSection: '🤖 AI工具专区',
                crossSection: '🚀 跨境电商专区',
                designSection: '🎨 设计师工具箱',
                otherSection: '🌐 常用工具',
                hot: 'HOT',
                new: 'NEW',
                back: '🏠 返回首页',
                browseAll: '🌟 浏览所有网站',
                subtypeTitle: '高频子类型',
                subtypeEmpty: '该分类正在持续细分中',
                fallbackDesc: '精选优质网站推荐'
            },
            stats: {
                title: '📊 网站统计',
                subtitle: 'AI导航收录的优质网站数据',
                total: '总网站数',
                totalLabel: '个精选网站',
                categories: '分类数量',
                categoriesLabel: '个主要分类',
                hot: '热门推荐',
                hotLabel: '个首页展示',
                max: '最大分类',
                loading: '加载中...',
                maxLabel: '{name}分类',
                details: '📁 分类详情',
                itemCount: '{n} 个',
                back: '🏠 返回首页'
            },
            setup: {
                title: '🚀 快速开始',
                subtitle: '当前版本由服务端环境变量统一管理 API，无需在浏览器手动配置密钥',
                step1: '📋 步骤1: 服务端已接管密钥',
                step1body: 'DeepSeek API Key 不会再显示在页面中，也不会保存到浏览器本地。',
                step2: '🎉 步骤2: 开始使用',
                step2body: '配置完成后，点击下方按钮开始使用：',
                goHome: '🏠 进入首页',
                test: '🧪 测试搜索',
                serverManaged: '由服务器管理',
                note: '💡 <strong>提示：</strong><br>• API Key 现在只保存在服务端环境变量中<br>• 浏览器端不会保存也不会显示任何真实密钥<br>• 试试搜索："抠图"、"去水印"、"AI绘画"'
            },
            errors: {
                missingParams: '缺少 task 或 query 参数',
                postOnly: '只支持 POST 请求',
                emptyAi: 'AI 返回内容为空',
                badJson: 'AI 未返回有效 JSON',
                missingKey: '服务端尚未配置 API 密钥',
                proxyFailed: 'AI 代理请求失败',
                upstream: 'AI 服务请求失败，请稍后重试'
            }
        },
        'zh-TW': {
            meta: {
                title: '爱搜 AISearch - AI 驅動的精準導航',
                titleAll: '快速存取 - 爱搜 AISearch',
                titleCategories: '分類導航 - 爱搜 AISearch',
                titleStats: '網站統計 - 爱搜 AISearch',
                titleSetup: '快速設定 - AI導航'
            },
            subtitle: 'AI 驅動\u00a0\u00a0最簡潔的導航網站',
            search: {
                placeholder: '搜尋網站或描述你的需求，如：去背、AI 去浮水印...',
                aria: '搜尋',
                emptyAlert: '請輸入搜尋關鍵詞'
            },
            model: { label: 'AI 模型:' },
            loading: '爱搜精準搜尋中...',
            results: {
                title: '為你找到以下網站',
                errorTitle: '😢 搜尋出錯',
                errorNetwork: '搜尋出錯，請檢查你的網路連線或稍後重試',
                errorGeneric: '搜尋過程中出現錯誤，請稍後重試',
                noneTitle: '😢 沒有找到相關網站',
                noneBody: '試試其他關鍵詞吧<br><br>💡 試試搜尋：「去背」、「去浮水印」、「AI 繪圖」',
                count: '{n} 個結果',
                localCount: '{n} 個本地結果',
                noneCount: '暫無結果',
                emptyHint: '暫無相符結果，可點下方「更多推薦（AI 推薦）」取得網站建議',
                aiFail: 'AI 推薦載入失敗：{message}',
                aiFailFallback: '請檢查本地服務與主控台日誌'
            },
            loadMore: {
                default: '更多推薦',
                loading: '載入中...',
                remaining: '更多推薦（剩餘 {n} 個）',
                aiSearching: 'AI 搜尋中...',
                ai: '更多推薦（AI 推薦）'
            },
            hot: { title: '熱門工具', prev: '向左查看', next: '向右查看' },
            lang: { label: '語言' },
            tag: { ai: 'AI 推薦' },
            all: {
                title: '🌟 所有網站一覽',
                stats: '共收錄 {sites} 個網站 / {cats} 個分類',
                placeholder: '快速搜尋網站名稱、標籤或描述...',
                empty: '未找到相符的網站',
                searchHeading: '搜尋結果 ({n}個)',
                back: '🏠 返回首頁'
            },
            cat: {
                title: '📁 分類導航',
                subtitle: '按類別快速找到你需要的網站',
                aiSection: '🤖 AI工具專區',
                crossSection: '🚀 跨境電商專區',
                designSection: '🎨 設計師工具箱',
                otherSection: '🌐 常用工具',
                hot: '熱門',
                new: '新',
                back: '🏠 返回首頁',
                browseAll: '🌟 瀏覽所有網站',
                subtypeTitle: '高頻子類型',
                subtypeEmpty: '此分類正在持續細分中',
                fallbackDesc: '精選優質網站推薦'
            },
            stats: {
                title: '📊 網站統計',
                subtitle: 'AI導航收錄的優質網站數據',
                total: '總網站數',
                totalLabel: '個精選網站',
                categories: '分類數量',
                categoriesLabel: '個主要分類',
                hot: '熱門推薦',
                hotLabel: '個首頁展示',
                max: '最大分類',
                loading: '載入中...',
                maxLabel: '{name}分類',
                details: '📁 分類詳情',
                itemCount: '{n} 個',
                back: '🏠 返回首頁'
            },
            setup: {
                title: '🚀 快速開始',
                subtitle: '目前版本由伺服器環境變數統一管理 API，無需在瀏覽器手動設定金鑰',
                step1: '📋 步驟1: 伺服器已接管金鑰',
                step1body: 'DeepSeek API Key 不會再顯示在頁面中，也不會儲存到瀏覽器本地。',
                step2: '🎉 步驟2: 開始使用',
                step2body: '設定完成後，點擊下方按鈕開始使用：',
                goHome: '🏠 進入首頁',
                test: '🧪 測試搜尋',
                serverManaged: '由伺服器管理',
                note: '💡 <strong>提示：</strong><br>• API Key 現在只保存在伺服器環境變數中<br>• 瀏覽器端不會儲存也不會顯示任何真實金鑰<br>• 試試搜尋：「去背」、「去浮水印」、「AI 繪圖」'
            },
            errors: {
                missingParams: '缺少 task 或 query 參數',
                postOnly: '只支援 POST 請求',
                emptyAi: 'AI 回傳內容為空',
                badJson: 'AI 未回傳有效 JSON',
                missingKey: '伺服器尚未設定 API 金鑰',
                proxyFailed: 'AI 代理請求失敗',
                upstream: 'AI 服務請求失敗，請稍後重試'
            }
        },
        en: {
            meta: {
                title: '爱搜 AISearch - AI-powered precise navigation',
                titleAll: 'Quick access - 爱搜 AISearch',
                titleCategories: 'Categories - 爱搜 AISearch',
                titleStats: 'Site stats - 爱搜 AISearch',
                titleSetup: 'Quick setup - 爱搜'
            },
            subtitle: 'AI-powered · the simplest navigation site',
            search: {
                placeholder: 'Search for a site or describe what you need, e.g. remove a background, AI watermark removal...',
                aria: 'Search',
                emptyAlert: 'Please enter a search keyword'
            },
            model: { label: 'AI model:' },
            loading: '爱搜 is searching...',
            results: {
                title: 'Sites for you',
                errorTitle: '😢 Search failed',
                errorNetwork: 'Search failed. Check your connection and try again.',
                errorGeneric: 'Something went wrong during search. Please try again.',
                noneTitle: '😢 No matching sites',
                noneBody: 'Try another keyword.<br><br>💡 Try: "remove background", "remove watermark", "AI art"',
                count: { one: '{n} result', other: '{n} results' },
                localCount: { one: '{n} local result', other: '{n} local results' },
                noneCount: 'No results yet',
                emptyHint: 'No matches yet. Choose “More suggestions (AI)” below for ideas.',
                aiFail: 'Couldn’t load AI suggestions: {message}',
                aiFailFallback: 'Check the local server and the console log'
            },
            loadMore: {
                default: 'More suggestions',
                loading: 'Loading...',
                remaining: 'More suggestions ({n} left)',
                aiSearching: 'AI search in progress...',
                ai: 'More suggestions (AI)'
            },
            hot: { title: 'Popular tools', prev: 'Show previous tools', next: 'Show next tools' },
            lang: { label: 'Language' },
            tag: { ai: 'AI suggested' },
            all: {
                title: '🌟 All sites',
                stats: '{sites} sites · {cats} categories',
                placeholder: 'Search names, tags, or descriptions...',
                empty: 'No matching sites',
                searchHeading: 'Search results ({n})',
                back: '🏠 Back to home'
            },
            cat: {
                title: '📁 Categories',
                subtitle: 'Find a site by category',
                aiSection: '🤖 AI tools',
                crossSection: '🚀 Cross-border commerce',
                designSection: '🎨 Designer toolbox',
                otherSection: '🌐 Everyday tools',
                hot: 'HOT',
                new: 'NEW',
                back: '🏠 Back to home',
                browseAll: '🌟 Browse all sites',
                subtypeTitle: 'Common subtypes',
                subtypeEmpty: 'This category is still being refined',
                fallbackDesc: 'A curated set of useful sites'
            },
            stats: {
                title: '📊 Site stats',
                subtitle: 'Sites collected in this AI directory',
                total: 'Sites',
                totalLabel: 'curated sites',
                categories: 'Categories',
                categoriesLabel: 'main categories',
                hot: 'Featured',
                hotLabel: 'shown on the home page',
                max: 'Largest category',
                loading: 'Loading...',
                maxLabel: '{name}',
                details: '📁 Category details',
                itemCount: '{n}',
                back: '🏠 Back to home'
            },
            setup: {
                title: '🚀 Get started',
                subtitle: 'This version keeps the API in server environment variables. No key is entered in the browser.',
                step1: '📋 Step 1: The server holds the key',
                step1body: 'The DeepSeek API key is no longer shown on this page and is not stored in the browser.',
                step2: '🎉 Step 2: Start using it',
                step2body: 'When you are ready, use the buttons below:',
                goHome: '🏠 Open home',
                test: '🧪 Try a search',
                serverManaged: 'Managed on the server',
                note: '💡 <strong>Note:</strong><br>• The API key now lives only in server environment variables<br>• The browser does not store or display any real key<br>• Try searching: "remove background", "remove watermark", "AI art"'
            },
            errors: {
                missingParams: 'Missing task or query',
                postOnly: 'Only POST is supported',
                emptyAi: 'The AI returned an empty response',
                badJson: 'The AI did not return valid JSON',
                missingKey: 'The server API key is not configured',
                proxyFailed: 'The AI proxy request failed',
                upstream: 'The AI service request failed. Please try again.'
            }
        },
        ja: {
            meta: {
                title: '爱搜 AISearch - AIによる精密ナビ',
                titleAll: 'クイックアクセス - 爱搜 AISearch',
                titleCategories: 'カテゴリ - 爱搜 AISearch',
                titleStats: 'サイト統計 - 爱搜 AISearch',
                titleSetup: 'クイック設定 - 爱搜'
            },
            subtitle: 'AI搭載 · いちばんシンプルなナビ',
            search: {
                placeholder: 'サイトを検索、または欲しいものを入力（例：背景除去、AIで透かし削除）',
                aria: '検索',
                emptyAlert: '検索キーワードを入力してください'
            },
            model: { label: 'AIモデル:' },
            loading: '爱搜が検索しています...',
            results: {
                title: 'おすすめのサイト',
                errorTitle: '😢 検索に失敗しました',
                errorNetwork: '検索に失敗しました。通信状況を確認して、もう一度お試しください。',
                errorGeneric: '検索中に問題が起きました。しばらくしてからもう一度お試しください。',
                noneTitle: '😢 該当するサイトがありません',
                noneBody: '別のキーワードをお試しください<br><br>💡 例：「背景除去」「透かし削除」「AIイラスト」',
                count: '{n} 件',
                localCount: 'ローカル {n} 件',
                noneCount: '結果なし',
                emptyHint: '一致する結果がありません。下の「さらに表示（AI）」から提案を取得できます。',
                aiFail: 'AI提案の読み込みに失敗しました：{message}',
                aiFailFallback: 'ローカルサーバーとコンソールログを確認してください'
            },
            loadMore: {
                default: 'さらに表示',
                loading: '読み込み中...',
                remaining: 'さらに表示（残り {n} 件）',
                aiSearching: 'AI検索中...',
                ai: 'さらに表示（AI）'
            },
            hot: { title: '人気ツール', prev: '前のツール', next: '次のツール' },
            lang: { label: '言語' },
            tag: { ai: 'AI提案' },
            all: {
                title: '🌟 すべてのサイト',
                stats: '収録 {sites} サイト / {cats} カテゴリ',
                placeholder: 'サイト名、タグ、説明を検索...',
                empty: '一致するサイトがありません',
                searchHeading: '検索結果 ({n}件)',
                back: '🏠 ホームへ戻る'
            },
            cat: {
                title: '📁 カテゴリ',
                subtitle: 'カテゴリから必要なサイトを見つける',
                aiSection: '🤖 AIツール',
                crossSection: '🚀 越境EC',
                designSection: '🎨 デザイナーの道具箱',
                otherSection: '🌐 日常のツール',
                hot: '人気',
                new: '新着',
                back: '🏠 ホームへ戻る',
                browseAll: '🌟 すべてのサイト',
                subtypeTitle: 'よくあるサブタイプ',
                subtypeEmpty: 'このカテゴリはまだ細分化中です',
                fallbackDesc: '厳選したサイト'
            },
            stats: {
                title: '📊 サイト統計',
                subtitle: 'このAIナビに収録されたサイト',
                total: 'サイト数',
                totalLabel: '件の厳選サイト',
                categories: 'カテゴリ数',
                categoriesLabel: '件の主なカテゴリ',
                hot: '注目',
                hotLabel: '件をホームに表示',
                max: '最大カテゴリ',
                loading: '読み込み中...',
                maxLabel: '{name}',
                details: '📁 カテゴリ詳細',
                itemCount: '{n} 件',
                back: '🏠 ホームへ戻る'
            },
            setup: {
                title: '🚀 はじめに',
                subtitle: 'この版では API をサーバーの環境変数で管理します。ブラウザにキーを入力する必要はありません。',
                step1: '📋 手順1: キーはサーバー側です',
                step1body: 'DeepSeek API キーはこのページに表示されず、ブラウザにも保存されません。',
                step2: '🎉 手順2: 使い始める',
                step2body: '準備ができたら、下のボタンから始めます：',
                goHome: '🏠 ホームを開く',
                test: '🧪 検索を試す',
                serverManaged: 'サーバーで管理',
                note: '💡 <strong>ヒント：</strong><br>• API キーはサーバーの環境変数にだけ保存されます<br>• ブラウザは本物のキーを保存も表示もしません<br>• 検索例：「背景除去」「透かし削除」「AIイラスト」'
            },
            errors: {
                missingParams: 'task または query がありません',
                postOnly: 'POST のみ対応しています',
                emptyAi: 'AI の応答が空です',
                badJson: 'AI が有効な JSON を返しませんでした',
                missingKey: 'サーバーに API キーが設定されていません',
                proxyFailed: 'AI プロキシのリクエストに失敗しました',
                upstream: 'AI サービスへのリクエストに失敗しました。しばらくしてからもう一度お試しください。'
            }
        },
        ko: {
            meta: {
                title: '爱搜 AISearch - AI 기반 정밀 내비게이션',
                titleAll: '빠른 접근 - 爱搜 AISearch',
                titleCategories: '분류 - 爱搜 AISearch',
                titleStats: '사이트 통계 - 爱搜 AISearch',
                titleSetup: '빠른 설정 - 爱搜'
            },
            subtitle: 'AI 기반 · 가장 단순한 내비게이션',
            search: {
                placeholder: '사이트를 검색하거나 필요한 것을 적어 보세요. 예: 배경 제거, AI 워터마크 제거',
                aria: '검색',
                emptyAlert: '검색어를 입력하세요'
            },
            model: { label: 'AI 모델:' },
            loading: '爱搜가 검색하고 있습니다...',
            results: {
                title: '찾은 사이트',
                errorTitle: '😢 검색 오류',
                errorNetwork: '검색에 실패했습니다. 네트워크를 확인한 뒤 다시 시도하세요.',
                errorGeneric: '검색 중 오류가 발생했습니다. 잠시 후 다시 시도하세요.',
                noneTitle: '😢 관련 사이트가 없습니다',
                noneBody: '다른 검색어를 시도해 보세요<br><br>💡 예: "배경 제거", "워터마크 제거", "AI 그림"',
                count: '{n}개 결과',
                localCount: '로컬 결과 {n}개',
                noneCount: '결과 없음',
                emptyHint: '일치하는 결과가 없습니다. 아래 “더 보기 (AI)”로 사이트 제안을 받을 수 있습니다.',
                aiFail: 'AI 추천을 불러오지 못했습니다: {message}',
                aiFailFallback: '로컬 서버와 콘솔 로그를 확인하세요'
            },
            loadMore: {
                default: '더 보기',
                loading: '불러오는 중...',
                remaining: '더 보기 (남은 {n}개)',
                aiSearching: 'AI 검색 중...',
                ai: '더 보기 (AI)'
            },
            hot: { title: '인기 도구', prev: '이전 도구', next: '다음 도구' },
            lang: { label: '언어' },
            tag: { ai: 'AI 추천' },
            all: {
                title: '🌟 전체 사이트',
                stats: '사이트 {sites}개 · 분류 {cats}개',
                placeholder: '이름, 태그 또는 설명을 검색...',
                empty: '일치하는 사이트가 없습니다',
                searchHeading: '검색 결과 ({n}개)',
                back: '🏠 홈으로'
            },
            cat: {
                title: '📁 분류',
                subtitle: '분류별로 필요한 사이트를 찾으세요',
                aiSection: '🤖 AI 도구',
                crossSection: '🚀 크로스보더 커머스',
                designSection: '🎨 디자이너 도구',
                otherSection: '🌐 일상 도구',
                hot: '인기',
                new: '신규',
                back: '🏠 홈으로',
                browseAll: '🌟 전체 사이트 보기',
                subtypeTitle: '자주 쓰는 하위 유형',
                subtypeEmpty: '이 분류는 아직 세분화 중입니다',
                fallbackDesc: '엄선한 사이트'
            },
            stats: {
                title: '📊 사이트 통계',
                subtitle: '이 AI 내비게이션에 모은 사이트',
                total: '전체 사이트',
                totalLabel: '개의 엄선 사이트',
                categories: '분류 수',
                categoriesLabel: '개의 주요 분류',
                hot: '추천',
                hotLabel: '개가 홈에 표시',
                max: '가장 큰 분류',
                loading: '불러오는 중...',
                maxLabel: '{name}',
                details: '📁 분류 상세',
                itemCount: '{n}개',
                back: '🏠 홈으로'
            },
            setup: {
                title: '🚀 시작하기',
                subtitle: '이 버전은 API를 서버 환경 변수로 관리합니다. 브라우저에 키를 입력하지 않습니다.',
                step1: '📋 1단계: 키는 서버가 보관합니다',
                step1body: 'DeepSeek API 키는 이 페이지에 표시되지 않으며 브라우저에도 저장되지 않습니다.',
                step2: '🎉 2단계: 사용 시작',
                step2body: '준비가 되면 아래 버튼을 누르세요:',
                goHome: '🏠 홈으로',
                test: '🧪 검색 시험',
                serverManaged: '서버에서 관리',
                note: '💡 <strong>안내:</strong><br>• API 키는 서버 환경 변수에만 저장됩니다<br>• 브라우저는 실제 키를 저장하거나 보여 주지 않습니다<br>• 검색 예: "배경 제거", "워터마크 제거", "AI 그림"'
            },
            errors: {
                missingParams: 'task 또는 query가 없습니다',
                postOnly: 'POST만 지원합니다',
                emptyAi: 'AI 응답이 비어 있습니다',
                badJson: 'AI가 올바른 JSON을 반환하지 않았습니다',
                missingKey: '서버에 API 키가 설정되어 있지 않습니다',
                proxyFailed: 'AI 프록시 요청에 실패했습니다',
                upstream: 'AI 서비스 요청에 실패했습니다. 잠시 후 다시 시도하세요.'
            }
        },
        fr: {
            meta: {
                title: '爱搜 AISearch - navigation précise pilotée par l’IA',
                titleAll: 'Accès rapide - 爱搜 AISearch',
                titleCategories: 'Catégories - 爱搜 AISearch',
                titleStats: 'Statistiques - 爱搜 AISearch',
                titleSetup: 'Configuration rapide - 爱搜'
            },
            subtitle: 'Propulsé par l’IA · le site de navigation le plus simple',
            search: {
                placeholder: 'Recherchez un site ou décrivez votre besoin, p. ex. détourage, suppression de filigrane par IA...',
                aria: 'Rechercher',
                emptyAlert: 'Saisissez un mot-clé'
            },
            model: { label: 'Modèle d’IA :' },
            loading: '爱搜 recherche...',
            results: {
                title: 'Sites pour vous',
                errorTitle: '😢 Échec de la recherche',
                errorNetwork: 'La recherche a échoué. Vérifiez votre connexion et réessayez.',
                errorGeneric: 'Une erreur s’est produite pendant la recherche. Réessayez plus tard.',
                noneTitle: '😢 Aucun site correspondant',
                noneBody: 'Essayez un autre mot-clé.<br><br>💡 Par exemple : « détourage », « supprimer un filigrane », « art IA »',
                count: { one: '{n} résultat', other: '{n} résultats' },
                localCount: { one: '{n} résultat local', other: '{n} résultats locaux' },
                noneCount: 'Aucun résultat',
                emptyHint: 'Aucun résultat. Utilisez « Plus de suggestions (IA) » ci-dessous pour obtenir des idées.',
                aiFail: 'Impossible de charger les suggestions IA : {message}',
                aiFailFallback: 'Vérifiez le serveur local et la console'
            },
            loadMore: {
                default: 'Plus de suggestions',
                loading: 'Chargement...',
                remaining: { one: 'Plus de suggestions ({n} restante)', other: 'Plus de suggestions ({n} restantes)' },
                aiSearching: 'Recherche IA...',
                ai: 'Plus de suggestions (IA)'
            },
            hot: { title: 'Outils populaires', prev: 'Outils précédents', next: 'Outils suivants' },
            lang: { label: 'Langue' },
            tag: { ai: 'Suggestion IA' },
            all: {
                title: '🌟 Tous les sites',
                stats: '{sites} sites · {cats} catégories',
                placeholder: 'Rechercher un nom, un tag ou une description...',
                empty: 'Aucun site correspondant',
                searchHeading: 'Résultats ({n})',
                back: '🏠 Retour à l’accueil'
            },
            cat: {
                title: '📁 Catégories',
                subtitle: 'Trouvez un site par catégorie',
                aiSection: '🤖 Outils IA',
                crossSection: '🚀 Commerce transfrontalier',
                designSection: '🎨 Boîte à outils design',
                otherSection: '🌐 Outils du quotidien',
                hot: 'TENDANCE',
                new: 'NOUVEAU',
                back: '🏠 Retour à l’accueil',
                browseAll: '🌟 Tous les sites',
                subtypeTitle: 'Sous-types fréquents',
                subtypeEmpty: 'Cette catégorie est encore en cours de découpage',
                fallbackDesc: 'Une sélection de sites utiles'
            },
            stats: {
                title: '📊 Statistiques',
                subtitle: 'Sites rassemblés dans cet annuaire IA',
                total: 'Sites',
                totalLabel: 'sites sélectionnés',
                categories: 'Catégories',
                categoriesLabel: 'catégories principales',
                hot: 'À la une',
                hotLabel: 'affichés sur l’accueil',
                max: 'Plus grande catégorie',
                loading: 'Chargement...',
                maxLabel: '{name}',
                details: '📁 Détail des catégories',
                itemCount: '{n}',
                back: '🏠 Retour à l’accueil'
            },
            setup: {
                title: '🚀 Commencer',
                subtitle: 'Cette version garde l’API dans les variables d’environnement du serveur. Aucune clé n’est saisie dans le navigateur.',
                step1: '📋 Étape 1 : la clé reste sur le serveur',
                step1body: 'La clé API DeepSeek n’apparaît plus sur cette page et n’est pas enregistrée dans le navigateur.',
                step2: '🎉 Étape 2 : commencer',
                step2body: 'Quand vous êtes prêt, utilisez les boutons ci-dessous :',
                goHome: '🏠 Ouvrir l’accueil',
                test: '🧪 Essayer une recherche',
                serverManaged: 'Géré par le serveur',
                note: '💡 <strong>Note :</strong><br>• La clé API reste uniquement dans les variables d’environnement du serveur<br>• Le navigateur ne stocke ni n’affiche de vraie clé<br>• Essayez : « détourage », « supprimer un filigrane », « art IA »'
            },
            errors: {
                missingParams: 'Paramètre task ou query manquant',
                postOnly: 'Seules les requêtes POST sont acceptées',
                emptyAi: 'L’IA a renvoyé une réponse vide',
                badJson: 'L’IA n’a pas renvoyé de JSON valide',
                missingKey: 'La clé API du serveur n’est pas configurée',
                proxyFailed: 'La requête vers le proxy IA a échoué',
                upstream: 'La requête vers le service IA a échoué. Réessayez plus tard.'
            }
        },
        de: {
            meta: {
                title: '爱搜 AISearch - KI-gestützte präzise Navigation',
                titleAll: 'Schnellzugriff - 爱搜 AISearch',
                titleCategories: 'Kategorien - 爱搜 AISearch',
                titleStats: 'Statistik - 爱搜 AISearch',
                titleSetup: 'Schnelleinrichtung - 爱搜'
            },
            subtitle: 'KI-gestützt · die schlichteste Navigationsseite',
            search: {
                placeholder: 'Website suchen oder Bedarf beschreiben, z. B. freistellen, KI-Wasserzeichen entfernen...',
                aria: 'Suchen',
                emptyAlert: 'Bitte einen Suchbegriff eingeben'
            },
            model: { label: 'KI-Modell:' },
            loading: '爱搜 sucht...',
            results: {
                title: 'Passende Websites',
                errorTitle: '😢 Suche fehlgeschlagen',
                errorNetwork: 'Die Suche ist fehlgeschlagen. Prüfen Sie die Verbindung und versuchen Sie es erneut.',
                errorGeneric: 'Bei der Suche ist ein Fehler aufgetreten. Bitte später erneut versuchen.',
                noneTitle: '😢 Keine passenden Websites',
                noneBody: 'Versuchen Sie einen anderen Begriff.<br><br>💡 Zum Beispiel: „freistellen“, „Wasserzeichen entfernen“, „KI-Kunst“',
                count: { one: '{n} Ergebnis', other: '{n} Ergebnisse' },
                localCount: { one: '{n} lokales Ergebnis', other: '{n} lokale Ergebnisse' },
                noneCount: 'Keine Ergebnisse',
                emptyHint: 'Keine Treffer. Mit „Weitere Vorschläge (KI)“ unten erhalten Sie Website-Ideen.',
                aiFail: 'KI-Vorschläge konnten nicht geladen werden: {message}',
                aiFailFallback: 'Prüfen Sie den lokalen Server und die Konsole'
            },
            loadMore: {
                default: 'Weitere Vorschläge',
                loading: 'Wird geladen...',
                remaining: 'Weitere Vorschläge ({n} übrig)',
                aiSearching: 'KI-Suche läuft...',
                ai: 'Weitere Vorschläge (KI)'
            },
            hot: { title: 'Beliebte Tools', prev: 'Vorherige Tools', next: 'Nächste Tools' },
            lang: { label: 'Sprache' },
            tag: { ai: 'KI-Vorschlag' },
            all: {
                title: '🌟 Alle Websites',
                stats: '{sites} Websites · {cats} Kategorien',
                placeholder: 'Namen, Tags oder Beschreibungen suchen...',
                empty: 'Keine passenden Websites',
                searchHeading: 'Suchergebnisse ({n})',
                back: '🏠 Zur Startseite'
            },
            cat: {
                title: '📁 Kategorien',
                subtitle: 'Websites nach Kategorie finden',
                aiSection: '🤖 KI-Werkzeuge',
                crossSection: '🚀 Grenzübergreifender Handel',
                designSection: '🎨 Design-Werkzeugkasten',
                otherSection: '🌐 Alltagshelfer',
                hot: 'BELIEBT',
                new: 'NEU',
                back: '🏠 Zur Startseite',
                browseAll: '🌟 Alle Websites',
                subtypeTitle: 'Häufige Untertypen',
                subtypeEmpty: 'Diese Kategorie wird noch feiner unterteilt',
                fallbackDesc: 'Eine Auswahl nützlicher Websites'
            },
            stats: {
                title: '📊 Statistik',
                subtitle: 'Websites in diesem KI-Verzeichnis',
                total: 'Websites',
                totalLabel: 'ausgewählte Websites',
                categories: 'Kategorien',
                categoriesLabel: 'Hauptkategorien',
                hot: 'Empfohlen',
                hotLabel: 'auf der Startseite',
                max: 'Größte Kategorie',
                loading: 'Wird geladen...',
                maxLabel: '{name}',
                details: '📁 Kategoriedetails',
                itemCount: '{n}',
                back: '🏠 Zur Startseite'
            },
            setup: {
                title: '🚀 Loslegen',
                subtitle: 'Diese Version verwaltet die API über Server-Umgebungsvariablen. Im Browser wird kein Schlüssel eingegeben.',
                step1: '📋 Schritt 1: Der Schlüssel liegt auf dem Server',
                step1body: 'Der DeepSeek-API-Schlüssel wird auf dieser Seite nicht mehr angezeigt und nicht im Browser gespeichert.',
                step2: '🎉 Schritt 2: Benutzen',
                step2body: 'Wenn Sie bereit sind, nutzen Sie die Schaltflächen unten:',
                goHome: '🏠 Startseite öffnen',
                test: '🧪 Suche testen',
                serverManaged: 'Auf dem Server verwaltet',
                note: '💡 <strong>Hinweis:</strong><br>• Der API-Schlüssel liegt nur noch in Server-Umgebungsvariablen<br>• Der Browser speichert und zeigt keinen echten Schlüssel<br>• Probieren Sie: „freistellen“, „Wasserzeichen entfernen“, „KI-Kunst“'
            },
            errors: {
                missingParams: 'task oder query fehlt',
                postOnly: 'Nur POST wird unterstützt',
                emptyAi: 'Die KI hat eine leere Antwort geliefert',
                badJson: 'Die KI hat kein gültiges JSON geliefert',
                missingKey: 'Der API-Schlüssel des Servers ist nicht konfiguriert',
                proxyFailed: 'Die KI-Proxy-Anfrage ist fehlgeschlagen',
                upstream: 'Die Anfrage an den KI-Dienst ist fehlgeschlagen. Bitte später erneut versuchen.'
            }
        },
        it: {
            meta: {
                title: '爱搜 AISearch - navigazione precisa basata sull’IA',
                titleAll: 'Accesso rapido - 爱搜 AISearch',
                titleCategories: 'Categorie - 爱搜 AISearch',
                titleStats: 'Statistiche - 爱搜 AISearch',
                titleSetup: 'Configurazione rapida - 爱搜'
            },
            subtitle: 'Basato sull’IA · il sito di navigazione più essenziale',
            search: {
                placeholder: 'Cerca un sito o descrivi ciò che ti serve, ad es. scontorno, rimozione filigrana con IA...',
                aria: 'Cerca',
                emptyAlert: 'Inserisci una parola chiave'
            },
            model: { label: 'Modello IA:' },
            loading: '爱搜 sta cercando...',
            results: {
                title: 'Siti per te',
                errorTitle: '😢 Ricerca non riuscita',
                errorNetwork: 'Ricerca non riuscita. Controlla la connessione e riprova.',
                errorGeneric: 'Si è verificato un errore durante la ricerca. Riprova più tardi.',
                noneTitle: '😢 Nessun sito corrispondente',
                noneBody: 'Prova un’altra parola chiave.<br><br>💡 Ad esempio: "scontorno", "rimuovere filigrana", "arte IA"',
                count: { one: '{n} risultato', other: '{n} risultati' },
                localCount: { one: '{n} risultato locale', other: '{n} risultati locali' },
                noneCount: 'Nessun risultato',
                emptyHint: 'Nessun risultato. Usa «Altri suggerimenti (IA)» qui sotto per avere delle idee.',
                aiFail: 'Impossibile caricare i suggerimenti IA: {message}',
                aiFailFallback: 'Controlla il server locale e la console'
            },
            loadMore: {
                default: 'Altri suggerimenti',
                loading: 'Caricamento...',
                remaining: { one: 'Altri suggerimenti ({n} rimasto)', other: 'Altri suggerimenti ({n} rimasti)' },
                aiSearching: 'Ricerca IA in corso...',
                ai: 'Altri suggerimenti (IA)'
            },
            hot: { title: 'Strumenti popolari', prev: 'Strumenti precedenti', next: 'Strumenti successivi' },
            lang: { label: 'Lingua' },
            tag: { ai: 'Suggerimento IA' },
            all: {
                title: '🌟 Tutti i siti',
                stats: '{sites} siti · {cats} categorie',
                placeholder: 'Cerca nome, tag o descrizione...',
                empty: 'Nessun sito corrispondente',
                searchHeading: 'Risultati ({n})',
                back: '🏠 Torna alla home'
            },
            cat: {
                title: '📁 Categorie',
                subtitle: 'Trova un sito per categoria',
                aiSection: '🤖 Strumenti IA',
                crossSection: '🚀 Commercio transfrontaliero',
                designSection: '🎨 Cassetta degli attrezzi',
                otherSection: '🌐 Strumenti di uso quotidiano',
                hot: 'HOT',
                new: 'NUOVO',
                back: '🏠 Torna alla home',
                browseAll: '🌟 Tutti i siti',
                subtypeTitle: 'Sottotipi frequenti',
                subtypeEmpty: 'Questa categoria è ancora in fase di suddivisione',
                fallbackDesc: 'Una selezione di siti utili'
            },
            stats: {
                title: '📊 Statistiche',
                subtitle: 'Siti raccolti in questo annuario IA',
                total: 'Siti',
                totalLabel: 'siti selezionati',
                categories: 'Categorie',
                categoriesLabel: 'categorie principali',
                hot: 'In evidenza',
                hotLabel: 'mostrati in home',
                max: 'Categoria più grande',
                loading: 'Caricamento...',
                maxLabel: '{name}',
                details: '📁 Dettaglio categorie',
                itemCount: '{n}',
                back: '🏠 Torna alla home'
            },
            setup: {
                title: '🚀 Inizia',
                subtitle: 'Questa versione gestisce l’API con le variabili d’ambiente del server. Nessuna chiave va inserita nel browser.',
                step1: '📋 Passo 1: la chiave resta sul server',
                step1body: 'La chiave API DeepSeek non compare più in questa pagina e non viene salvata nel browser.',
                step2: '🎉 Passo 2: inizia a usarla',
                step2body: 'Quando sei pronto, usa i pulsanti qui sotto:',
                goHome: '🏠 Apri la home',
                test: '🧪 Prova una ricerca',
                serverManaged: 'Gestito dal server',
                note: '💡 <strong>Nota:</strong><br>• La chiave API resta solo nelle variabili d’ambiente del server<br>• Il browser non salva e non mostra alcuna chiave reale<br>• Prova: "scontorno", "rimuovere filigrana", "arte IA"'
            },
            errors: {
                missingParams: 'Manca task o query',
                postOnly: 'È supportato solo POST',
                emptyAi: 'L’IA ha restituito una risposta vuota',
                badJson: 'L’IA non ha restituito JSON valido',
                missingKey: 'La chiave API del server non è configurata',
                proxyFailed: 'Richiesta al proxy IA non riuscita',
                upstream: 'Richiesta al servizio IA non riuscita. Riprova più tardi.'
            }
        },
        ru: {
            meta: {
                title: '爱搜 AISearch — точная навигация на базе ИИ',
                titleAll: 'Быстрый доступ — 爱搜 AISearch',
                titleCategories: 'Категории — 爱搜 AISearch',
                titleStats: 'Статистика — 爱搜 AISearch',
                titleSetup: 'Быстрая настройка — 爱搜'
            },
            subtitle: 'На базе ИИ · самый лаконичный навигационный сайт',
            search: {
                placeholder: 'Найдите сайт или опишите задачу, например: вырезать фон, удалить водяной знак с помощью ИИ...',
                aria: 'Поиск',
                emptyAlert: 'Введите поисковый запрос'
            },
            model: { label: 'Модель ИИ:' },
            loading: '爱搜 выполняет поиск...',
            results: {
                title: 'Сайты для вас',
                errorTitle: '😢 Ошибка поиска',
                errorNetwork: 'Поиск не удался. Проверьте соединение и повторите попытку.',
                errorGeneric: 'Во время поиска произошла ошибка. Повторите попытку позже.',
                noneTitle: '😢 Подходящих сайтов нет',
                noneBody: 'Попробуйте другой запрос.<br><br>💡 Например: «вырезать фон», «удалить водяной знак», «ИИ-рисунок»',
                count: { one: '{n} результат', few: '{n} результата', many: '{n} результатов' },
                localCount: { one: '{n} локальный результат', few: '{n} локальных результата', many: '{n} локальных результатов' },
                noneCount: 'Нет результатов',
                emptyHint: 'Совпадений нет. Нажмите «Ещё рекомендации (ИИ)» ниже, чтобы получить идеи сайтов.',
                aiFail: 'Не удалось загрузить рекомендации ИИ: {message}',
                aiFailFallback: 'Проверьте локальный сервер и консоль'
            },
            loadMore: {
                default: 'Ещё рекомендации',
                loading: 'Загрузка...',
                remaining: 'Ещё рекомендации (осталось {n})',
                aiSearching: 'Идёт поиск ИИ...',
                ai: 'Ещё рекомендации (ИИ)'
            },
            hot: { title: 'Популярные инструменты', prev: 'Предыдущие', next: 'Следующие' },
            lang: { label: 'Язык' },
            tag: { ai: 'Рекомендация ИИ' },
            all: {
                title: '🌟 Все сайты',
                stats: 'Сайтов: {sites} · категорий: {cats}',
                placeholder: 'Поиск по названию, тегу или описанию...',
                empty: 'Подходящих сайтов нет',
                searchHeading: 'Результаты ({n})',
                back: '🏠 На главную'
            },
            cat: {
                title: '📁 Категории',
                subtitle: 'Найдите сайт по категории',
                aiSection: '🤖 Инструменты ИИ',
                crossSection: '🚀 Трансграничная торговля',
                designSection: '🎨 Набор дизайнера',
                otherSection: '🌐 Повседневные инструменты',
                hot: 'ХИТ',
                new: 'НОВОЕ',
                back: '🏠 На главную',
                browseAll: '🌟 Все сайты',
                subtypeTitle: 'Частые подтипы',
                subtypeEmpty: 'Эту категорию ещё дробят на подтипы',
                fallbackDesc: 'Подборка полезных сайтов'
            },
            stats: {
                title: '📊 Статистика',
                subtitle: 'Сайты, собранные в этом ИИ-каталоге',
                total: 'Сайты',
                totalLabel: 'отобранных сайтов',
                categories: 'Категории',
                categoriesLabel: 'основных категорий',
                hot: 'Избранное',
                hotLabel: 'на главной',
                max: 'Крупнейшая категория',
                loading: 'Загрузка...',
                maxLabel: '{name}',
                details: '📁 Подробности категорий',
                itemCount: '{n}',
                back: '🏠 На главную'
            },
            setup: {
                title: '🚀 Начало работы',
                subtitle: 'В этой версии API хранится в переменных окружения сервера. Ключ в браузере не вводится.',
                step1: '📋 Шаг 1: ключ на сервере',
                step1body: 'Ключ API DeepSeek больше не показывается на странице и не сохраняется в браузере.',
                step2: '🎉 Шаг 2: начать',
                step2body: 'Когда будете готовы, нажмите кнопки ниже:',
                goHome: '🏠 Открыть главную',
                test: '🧪 Пробный поиск',
                serverManaged: 'Управляется сервером',
                note: '💡 <strong>Подсказка:</strong><br>• Ключ API хранится только в переменных окружения сервера<br>• Браузер не сохраняет и не показывает настоящий ключ<br>• Попробуйте: «вырезать фон», «удалить водяной знак», «ИИ-рисунок»'
            },
            errors: {
                missingParams: 'Не хватает task или query',
                postOnly: 'Поддерживается только POST',
                emptyAi: 'ИИ вернул пустой ответ',
                badJson: 'ИИ не вернул корректный JSON',
                missingKey: 'Ключ API на сервере не настроен',
                proxyFailed: 'Запрос к прокси ИИ не удался',
                upstream: 'Запрос к сервису ИИ не удался. Повторите попытку позже.'
            }
        }
    };

    const EXACT_ERRORS = {
        '缺少 task 或 query 参数': 'errors.missingParams',
        '只支持 POST 请求': 'errors.postOnly',
        'AI 返回内容为空': 'errors.emptyAi',
        'AI 未返回有效 JSON': 'errors.badJson',
        'AI 代理请求失败': 'errors.proxyFailed',
        'DEEPSEEK_API_KEY 未配置，请在 Vercel 控制台添加环境变量': 'errors.missingKey',
        'DASHSCOPE_API_KEY 未配置，请在 Vercel 控制台添加环境变量': 'errors.missingKey',
        'DASHSCOPE_API_KEY 未配置，请检查 .env 文件': 'errors.missingKey'
    };

    let currentLang = 'zh-CN';

    function htmlLang(lang) {
        return lang || 'en';
    }

    function isPlural(value) {
        return Boolean(value) && typeof value === 'object' && ('one' in value || 'other' in value || 'few' in value || 'many' in value);
    }

    function pluralForm(lang, n) {
        const value = Math.abs(Number(n) || 0);
        if (lang === 'ru') {
            const mod10 = value % 10;
            const mod100 = value % 100;
            if (mod10 === 1 && mod100 !== 11) return 'one';
            if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'few';
            return 'many';
        }
        return value === 1 ? 'one' : 'other';
    }

    function lookup(lang, key) {
        const parts = String(key || '').split('.');
        let node = MESSAGES[lang];
        for (let i = 0; i < parts.length; i += 1) {
            if (!node || typeof node !== 'object' || !(parts[i] in node)) {
                return undefined;
            }
            node = node[parts[i]];
        }
        return node;
    }

    function format(template, vars) {
        return String(template).replace(/\{(\w+)\}/g, function (_, name) {
            if (!vars || vars[name] == null) return '';
            return String(vars[name]);
        });
    }

    function t(key, vars) {
        let value = lookup(currentLang, key);
        if (value == null) value = lookup('en', key);
        if (value == null) return key;
        if (isPlural(value)) {
            const form = pluralForm(currentLang, vars && vars.n);
            value = value[form] || value.other || value.many || value.one || key;
        }
        return format(value, vars);
    }

    function matchLocale(raw) {
        if (!raw) return null;
        const tag = String(raw).trim().toLowerCase().replace(/_/g, '-');
        if (!tag) return null;
        if (tag.startsWith('zh-tw') || tag.startsWith('zh-hk') || tag.startsWith('zh-mo') || tag.startsWith('zh-hant')) {
            return 'zh-TW';
        }
        if (tag === 'zh' || tag.startsWith('zh-cn') || tag.startsWith('zh-sg') || tag.startsWith('zh-hans') || tag.startsWith('zh-my')) {
            return 'zh-CN';
        }
        const primary = tag.split('-')[0];
        const map = { en: 'en', ja: 'ja', ko: 'ko', fr: 'fr', de: 'de', it: 'it', ru: 'ru' };
        return map[primary] || null;
    }

    function readManual() {
        try {
            const value = localStorage.getItem(STORAGE_KEY);
            return value && MESSAGES[value] ? value : null;
        } catch (error) {
            return null;
        }
    }

    function detectLocale() {
        const manual = readManual();
        if (manual) return manual;
        const list = navigator.languages && navigator.languages.length
            ? navigator.languages
            : [navigator.language || navigator.userLanguage || 'en'];
        for (let i = 0; i < list.length; i += 1) {
            const matched = matchLocale(list[i]);
            if (matched) return matched;
        }
        return 'en';
    }

    function translateError(message) {
        const text = String(message || '').trim();
        if (!text) return '';
        if (EXACT_ERRORS[text]) return t(EXACT_ERRORS[text]);
        if (text.indexOf('未配置') !== -1) return t('errors.missingKey');
        if (text.indexOf('请求失败') !== -1 || text.indexOf('状态错误') !== -1) return t('errors.upstream');
        return text;
    }

    function catalogName(name) {
        const pack = MESSAGES[currentLang] && MESSAGES[currentLang].catNames;
        if (pack && pack[name]) return pack[name];
        return name || '';
    }

    function catalogDesc(name) {
        const pack = MESSAGES[currentLang] && MESSAGES[currentLang].catDescs;
        if (pack && pack[name]) return pack[name];
        const zh = MESSAGES['zh-CN'] && MESSAGES['zh-CN'].catDescs;
        if (currentLang === 'zh-CN' && zh && zh[name]) return zh[name];
        return '';
    }

    function applyTranslations(root) {
        if (!root || !root.querySelectorAll) return;
        root.querySelectorAll('[data-i18n]').forEach(function (el) {
            const value = t(el.getAttribute('data-i18n'));
            if (el.tagName === 'TITLE') document.title = value;
            el.textContent = value;
        });
        root.querySelectorAll('[data-i18n-html]').forEach(function (el) {
            el.innerHTML = t(el.getAttribute('data-i18n-html'));
        });
        root.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
            el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
        });
        root.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
            el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
        });
        const select = document.getElementById('aisouLangSelect');
        if (select) {
            select.value = currentLang;
            select.setAttribute('aria-label', t('lang.label'));
        }
        const label = document.querySelector('.aisou-lang-label');
        if (label) label.textContent = t('lang.label');
        document.documentElement.lang = htmlLang(currentLang);
        document.documentElement.setAttribute('data-i18n-ready', currentLang);
    }

    function setLang(lang, options) {
        if (!MESSAGES[lang]) return;
        currentLang = lang;
        if (options && options.persist) {
            try {
                localStorage.setItem(STORAGE_KEY, lang);
            } catch (error) {
                // Private mode can block storage; the choice still applies for this page view.
            }
        }
        applyTranslations(document);
        document.dispatchEvent(new CustomEvent('aisou:lang', { detail: { lang: currentLang } }));
    }

    function mountSwitcher() {
        if (!document.body || document.getElementById('aisouLangSelect')) return;
        const style = document.createElement('style');
        style.textContent = [
            '.aisou-lang{position:fixed;top:14px;right:14px;z-index:30;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif}',
            '.aisou-lang select{appearance:none;-webkit-appearance:none;background-color:rgba(255,255,255,.94);background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'10\' height=\'6\' viewBox=\'0 0 10 6\'%3E%3Cpath fill=\'%23666\' d=\'M1 1l4 4 4-4\'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 10px center;background-size:10px 6px;color:#3a3a3c;border:1px solid rgba(0,0,0,.1);border-radius:999px;padding:6px 28px 6px 12px;font-size:13px;line-height:1.3;box-shadow:0 1px 3px rgba(0,0,0,.06);cursor:pointer;max-width:46vw}',
            '.aisou-lang select:hover{border-color:rgba(0,122,255,.45)}',
            '.aisou-lang select:focus{outline:2px solid rgba(0,122,255,.35);outline-offset:2px}',
            '.aisou-lang-label{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}',
            '@media (max-width:480px){.aisou-lang{top:8px;right:8px}.aisou-lang select{font-size:12px;padding:5px 26px 5px 10px}}'
        ].join('');
        (document.head || document.body).appendChild(style);

        const wrap = document.createElement('div');
        wrap.className = 'aisou-lang';
        wrap.setAttribute('translate', 'no');
        const label = document.createElement('label');
        label.className = 'aisou-lang-label';
        label.setAttribute('for', 'aisouLangSelect');
        const select = document.createElement('select');
        select.id = 'aisouLangSelect';
        select.innerHTML = LANG_OPTIONS.map(function (item) {
            return '<option value="' + item[0] + '">' + item[1] + '</option>';
        }).join('');
        select.addEventListener('change', function () {
            setLang(select.value, { persist: true });
        });
        wrap.appendChild(label);
        wrap.appendChild(select);
        document.body.appendChild(wrap);
    }

    function init() {
        currentLang = detectLocale();
        mountSwitcher();
        applyTranslations(document);
    }

    window.t = t;
    window.AisouI18n = {
        t: t,
        getLang: function () { return currentLang; },
        setLang: setLang,
        matchLocale: matchLocale,
        detectLocale: detectLocale,
        translateError: translateError,
        catalogName: catalogName,
        catalogDesc: catalogDesc,
        messages: MESSAGES,
        supported: LANG_OPTIONS.map(function (item) { return item[0]; }),
        storageKey: STORAGE_KEY
    };

    if (document.body) {
        init();
    } else {
        document.addEventListener('DOMContentLoaded', init);
    }
})();
