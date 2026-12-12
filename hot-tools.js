// 首页固定展示的 16 个 AI 工具。名称取自 websites.js，这里只写各语言的卡片说明。
// 更换名单见 docs/hot-tools.md。
(function (root, factory) {
    const api = factory();
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = api;
    }
    root.HOT_TOOL_POOL = api.HOT_TOOL_POOL;
    root.getFeaturedHotTools = api.getFeaturedHotTools;
    root.hotToolName = api.hotToolName;
    root.hotToolBlurb = api.hotToolBlurb;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
    const LANGS = ['zh-CN', 'zh-TW', 'en', 'ja', 'ko', 'fr', 'de', 'it', 'ru'];

    function tool(url, zhCN, zhTW, en, ja, ko, fr, de, it, ru) {
        return {
            url: url,
            descriptions: {
                'zh-CN': zhCN,
                'zh-TW': zhTW,
                en: en,
                ja: ja,
                ko: ko,
                fr: fr,
                de: de,
                it: it,
                ru: ru
            }
        };
    }

    // 顺序即首页顺序：先填满一屏两行，再向右接下一屏。
    const HOT_TOOL_POOL = [
        tool('https://chat.openai.com',
            '用来回答问题、写作和编程的对话助手',
            '用來回答問題、寫作和程式設計的對話助手',
            'Chat assistant for answers, writing, and coding',
            '質問、文章作成、プログラミング向けの対話アシスタント',
            '답변, 글쓰기, 코딩을 돕는 대화 도우미',
            'Assistant de dialogue pour réponses, rédaction et code',
            'Dialog-Assistent für Antworten, Texte und Code',
            'Assistente di chat per risposte, testi e codice',
            'Диалоговый помощник для ответов, текстов и кода'),
        tool('https://gemini.google.com',
            'Google 的多模态对话助手',
            'Google 的多模態對話助手',
            'Google’s assistant for chat and mixed media',
            '会話とマルチモーダルに対応する Google の助手',
            '대화와 멀티모달을 다루는 Google 도우미',
            'Assistant Google pour le dialogue et les médias mixtes',
            'Googles Assistent für Chat und gemischte Medien',
            'Assistente Google per chat e contenuti misti',
            'Помощник Google для диалога и разных типов данных'),
        tool('https://claude.ai',
            '适合长文阅读和仔细分析的对话助手',
            '適合長文閱讀和仔細分析的對話助手',
            'Assistant for long documents and careful analysis',
            '長文の読解と丁寧な分析に向くアシスタント',
            '긴 글 읽기와 꼼꼼한 분석에 맞는 도우미',
            'Assistant pour les longs documents et l’analyse précise',
            'Assistent für lange Texte und genaue Analyse',
            'Assistente per documenti lunghi e analisi accurate',
            'Помощник для длинных текстов и внимательного разбора'),
        tool('https://chat.deepseek.com',
            '可以问答、写作和写代码的开源对话模型',
            '可以問答、寫作和寫程式的開源對話模型',
            'Open-source chat model for questions, writing, and code',
            '質問、文章、コードに使えるオープンな対話モデル',
            '질문, 글쓰기, 코딩에 쓰는 오픈소스 대화 모델',
            'Modèle de dialogue open source pour questions, rédaction et code',
            'Offenes Dialogmodell für Fragen, Texte und Code',
            'Modello di chat open source per domande, testi e codice',
            'Открытая диалоговая модель для вопросов, текстов и кода'),
        tool('https://www.doubao.com/chat/',
            '字节跳动的免费对话助手，适合日常问答',
            '字節跳動的免費對話助手，適合日常問答',
            'ByteDance’s free assistant for everyday questions',
            '日常の質問に使える ByteDance の無料アシスタント',
            '일상 질문에 쓰는 ByteDance의 무료 도우미',
            'Assistant gratuit de ByteDance pour les questions du quotidien',
            'Kostenloser ByteDance-Assistent für Alltagsfragen',
            'Assistente gratuito di ByteDance per le domande di ogni giorno',
            'Бесплатный помощник ByteDance для повседневных вопросов'),
        tool('https://x.ai',
            'xAI 推出的对话助手',
            'xAI 推出的對話助手',
            'Conversational assistant from xAI',
            'xAI の対話アシスタント',
            'xAI의 대화 도우미',
            'Assistant de dialogue proposé par xAI',
            'Dialog-Assistent von xAI',
            'Assistente di chat di xAI',
            'Диалоговый помощник xAI'),
        tool('https://yiyan.baidu.com',
            '百度文心大模型上的对话助手',
            '百度文心大模型上的對話助手',
            'Baidu’s chat assistant on the ERNIE model',
            'Baidu の文心モデルによる対話アシスタント',
            'Baidu ERNIE 모델 기반 대화 도우미',
            'Assistant de Baidu fondé sur le modèle ERNIE',
            'Baidus Dialog-Assistent auf dem ERNIE-Modell',
            'Assistente Baidu basato sul modello ERNIE',
            'Помощник Baidu на модели ERNIE'),
        tool('https://kimi.moonshot.cn',
            '能读长文档并逐步推理的对话助手',
            '能讀長文件並逐步推理的對話助手',
            'Chat assistant that reads long documents and reasons through them',
            '長い文書を読み、順を追って考える対話アシスタント',
            '긴 문서를 읽고 차근차근 추론하는 대화 도우미',
            'Assistant qui lit de longs documents et raisonne étape par étape',
            'Assistent, der lange Dokumente liest und schrittweise schlussfolgert',
            'Assistente che legge documenti lunghi e ragiona passo per passo',
            'Помощник, который читает длинные документы и рассуждает по шагам'),
        tool('https://www.perplexity.ai',
            '会给出出处的 AI 搜索问答',
            '會給出出處的 AI 搜尋問答',
            'AI search that answers and cites sources',
            '出典つきで答える AI 検索',
            '출처를 달아 답하는 AI 검색',
            'Recherche IA qui répond et cite ses sources',
            'KI-Suche, die antwortet und Quellen nennt',
            'Ricerca IA che risponde e cita le fonti',
            'ИИ-поиск, который отвечает и указывает источники'),
        tool('https://copilot.microsoft.com',
            '微软的对话助手，可协助写作和改写',
            '微軟的對話助手，可協助寫作和改寫',
            'Microsoft’s assistant for writing and rewriting',
            '文章の作成と書き換えを手伝う Microsoft の助手',
            '글쓰기와 다듬기를 돕는 Microsoft 도우미',
            'Assistant Microsoft pour rédiger et réécrire',
            'Microsofts Assistent zum Schreiben und Umschreiben',
            'Assistente Microsoft per scrivere e riscrivere',
            'Помощник Microsoft для написания и правки текста'),
        tool('https://muse.ai/',
            'Meta 的个人 AI 助手，能浏览网页并替你完成任务',
            'Meta 的個人 AI 助手，能瀏覽網頁並替你完成任務',
            'Meta’s personal AI agent that browses the web and gets tasks done',
            'ウェブを見てタスクを片付ける Meta の個人用 AI エージェント',
            '웹을 살펴보고 일을 처리하는 Meta의 개인 AI 에이전트',
            'Agent IA personnel de Meta qui navigue sur le web et mène les tâches',
            'Metas persönlicher KI-Agent, der im Web surft und Aufgaben erledigt',
            'Agente IA personale di Meta che naviga sul web e svolge i compiti',
            'Личный ИИ-агент Meta, который открывает сайты и выполняет задачи'),
        tool('https://www.workbuddy.cn/',
            '腾讯的 AI 办公台，用一句话交付文档和表格',
            '騰訊的 AI 辦公台，用一句話交付文件和表格',
            'Tencent’s AI workspace that turns a request into docs and spreadsheets',
            '依頼から文書や表を仕上げる Tencent の AI ワークスペース',
            '요청만으로 문서와 시트를 만드는 Tencent AI 업무 공간',
            'Espace de travail IA de Tencent qui livre documents et tableurs',
            'Tencents KI-Arbeitsplatz, der aus einer Anweisung Dokumente und Tabellen liefert',
            'Spazio di lavoro IA di Tencent che consegna documenti e fogli di calcolo',
            'Рабочее место Tencent с ИИ, которое готовит документы и таблицы'),
        tool('https://cursor.sh',
            '用 AI 写代码和改代码的编辑器',
            '用 AI 寫程式和改程式的編輯器',
            'Code editor that writes and edits with AI',
            'AI でコードを書き、直すエディタ',
            'AI로 코드를 작성하고 고치는 편집기',
            'Éditeur de code qui écrit et corrige avec l’IA',
            'Code-Editor, der mit KI schreibt und ändert',
            'Editor di codice che scrive e corregge con l’IA',
            'Редактор кода, который пишет и правит с помощью ИИ'),
        tool('https://jimeng.jianying.com/',
            '用一句话生成图片和视频的创作平台',
            '用一句話生成圖片和影片的創作平台',
            'Studio that turns a prompt into images and video',
            '一言から画像と動画を作る創作スタジオ',
            '한 문장으로 이미지와 영상을 만드는 창작 도구',
            'Studio qui transforme une phrase en images et en vidéo',
            'Studio, das aus einem Satz Bilder und Videos macht',
            'Studio che trasforma una frase in immagini e video',
            'Студия, которая делает изображения и видео из одной фразы'),
        tool('https://www.midjourney.com',
            '用文字生成图像和插画',
            '用文字生成圖像和插畫',
            'Turns text into images and illustrations',
            '文章から画像やイラストを生成',
            '글로 이미지와 일러스트를 만듭니다',
            'Transforme un texte en images et en illustrations',
            'Macht aus Text Bilder und Illustrationen',
            'Trasforma un testo in immagini e illustrazioni',
            'Делает изображения и иллюстрации из текста'),
        tool('https://suno.ai',
            '把文字变成歌曲',
            '把文字變成歌曲',
            'Turns text into songs',
            '文章を曲にする',
            '글을 노래로 만듭니다',
            'Transforme un texte en chanson',
            'Macht aus Text ein Lied',
            'Trasforma un testo in una canzone',
            'Превращает текст в песню')
    ];

    const CARD_NAMES = {
        'https://kimi.moonshot.cn': 'Kimi',
        'https://copilot.microsoft.com': 'Microsoft Copilot',
        'https://suno.ai': 'Suno'
    };

    function getFeaturedHotTools() {
        return HOT_TOOL_POOL.slice();
    }

    function hotToolName(entry, fallback) {
        if (entry && CARD_NAMES[entry.url]) return CARD_NAMES[entry.url];
        return fallback || '';
    }

    function hotToolBlurb(entry, lang) {
        const pack = entry && entry.descriptions;
        if (!pack) return '';
        if (pack[lang]) return pack[lang];
        return pack.en || pack['zh-CN'] || '';
    }

    return {
        HOT_TOOL_POOL: HOT_TOOL_POOL,
        HOT_LANGS: LANGS,
        getFeaturedHotTools: getFeaturedHotTools,
        hotToolName: hotToolName,
        hotToolBlurb: hotToolBlurb
    };
});
