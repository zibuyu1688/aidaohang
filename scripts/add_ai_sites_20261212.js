// 2026-12-12 批量补充最新 AI 网站到 websites.js
// 只追加，不改动原有条目；按 URL 主机名去重
const fs = require('fs');
const path = require('path');

const websitesFile = path.join(__dirname, '..', 'websites.js');

const newSites = [
    // ===== AI 智能体 / Agent =====
    {
        name: 'Manus',
        description: '通用自主 AI 智能体，给出目标即可在云端自主规划并交付成品，自带浏览器与终端',
        url: 'https://manus.im',
        category: 'AI智能体',
        subtype: '通用智能体',
        tags: ['AI', 'Agent', '智能体', '自动化', '效率']
    },
    {
        name: 'Genspark',
        description: 'AI 智能体搜索引擎，自动整合多来源信息生成专题页、表格与可直接使用的成品',
        url: 'https://www.genspark.ai',
        category: 'AI智能体',
        subtype: '通用智能体',
        tags: ['AI', 'Agent', '智能体', 'AI搜索']
    },
    {
        name: 'OpenClaw',
        description: '可部署在自有电脑或服务器上的 7×24 小时 AI 智能体，桥接 WhatsApp、Telegram、iMessage 与 Slack',
        url: 'https://openclaw.ai',
        category: 'AI智能体',
        subtype: '本地智能体',
        tags: ['AI', 'Agent', '开源', '本地部署', '隐私']
    },
    {
        name: 'n8n',
        description: '可视化工作流自动化平台，支持 400+ 应用集成，可自托管并嵌入 AI 智能体节点',
        url: 'https://n8n.io',
        category: 'AI智能体',
        subtype: '工作流自动化',
        tags: ['AI', '自动化', '工作流', '开源', '自托管']
    },
    {
        name: 'Dify',
        description: '开源 LLM 应用开发平台，可视化编排 Agent 工作流、知识库检索与模型管理',
        url: 'https://dify.ai',
        category: 'AI智能体',
        subtype: 'Agent 开发平台',
        tags: ['AI', 'Agent', '开源', '工作流', 'LLM']
    },
    {
        name: 'CrewAI',
        description: '多智能体协作编排框架，让多个 AI Agent 分工协作完成复杂任务',
        url: 'https://crewai.com',
        category: 'AI智能体',
        subtype: '多智能体框架',
        tags: ['AI', 'Agent', '多智能体', '开源', 'Python']
    },

    // ===== AI 大模型与聊天 =====
    {
        name: '千问 Qwen',
        description: '阿里巴巴通义千问官方对话助手，搭载 Qwen 系列旗舰模型，支持长文档与多模态',
        url: 'https://chat.qwen.ai',
        category: 'AI聊天助手',
        subtype: '国产大模型',
        tags: ['AI', '阿里', '千问', 'Qwen', '对话']
    },
    {
        name: '阶跃AI',
        description: '阶跃星辰推出的多模态大模型助手，擅长图像理解、长文阅读与智能体任务',
        url: 'https://www.stepfun.com',
        category: 'AI聊天助手',
        subtype: '国产大模型',
        tags: ['AI', '阶跃星辰', '多模态', '对话']
    },
    {
        name: '商汤大模型',
        description: '商汤科技日日新 SenseNova 大模型平台，提供对话、图像、视频等多模态生成能力',
        url: 'https://www.sensetime.com',
        category: 'AI聊天助手',
        subtype: '国产大模型',
        tags: ['AI', '商汤', '多模态', '大模型']
    },
    {
        name: 'OpenRouter',
        description: '统一的大模型 API 聚合平台，一个接口调用 OpenAI、Anthropic、Google 与各类开源模型',
        url: 'https://openrouter.ai',
        category: 'AI平台与市场',
        subtype: '模型 API 聚合',
        tags: ['AI', 'API', '大模型', '聚合', '开发者']
    },
    {
        name: 'LMArena',
        description: '全球最权威的大模型盲测竞技场，通过真人投票生成模型排行榜（Arena 原 Chatbot Arena）',
        url: 'https://lmarena.ai',
        category: 'LLM比较',
        subtype: '模型评测榜',
        tags: ['AI', '评测', '排行榜', '大模型', '盲测']
    },

    // ===== AI 编程 =====
    {
        name: 'Windsurf',
        description: 'Codeium 出品的 AI 原生 IDE，具备 Cascade 智能体，可自主读写代码库并执行终端命令',
        url: 'https://windsurf.com',
        category: 'AI编程工具',
        subtype: 'AI IDE',
        tags: ['AI', '编程', 'IDE', 'Agent', '代码补全']
    },
    {
        name: 'Cline',
        description: '开源的 VS Code 编程智能体扩展，可自主编辑文件、执行命令并调用浏览器',
        url: 'https://cline.bot',
        category: 'AI编程工具',
        subtype: '编程智能体',
        tags: ['AI', '编程', '开源', 'VS Code', 'Agent']
    },
    {
        name: 'Aider',
        description: '终端里的 AI 结对编程工具，直接在本地 git 仓库中编辑代码并自动提交',
        url: 'https://aider.chat',
        category: 'AI编程工具',
        subtype: '命令行编程',
        tags: ['AI', '编程', '命令行', '开源', 'git']
    },
    {
        name: 'Kilo Code',
        description: '开源 AI 编程助手，支持在一个窗口内并排运行多个编码智能体，兼容多种模型',
        url: 'https://kilocode.ai',
        category: 'AI编程工具',
        subtype: '编程智能体',
        tags: ['AI', '编程', '开源', 'Agent', 'VS Code']
    },
    {
        name: 'Google Antigravity',
        description: '谷歌推出的 Agent 优先开发环境，可混搭 Gemini 与 Claude 等模型进行规划与执行',
        url: 'https://antigravity.google',
        category: 'AI编程工具',
        subtype: 'AI IDE',
        tags: ['AI', '编程', '谷歌', 'Agent', 'IDE']
    },

    // ===== AI 视频 =====
    {
        name: 'HappyWan',
        description: '阿里推出的 AI 视频生成模型，单次可直出 45 秒视频，支持 70 组全模态参考素材',
        url: 'https://www.happywan.cn',
        category: 'AI视频工具',
        subtype: '视频生成',
        tags: ['AI', '视频生成', '阿里', '长视频', '多模态']
    },
    {
        name: 'Higgsfield',
        description: '多模型 AI 视频创作工作台，聚合主流视频模型并提供运镜控制与角色一致性能力',
        url: 'https://higgsfield.ai',
        category: 'AI视频工具',
        subtype: '视频生成',
        tags: ['AI', '视频生成', '运镜', '创作平台']
    },

    // ===== AI 图像 =====
    {
        name: 'Black Forest Labs',
        description: 'FLUX 系列图像与视频模型出品方，提供开源权重与 API，擅长文字排版与写实画质',
        url: 'https://bfl.ai',
        category: 'AI图像工具',
        subtype: '图像模型',
        tags: ['AI', '图像生成', 'FLUX', '开源', 'API']
    },

    // ===== AI 搜索 =====
    {
        name: 'Exa',
        description: '面向 AI 智能体的语义搜索引擎，提供结构化索引与高质量网页内容检索 API',
        url: 'https://exa.ai',
        category: 'AI搜索工具',
        subtype: '搜索 API',
        tags: ['AI', '搜索', 'API', 'Agent', '语义搜索']
    },
    {
        name: 'Tavily',
        description: '专为 AI 智能体设计的搜索与网页提取 API，可为 LLM 提供实时可靠的信息来源',
        url: 'https://tavily.com',
        category: 'AI搜索工具',
        subtype: '搜索 API',
        tags: ['AI', '搜索', 'API', 'Agent', 'RAG']
    },
    {
        name: 'Phind',
        description: '面向开发者的 AI 搜索引擎，直接给出带代码示例的技术问题答案',
        url: 'https://www.phind.com',
        category: 'AI搜索工具',
        subtype: '技术搜索',
        tags: ['AI', '搜索', '编程', '开发者']
    },

    // ===== AI 基础设施 / 算力 =====
    {
        name: 'Ollama',
        description: '一条命令在本地运行开源大模型，支持 Llama、Qwen、DeepSeek 等数百种模型',
        url: 'https://ollama.com',
        category: 'AI开发框架',
        subtype: '本地模型运行',
        tags: ['AI', '本地部署', '开源', '大模型', '命令行']
    },
    {
        name: 'LM Studio',
        description: '图形化本地大模型运行工具，可下载、调试并提供 OpenAI 兼容的本地 API 服务',
        url: 'https://lmstudio.ai',
        category: 'AI开发框架',
        subtype: '本地模型运行',
        tags: ['AI', '本地部署', '开源', '大模型', '桌面端']
    },
    {
        name: 'AnythingLLM',
        description: '开箱即用的本地知识库与 AI 智能体工具，支持私有文档问答与多模型切换',
        url: 'https://anythingllm.com',
        category: 'AI开发框架',
        subtype: '本地知识库',
        tags: ['AI', '知识库', '本地部署', '开源', 'RAG']
    },
    {
        name: 'Open WebUI',
        description: '功能完善的自托管 AI 聊天界面，支持 Ollama 与 OpenAI 兼容接口，可离线运行',
        url: 'https://openwebui.com',
        category: 'AI开发框架',
        subtype: '本地模型运行',
        tags: ['AI', '自托管', '开源', '聊天界面', 'Ollama']
    },
    {
        name: 'Together AI',
        description: '开源大模型推理云平台，提供高性价比的模型 API 与微调服务',
        url: 'https://www.together.ai',
        category: 'AI平台与市场',
        subtype: '推理云平台',
        tags: ['AI', 'API', '开源模型', '推理', '云服务']
    },
    {
        name: 'Fireworks AI',
        description: '高性能大模型推理平台，主打低延迟与高吞吐，并推出编码智能体产品',
        url: 'https://fireworks.ai',
        category: 'AI平台与市场',
        subtype: '推理云平台',
        tags: ['AI', 'API', '推理', '云服务', '高性能']
    },
    {
        name: 'Groq',
        description: '基于自研 LPU 芯片的推理平台，提供极快的开源大模型响应速度',
        url: 'https://groq.com',
        category: 'AI平台与市场',
        subtype: '推理云平台',
        tags: ['AI', 'API', '推理', '芯片', '高速']
    },
    {
        name: 'Cerebras',
        description: '晶圆级芯片厂商，提供超高速大模型推理服务与开源模型',
        url: 'https://www.cerebras.ai',
        category: 'AI平台与市场',
        subtype: '推理云平台',
        tags: ['AI', '芯片', '推理', 'API', '高性能']
    },
    {
        name: 'Modal',
        description: '面向 AI 的无服务器云平台，可弹性运行模型推理、微调与批量任务',
        url: 'https://modal.com',
        category: 'AI平台与市场',
        subtype: '算力平台',
        tags: ['AI', '云服务', 'GPU', '推理', '开发者']
    },
    {
        name: 'Mem0',
        description: '为 AI 智能体提供长期记忆层的开源组件，让 Agent 跨会话记住上下文与偏好',
        url: 'https://www.mem0.ai',
        category: 'AI开发框架',
        subtype: 'Agent 记忆',
        tags: ['AI', 'Agent', '记忆', '开源', '开发框架']
    },

    // ===== AI 办公 / 会议 =====
    {
        name: 'Granola',
        description: 'AI 会议笔记工具，结合人工速记与录音转写自动生成结构化会议纪要',
        url: 'https://www.granola.ai',
        category: 'AI办公工具',
        subtype: '会议笔记',
        tags: ['AI', '会议', '笔记', '转写', '效率']
    },

    // ===== AI 学术研究 =====
    {
        name: 'Consensus',
        description: '基于学术论文的 AI 搜索引擎，可直接从数亿篇论文中提炼证据并给出带引用的结论',
        url: 'https://consensus.app',
        category: 'AI学术写作',
        subtype: '文献检索',
        tags: ['AI', '学术', '论文', '搜索', '研究']
    },
    {
        name: 'Elicit',
        description: 'AI 研究助手，自动完成文献综述、论文筛选与数据提取，大幅缩短研究周期',
        url: 'https://elicit.com',
        category: 'AI学术写作',
        subtype: '文献检索',
        tags: ['AI', '学术', '论文', '文献综述', '研究']
    },
    {
        name: 'Scite',
        description: '智能引文分析平台，展示论文被支持或被质疑的引用语境，辅助判断研究可信度',
        url: 'https://scite.ai',
        category: 'AI学术写作',
        subtype: '引文分析',
        tags: ['AI', '学术', '论文', '引用', '研究']
    },
    {
        name: 'Semantic Scholar',
        description: '艾伦人工智能研究所出品的学术搜索工具，提供 AI 摘要、引用图谱与文献推荐',
        url: 'https://www.semanticscholar.org',
        category: 'AI学术写作',
        subtype: '文献检索',
        tags: ['AI', '学术', '论文', '搜索', '免费']
    },
    {
        name: 'Connected Papers',
        description: '输入一篇论文即可生成可视化文献关系图谱，快速梳理研究领域脉络',
        url: 'https://www.connectedpapers.com',
        category: 'AI学术写作',
        subtype: '文献图谱',
        tags: ['AI', '学术', '论文', '可视化', '研究']
    },

    // ===== AI 写作（小说）=====
    {
        name: 'NovelAI',
        description: '面向小说创作的 AI 写作与图像生成平台，支持故事续写、风格模仿与角色设定',
        url: 'https://novelai.net',
        category: 'AI写作工具',
        subtype: '小说创作',
        tags: ['AI', '写作', '小说', '图像生成', '创作']
    },
    {
        name: 'Sudowrite',
        description: '专为小说家设计的 AI 写作助手，提供情节构思、描写润色与文风扩展',
        url: 'https://www.sudowrite.com',
        category: 'AI写作工具',
        subtype: '小说创作',
        tags: ['AI', '写作', '小说', '创意', '润色']
    }
];

function hostOf(u) {
    try {
        return new URL(u).hostname.replace(/^www\./, '').toLowerCase();
    } catch (e) {
        return String(u || '').toLowerCase();
    }
}

const { websitesDatabase } = require(websitesFile);
const existingHosts = new Set(websitesDatabase.map(s => hostOf(s.url)));
const existingUrls = new Set(websitesDatabase.map(s => String(s.url || '').trim().toLowerCase().replace(/\/$/, '')));

const toAdd = [];
const skipped = [];

newSites.forEach(site => {
    const h = hostOf(site.url);
    const norm = site.url.trim().toLowerCase().replace(/\/$/, '');
    if (existingHosts.has(h) || existingUrls.has(norm)) {
        skipped.push({ name: site.name, url: site.url, reason: '已存在相同域名或URL' });
    } else {
        toAdd.push(site);
    }
});

console.log('库中现有条目:', websitesDatabase.length);
console.log('候选新站:', newSites.length);
console.log('实际新增:', toAdd.length);
console.log('跳过(重复):', skipped.length);
if (skipped.length) {
    console.log('\n--- 跳过的重复项 ---');
    skipped.forEach(s => console.log('  ' + s.name + ' | ' + s.url));
}

// 生成插入文本，格式与现有条目一致（4空格缩进）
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

// 找到 websitesDatabase 数组自身的结尾 "];"
// 注意：文件末尾还有 hotWebsites 数组，不能用 lastIndexOf，否则会插错数组
const arrayStart = content.indexOf('const websitesDatabase = [');
if (arrayStart === -1) {
    console.error('未找到 websitesDatabase 声明，中止');
    process.exit(1);
}
const hotStart = content.indexOf('const hotWebsites');
if (hotStart === -1) {
    console.error('未找到 hotWebsites 声明，无法确定数组边界，中止');
    process.exit(1);
}
// 数组闭合行形如 "    ];" 或 "];"，用正则匹配最后一个元素之后的那一行
const closeRe = /\n[ \t]*\];/g;
let marker = -1;
let m;
while ((m = closeRe.exec(content)) !== null) {
    if (m.index > arrayStart && m.index < hotStart) {
        marker = m.index;
    }
}
if (marker === -1) {
    console.error('未找到 websitesDatabase 数组结尾标记，中止');
    process.exit(1);
}

// 在最后一个元素之后追加（处理是否已有尾随逗号）
const before = content.slice(0, marker);
const trimmedBefore = before.replace(/\s+$/, '');
const needsComma = !trimmedBefore.endsWith(',') && !trimmedBefore.endsWith('[');
const insertion = (needsComma ? ',\n' : '\n') + block + '\n';

content = trimmedBefore + insertion + content.slice(marker);

fs.writeFileSync(websitesFile, content, 'utf8');

// 校验写入结果
delete require.cache[require.resolve(websitesFile)];
const after = require(websitesFile);
console.log('\n写入后条目数:', after.websitesDatabase.length);
console.log('净增:', after.websitesDatabase.length - websitesDatabase.length);

const added = after.websitesDatabase.slice(-toAdd.length);
const bad = added.filter(s => !s.name || !s.url || !s.category || !s.description);
if (bad.length) {
    console.error('⚠️ 存在字段缺失条目:', bad.length);
    process.exit(1);
}
console.log('✅ 字段完整性校验通过');

// 校验 hotWebsites 未被污染
if (!Array.isArray(after.hotWebsites) || after.hotWebsites.length !== 8) {
    console.error('⚠️ hotWebsites 异常，长度:', after.hotWebsites && after.hotWebsites.length);
    process.exit(1);
}
console.log('✅ hotWebsites 完好（8 条）');

// 校验新增条目确实都在 databases 里（按主机名反查）
const afterHosts = new Set(after.websitesDatabase.map(s => hostOf(s.url)));
const lost = toAdd.filter(s => !afterHosts.has(hostOf(s.url)));
if (lost.length) {
    console.error('⚠️ 以下条目未成功写入:', lost.map(s => s.name).join(', '));
    process.exit(1);
}
console.log('✅ 全部新增条目已确认写入 websitesDatabase');

// 分类统计
const catCount = {};
toAdd.forEach(s => { catCount[s.category] = (catCount[s.category] || 0) + 1; });
console.log('\n--- 新增分类分布 ---');
Object.entries(catCount).sort((a, b) => b[1] - a[1]).forEach(([k, v]) => console.log('  ' + v + '  ' + k));
