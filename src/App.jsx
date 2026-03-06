import React, { useState } from 'react';
import {
    LayoutDashboard,
    Rss,
    Inbox,
    PenTool,
    Settings,
    Search,
    Plus,
    CheckCircle2,
    XCircle,
    Wand2,
    FileText,
    Send,
    MoreVertical,
    RefreshCw,
    Clock
} from 'lucide-react';

// --- 模拟数据 ---
const MOCK_FEEDS = [
    { id: 1, name: 'AI 科技评论', url: 'https://ai.example.com/rss', folder: 'AI科技', status: 'healthy', lastUpdate: '10分钟前' },
    { id: 2, name: '独立开发者周刊', url: 'https://indie.example.com/feed', folder: '开发与设计', status: 'healthy', lastUpdate: '1小时前' },
    { id: 3, name: 'Hacker News', url: 'https://hn.example.com/rss', folder: '综合资讯', status: 'error', lastUpdate: '2天前' },
];

const MOCK_ARTICLES = [
    { id: 101, title: 'GPT-5 发布时间预测及核心功能前瞻', source: 'AI 科技评论', date: '10:30 AM', summary: '近期，多方消息爆料了下一代大模型的发展趋势。本文综合了业内专家的观点，对可能的新特性进行了深度解析...', content: '完整正文内容：近期，多方消息爆料了下一代大模型的发展趋势。本文综合了业内专家的观点，对可能的新特性进行了深度解析。首先是多模态能力的史诗级进化，其次是推理成本的进一步降低...', read: false },
    { id: 102, title: '如何用 100 行代码实现一个简单的状态管理库', source: '独立开发者周刊', date: '09:15 AM', summary: '抛弃繁重的 Redux，我们来探索一下如何利用 React 自身的 Context 和 Hooks，构建一个轻量级的全局状态管理方案...', content: '完整正文内容：抛弃繁重的 Redux，我们来探索一下如何利用 React 自身的 Context 和 Hooks，构建一个轻量级的全局状态管理方案。其实核心就在于合理的闭包和发布订阅模式...', read: true },
    { id: 103, title: 'Show HN: 我做了一个自动整理书签的开源工具', source: 'Hacker News', date: '昨天', summary: '我经常在网上市集各种书签，但从来不看。所以我写了这个工具，它会每周自动总结我的书签并发送邮件...', content: '完整正文内容：我经常在网上市集各种书签，但从来不看。所以我写了这个工具，它会每周自动总结我的书签并发送邮件。用到的是 Node.js 和一些轻量级的文本提取库...', read: false },
    { id: 104, title: '2024 年 Q3 硅谷风投趋势报告', source: '财经观察', date: '昨天', summary: 'AI 赛道依然火热，但投资人开始看重商业化落地能力和实际的现金流...', content: '完整正文内容：AI 赛道依然火热，但投资人开始看重商业化落地能力和实际的现金流。B2B SaaS 正在经历一次估值回调...', read: true },
];

export default function App() {
    const [activeTab, setActiveTab] = useState('dashboard');

    // 核心工作流状态
    const [inboxArticles, setInboxArticles] = useState(MOCK_ARTICLES);
    const [newsletterItems, setNewsletterItems] = useState([]);
    const [selectedArticleId, setSelectedArticleId] = useState(MOCK_ARTICLES[0].id);

    // 处理文章操作
    const handleAddToNewsletter = (article) => {
        if (!newsletterItems.find(item => item.id === article.id)) {
            setNewsletterItems([...newsletterItems, article]);
        }
        // 从 Inbox 中移除或标记已处理
        setInboxArticles(inboxArticles.filter(a => a.id !== article.id));

        // 自动选择下一个
        const remaining = inboxArticles.filter(a => a.id !== article.id);
        if (remaining.length > 0) setSelectedArticleId(remaining[0].id);
    };

    const handleIgnore = (id) => {
        setInboxArticles(inboxArticles.filter(a => a.id !== id));
        const remaining = inboxArticles.filter(a => a.id !== id);
        if (remaining.length > 0) setSelectedArticleId(remaining[0].id);
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'dashboard': return <DashboardView />;
            case 'feeds': return <FeedsView />;
            case 'curation': return <CurationView
                inbox={inboxArticles}
                selectedId={selectedArticleId}
                onSelect={setSelectedArticleId}
                onAdd={handleAddToNewsletter}
                onIgnore={handleIgnore}
            />;
            case 'builder': return <BuilderView items={newsletterItems} onRemove={(id) => setNewsletterItems(items.filter(i => i.id !== id))} />;
            default: return <DashboardView />;
        }
    };

    return (
        <div className="flex h-screen bg-gray-50 text-gray-800 font-sans">
            {/* 侧边栏 */}
            <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
                <div className="h-16 flex items-center px-6 border-b border-gray-200">
                    <span className="text-xl font-bold text-indigo-600 flex items-center gap-2">
                        <Rss className="w-6 h-6" />
                        FeedCraft
                    </span>
                </div>

                <nav className="flex-1 py-4 px-3 space-y-1">
                    <NavItem icon={<LayoutDashboard />} label="仪表盘" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
                    <NavItem icon={<Rss />} label="订阅源管理" active={activeTab === 'feeds'} onClick={() => setActiveTab('feeds')} />

                    <div className="pt-4 pb-1">
                        <p className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">工作流</p>
                    </div>
                    <NavItem
                        icon={<Inbox />}
                        label="信息策展"
                        badge={inboxArticles.length}
                        active={activeTab === 'curation'}
                        onClick={() => setActiveTab('curation')}
                    />
                    <NavItem
                        icon={<PenTool />}
                        label="简报构建器"
                        badge={newsletterItems.length}
                        badgeColor="bg-indigo-100 text-indigo-600"
                        active={activeTab === 'builder'}
                        onClick={() => setActiveTab('builder')}
                    />

                    <div className="pt-4 pb-1">
                        <p className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">系统</p>
                    </div>
                    <NavItem icon={<Settings />} label="设置与自动化" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
                </nav>

                <div className="p-4 border-t border-gray-200">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold">
                            U
                        </div>
                        <div className="text-sm">
                            <p className="font-medium">User</p>
                            <p className="text-xs text-gray-500">Free Plan</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* 主工作区 */}
            <main className="flex-1 overflow-hidden flex flex-col">
                {renderContent()}
            </main>
        </div>
    );
}

// --- 导航项组件 ---
function NavItem({ icon, label, active, onClick, badge, badgeColor = "bg-red-100 text-red-600" }) {
    return (
        <button
            onClick={onClick}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-md transition-colors ${active ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
        >
            <div className="flex items-center gap-3">
                {React.cloneElement(icon, { className: `w-5 h-5 ${active ? 'text-indigo-600' : 'text-gray-400'}` })}
                <span className="font-medium text-sm">{label}</span>
            </div>
            {badge !== undefined && badge > 0 && (
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${badgeColor}`}>
                    {badge}
                </span>
            )}
        </button>
    );
}

// --- 页面 1：仪表盘 ---
function DashboardView() {
    return (
        <div className="p-8 overflow-y-auto w-full">
            <h1 className="text-2xl font-bold mb-6">欢迎回来，今天有新的灵感吗？</h1>

            {/* 顶部数据卡片 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <StatCard title="本周抓取文章" value="1,284" icon={<Rss />} trend="+12%" />
                <StatCard title="未读收件箱" value="42" icon={<Inbox />} trend="-5%" />
                <StatCard title="已发布简报" value="12" icon={<Send />} trend="稳步增长" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* 近期高亮文章 */}
                <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-lg font-bold">近期热门资讯</h2>
                        <button className="text-indigo-600 text-sm hover:underline">查看全部</button>
                    </div>
                    <div className="space-y-4">
                        {MOCK_ARTICLES.slice(0, 3).map(article => (
                            <div key={article.id} className="flex gap-4 p-3 hover:bg-gray-50 rounded-lg border border-transparent hover:border-gray-100 transition">
                                <div className="flex-1">
                                    <p className="text-xs text-indigo-600 font-medium mb-1">{article.source}</p>
                                    <h3 className="font-semibold text-gray-900 leading-snug">{article.title}</h3>
                                    <p className="text-sm text-gray-500 mt-1 line-clamp-1">{article.summary}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 快捷操作 */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col gap-3">
                    <h2 className="text-lg font-bold mb-2">快捷操作</h2>
                    <button className="flex items-center gap-3 p-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-medium">
                        <PenTool className="w-5 h-5" />新建一期简报
                    </button>
                    <button className="flex items-center gap-3 p-3 bg-white text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition font-medium">
                        <Plus className="w-5 h-5" />添加新的 RSS 源
                    </button>
                    <button className="flex items-center gap-3 p-3 bg-white text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition font-medium">
                        <Wand2 className="w-5 h-5 text-purple-500" />运行 AI 自动筛选
                    </button>
                </div>
            </div>
        </div>
    );
}

function StatCard({ title, value, icon, trend }) {
    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-sm text-gray-500 font-medium">{title}</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
                </div>
                <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
                    {icon}
                </div>
            </div>
            <div className="mt-4 text-sm">
                <span className="text-green-600 font-medium">{trend}</span>
                <span className="text-gray-400 ml-2">较上周</span>
            </div>
        </div>
    );
}

// --- 页面 2：订阅源管理 ---
function FeedsView() {
    return (
        <div className="flex flex-col h-full bg-white">
            <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold">订阅源管理</h1>
                    <p className="text-gray-500 text-sm mt-1">管理你的信息进水管</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                    <Plus className="w-4 h-4" /> 添加 RSS
                </button>
            </div>

            <div className="flex-1 overflow-auto p-6">
                <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
                            <tr>
                                <th className="py-3 px-4 font-medium">名称 / 链接</th>
                                <th className="py-3 px-4 font-medium">分类文件夹</th>
                                <th className="py-3 px-4 font-medium">状态</th>
                                <th className="py-3 px-4 font-medium">最后更新</th>
                                <th className="py-3 px-4 font-medium text-right">操作</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {MOCK_FEEDS.map(feed => (
                                <tr key={feed.id} className="hover:bg-gray-50">
                                    <td className="py-3 px-4">
                                        <p className="font-semibold text-gray-900">{feed.name}</p>
                                        <p className="text-xs text-gray-500 truncate max-w-[200px]">{feed.url}</p>
                                    </td>
                                    <td className="py-3 px-4">
                                        <span className="inline-block px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                                            {feed.folder}
                                        </span>
                                    </td>
                                    <td className="py-3 px-4">
                                        {feed.status === 'healthy' ? (
                                            <span className="flex items-center gap-1 text-green-600 text-xs font-medium">
                                                <CheckCircle2 className="w-3 h-3" /> 正常
                                            </span>
                                        ) : (
                                            <span className="flex items-center gap-1 text-red-600 text-xs font-medium">
                                                <XCircle className="w-3 h-3" /> 抓取失败
                                            </span>
                                        )}
                                    </td>
                                    <td className="py-3 px-4 text-gray-500 flex items-center gap-1">
                                        <Clock className="w-3 h-3" /> {feed.lastUpdate}
                                    </td>
                                    <td className="py-3 px-4 text-right">
                                        <button className="text-gray-400 hover:text-indigo-600 p-1">
                                            <MoreVertical className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

// --- 页面 3：信息策展工作台 (核心) ---
function CurationView({ inbox, selectedId, onSelect, onAdd, onIgnore }) {
    const selectedArticle = inbox.find(a => a.id === selectedId) || null;

    return (
        <div className="flex h-full w-full">
            {/* 左栏：收件箱列表 */}
            <div className="w-1/3 bg-white border-r border-gray-200 flex flex-col min-w-[300px]">
                <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
                    <h2 className="font-bold flex items-center gap-2">
                        <Inbox className="w-5 h-5 text-gray-500" />
                        收件箱 Inbox
                    </h2>
                    <div className="flex gap-2">
                        <button className="p-1.5 text-gray-500 hover:bg-gray-200 rounded"><Search className="w-4 h-4" /></button>
                        <button className="p-1.5 text-gray-500 hover:bg-gray-200 rounded"><RefreshCw className="w-4 h-4" /></button>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto divide-y divide-gray-100">
                    {inbox.length === 0 ? (
                        <div className="p-8 text-center text-gray-500">收件箱已清空，你真棒！🎉</div>
                    ) : (
                        inbox.map(article => (
                            <div
                                key={article.id}
                                onClick={() => onSelect(article.id)}
                                className={`p-4 cursor-pointer transition-colors border-l-4 ${selectedId === article.id
                                        ? 'bg-indigo-50 border-indigo-600'
                                        : 'bg-white border-transparent hover:bg-gray-50'
                                    }`}
                            >
                                <div className="flex justify-between items-start mb-1">
                                    <span className="text-xs font-semibold text-indigo-600">{article.source}</span>
                                    <span className="text-xs text-gray-400">{article.date}</span>
                                </div>
                                <h3 className={`text-sm mb-1 leading-snug ${article.read ? 'text-gray-600' : 'text-gray-900 font-bold'}`}>
                                    {article.title}
                                </h3>
                                <p className="text-xs text-gray-500 line-clamp-2">{article.summary}</p>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* 右栏：内容预览与操作 */}
            <div className="flex-1 bg-gray-50 flex flex-col">
                {selectedArticle ? (
                    <>
                        {/* 动作栏 */}
                        <div className="h-14 border-b border-gray-200 bg-white flex items-center justify-between px-6 shadow-sm z-10">
                            <div className="flex gap-3">
                                <button
                                    onClick={() => onAdd(selectedArticle)}
                                    className="flex items-center gap-2 px-4 py-1.5 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 text-sm font-medium shadow-sm transition-all active:scale-95"
                                >
                                    <Plus className="w-4 h-4" /> 加入本期简报 (Enter)
                                </button>
                                <button
                                    className="flex items-center gap-2 px-4 py-1.5 bg-purple-100 text-purple-700 rounded-md hover:bg-purple-200 text-sm font-medium transition-all"
                                >
                                    <Wand2 className="w-4 h-4" /> AI 生成摘要
                                </button>
                            </div>
                            <div>
                                <button
                                    onClick={() => onIgnore(selectedArticle.id)}
                                    className="flex items-center gap-2 px-4 py-1.5 bg-white border border-gray-300 text-gray-600 rounded-md hover:bg-gray-50 text-sm font-medium transition-all"
                                >
                                    <XCircle className="w-4 h-4" /> 忽略 (Del)
                                </button>
                            </div>
                        </div>

                        {/* 正文区域 */}
                        <div className="flex-1 overflow-y-auto p-8 lg:p-12">
                            <div className="max-w-3xl mx-auto bg-white p-8 lg:p-10 rounded-xl shadow-sm border border-gray-100">
                                <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium mb-4">
                                    {selectedArticle.source}
                                </span>
                                <h1 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">
                                    {selectedArticle.title}
                                </h1>
                                <div className="flex items-center gap-4 text-sm text-gray-500 mb-8 pb-4 border-b border-gray-100">
                                    <span>发布时间: {selectedArticle.date}</span>
                                    <a href="#" className="text-indigo-600 hover:underline">查看原文 ↗</a>
                                </div>

                                <div className="prose prose-indigo max-w-none text-gray-700 leading-relaxed">
                                    <p>{selectedArticle.content}</p>
                                    <p>（这里模拟很长很长的文章内容，去除了网页上的广告和侧边栏，提供沉浸式的阅读体验。）</p>
                                    <p>Nam quis nulla. Integer malesuada. In in enim a arcu imperdiet malesuada. Sed vel lectus. Donec odio urna, tempus molestie, porttitor ut, iaculis quis, sem. Phasellus rhoncus. Aenean id metus id velit ullamcorper pulvinar. Vestibulum fermentum tortor id mi. Pellentesque ipsum. Nulla non arcu lacinia neque faucibus fringilla.</p>
                                </div>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
                        <Inbox className="w-16 h-16 mb-4 text-gray-300" />
                        <p>在左侧选择一篇文章开始策展</p>
                    </div>
                )}
            </div>
        </div>
    );
}

// --- 页面 4：简报构建器 ---
function BuilderView({ items, onRemove }) {
    return (
        <div className="flex h-full w-full bg-gray-100">
            {/* 左侧：文章大纲与拖拽 */}
            <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
                <div className="p-4 border-b border-gray-200">
                    <h2 className="font-bold flex items-center gap-2">
                        <FileText className="w-5 h-5 text-indigo-600" />
                        本期内容 ({items.length})
                    </h2>
                </div>
                <div className="flex-1 overflow-y-auto p-2 space-y-2">
                    {items.length === 0 ? (
                        <p className="text-xs text-gray-500 text-center mt-4">还没添加任何文章<br />去「信息策展」里找找吧</p>
                    ) : (
                        items.map((item, index) => (
                            <div key={item.id} className="bg-gray-50 p-2 rounded border border-gray-200 text-sm cursor-grab flex items-start gap-2 group">
                                <div className="text-gray-400 mt-0.5">::{/* Drag handle mockup */}</div>
                                <div className="flex-1 line-clamp-2 text-gray-700 text-xs font-medium">
                                    {index + 1}. {item.title}
                                </div>
                                <button onClick={() => onRemove(item.id)} className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <XCircle className="w-4 h-4" />
                                </button>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* 中间：编辑器 */}
            <div className="flex-1 overflow-y-auto p-8 flex justify-center">
                <div className="w-full max-w-2xl bg-white shadow-lg rounded-t-lg min-h-[800px] flex flex-col">
                    {/* 简报头部区 */}
                    <div className="p-8 border-b border-gray-100">
                        <input
                            type="text"
                            defaultValue="FeedCraft Weekly - 2024年第42期"
                            className="text-2xl font-bold w-full border-none outline-none text-center text-gray-900 mb-2"
                        />
                        <p className="text-center text-gray-500 text-sm">2024年10月24日 发布</p>
                    </div>

                    {/* 卷首语编辑区 */}
                    <div className="p-8 pb-4">
                        <label className="block text-xs font-bold text-gray-400 uppercase mb-2">卷首语 (可编辑)</label>
                        <textarea
                            className="w-full min-h-[100px] border border-gray-200 rounded-lg p-4 text-gray-700 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-none bg-gray-50"
                            defaultValue="大家好，这是本周的信息汇总。本周 AI 领域非常热闹，尤其是关于下一代模型的讨论。另外还有几个不错的开源工具推荐给大家..."
                        />
                    </div>

                    {/* 策展文章区块 */}
                    <div className="p-8 pt-0 space-y-8">
                        <label className="block text-xs font-bold text-gray-400 uppercase mb-4 border-b pb-2">精选文章</label>

                        {items.length === 0 ? (
                            <div className="text-center py-12 text-gray-400 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                                文章区块为空，请从左侧添加
                            </div>
                        ) : (
                            items.map(item => (
                                <div key={item.id} className="group relative">
                                    {/* 编辑模式下的控制按钮模拟 */}
                                    <div className="absolute -left-12 top-0 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="p-1.5 bg-white border shadow-sm rounded text-gray-500 hover:text-indigo-600"><Wand2 className="w-3.5 h-3.5" /></button>
                                    </div>

                                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                                        <a href="#" className="hover:text-indigo-600 transition-colors">{item.title} ↗</a>
                                    </h3>
                                    <p className="text-sm font-medium text-indigo-600 mb-3">来源: {item.source}</p>
                                    {/* 这里展示 AI 摘要或人工编辑的内容 */}
                                    <textarea
                                        className="w-full text-gray-600 leading-relaxed border-none outline-none resize-none bg-transparent"
                                        rows={4}
                                        defaultValue={item.summary}
                                    />
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>

            {/* 右侧：发布面板 */}
            <div className="w-72 bg-white border-l border-gray-200 flex flex-col">
                <div className="p-4 border-b border-gray-200">
                    <h2 className="font-bold">导出与分发</h2>
                </div>

                <div className="p-6 space-y-6">
                    <div>
                        <h3 className="text-sm font-semibold text-gray-700 mb-3">主题模板</h3>
                        <div className="grid grid-cols-2 gap-2">
                            <button className="border-2 border-indigo-600 bg-indigo-50 text-indigo-700 rounded-md py-2 text-sm font-medium">极简文字</button>
                            <button className="border border-gray-200 hover:bg-gray-50 rounded-md py-2 text-sm font-medium text-gray-600">图片卡片</button>
                            <button className="border border-gray-200 hover:bg-gray-50 rounded-md py-2 text-sm font-medium text-gray-600">科技周刊</button>
                        </div>
                    </div>

                    <hr className="border-gray-200" />

                    <div>
                        <h3 className="text-sm font-semibold text-gray-700 mb-3">快速导出</h3>
                        <div className="space-y-2">
                            <button className="w-full flex items-center justify-center gap-2 bg-gray-900 text-white rounded-lg py-2.5 text-sm font-medium hover:bg-gray-800 transition">
                                <FileText className="w-4 h-4" /> 复制为 Markdown
                            </button>
                            <button className="w-full flex items-center justify-center gap-2 bg-white border border-gray-300 text-gray-700 rounded-lg py-2.5 text-sm font-medium hover:bg-gray-50 transition">
                                <FileText className="w-4 h-4" /> 复制为 HTML
                            </button>
                        </div>
                    </div>

                    <hr className="border-gray-200" />

                    <div>
                        <h3 className="text-sm font-semibold text-gray-700 mb-3">第三方发布</h3>
                        <button className="w-full flex items-center justify-center gap-2 bg-[#FF6719] text-white rounded-lg py-2.5 text-sm font-medium hover:bg-orange-600 transition mb-2">
                            <Send className="w-4 h-4" /> 推送至 Substack
                        </button>
                        <button className="w-full flex items-center justify-center gap-2 bg-[#00e676] text-white rounded-lg py-2.5 text-sm font-medium hover:bg-green-500 transition">
                            <Send className="w-4 h-4" /> 发送至竹白
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}