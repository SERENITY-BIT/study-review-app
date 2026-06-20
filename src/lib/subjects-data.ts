import { Subject } from "@/types";

interface RawChapter { title: string; description: string; video_query: string; sections?: string[] }

function buildChapters(subjectId: string, chapters: RawChapter[]) {
  return chapters.map((ch, i) => ({
    id: subjectId + "-ch" + (i + 1),
    subject_id: subjectId,
    title: ch.title,
    description: ch.description,
    sort_order: i + 1,
    video_url: null,
    video_platform: null,
    video_status: "checking" as const,
    video_checked_at: null,
    video_query: ch.video_query, sections: ch.sections || [],
  }));
}

export interface ChapterWithQuery {
  id: string;
  subject_id: string;
  title: string;
  description: string;
  sort_order: number;
  video_url: string | null;
  video_platform: string | null;
  video_status: "active" | "broken" | "checking";
  video_checked_at: string | null;
  video_query: string;
sections: string[];
}

export const SUBJECTS_GRADE7: Subject[] = [
  { id: "chinese7", name: "语文", icon: "📖", grade_level: "junior", grade: "初一", semester: 1, description: "包括古诗文、现代文阅读、作文训练", sort_order: 1 },
  { id: "math7", name: "数学", icon: "🔢", grade_level: "junior", grade: "初一", semester: 1, description: "有理数、整式、一元一次方程、几何初步", sort_order: 2 },
  { id: "english7", name: "英语", icon: "🔤", grade_level: "junior", grade: "初一", semester: 1, description: "广州版英语教材，重点听说读写", sort_order: 3 },
  { id: "history7", name: "历史", icon: "🏛️", grade_level: "junior", grade: "初一", semester: 1, description: "中国古代史（从原始社会到魏晋南北朝）", sort_order: 4 },
  { id: "geography7", name: "地理", icon: "🌍", grade_level: "junior", grade: "初一", semester: 1, description: "地球与地图、世界地理概况", sort_order: 5 },
  { id: "biology7", name: "生物", icon: "🧬", grade_level: "junior", grade: "初一", semester: 1, description: "生物的特征、细胞、植物、动物", sort_order: 6 },
  { id: "morality7", name: "道德与法治", icon: "⚖️", grade_level: "junior", grade: "初一", semester: 1, description: "青春期的自我成长、人际交往、法律基础", sort_order: 7 },
];

export const SUBJECTS_GRADE10: Subject[] = [
  { id: "chinese10", name: "语文", icon: "📖", grade_level: "senior", grade: "高一", semester: 1, description: "必修上册+下册，古诗文、论述类文本、整本书阅读", sort_order: 1 },
  { id: "math10", name: "数学", icon: "🔢", grade_level: "senior", grade: "高一", semester: 1, description: "必修第一册+第二册，集合、函数、三角函数、向量、立体几何", sort_order: 2 },
  { id: "english10", name: "英语", icon: "🔤", grade_level: "senior", grade: "高一", semester: 1, description: "必修一至三，语法、阅读、写作综合提升", sort_order: 3 },
  { id: "physics10", name: "物理", icon: "⚡", grade_level: "senior", grade: "高一", semester: 1, description: "必修第一册+第二册，运动学、力学、牛顿定律、曲线运动", sort_order: 4 },
  { id: "chemistry10", name: "化学", icon: "🧪", grade_level: "senior", grade: "高一", semester: 1, description: "必修第一册+第二册，物质结构、化学反应、元素周期表", sort_order: 5 },
  { id: "biology10", name: "生物", icon: "🧬", grade_level: "senior", grade: "高一", semester: 1, description: "必修一+二，分子与细胞、遗传与进化", sort_order: 6 },
  { id: "history10", name: "历史", icon: "📜", grade_level: "senior", grade: "高一", semester: 1, description: "中外历史纲要上册+下册", sort_order: 7 },
  { id: "geography10", name: "地理", icon: "🌏", grade_level: "senior", grade: "高一", semester: 1, description: "必修第一册+第二册，自然地理、人文地理", sort_order: 8 },
  { id: "politics10", name: "政治", icon: "🏛️", grade_level: "senior", grade: "高一", semester: 1, description: "中国特色社会主义、经济与社会、政治与法治", sort_order: 9 },
];

export const SUBJECTS_GRADE11: Subject[] = [
  { id: "chinese11", name: "语文", icon: "📖", grade_level: "senior", grade: "高二", semester: 1, description: "选择性必修上中下册，古诗文、现代文深度阅读", sort_order: 10 },
  { id: "math11", name: "数学", icon: "🔢", grade_level: "senior", grade: "高二", semester: 1, description: "选择性必修一二三，数列、导数、解析几何、概率", sort_order: 11 },
  { id: "english11", name: "英语", icon: "🔤", grade_level: "senior", grade: "高二", semester: 1, description: "选择性必修一至四，阅读理解与写作进阶", sort_order: 12 },
  { id: "physics11", name: "物理", icon: "⚡", grade_level: "senior", grade: "高二", semester: 1, description: "选择性必修一二三，动量守恒、电场、磁场、电磁感应", sort_order: 13 },
  { id: "chemistry11", name: "化学", icon: "🧪", grade_level: "senior", grade: "高二", semester: 1, description: "选择性必修一二三，化学反应原理、物质结构、有机化学", sort_order: 14 },
  { id: "biology11", name: "生物", icon: "🧬", grade_level: "senior", grade: "高二", semester: 1, description: "选择性必修一二三，稳态与调节、生物与环境、生物技术与工程", sort_order: 15 },
  { id: "history11", name: "历史", icon: "📜", grade_level: "senior", grade: "高二", semester: 1, description: "国家制度与社会治理、经济与社会生活、文化交流与传播", sort_order: 16 },
  { id: "geography11", name: "地理", icon: "🌏", grade_level: "senior", grade: "高二", semester: 1, description: "区域发展、资源环境与国家安全", sort_order: 17 },
  { id: "politics11", name: "政治", icon: "🏛️", grade_level: "senior", grade: "高二", semester: 1, description: "当代国际政治与经济、法律与生活、逻辑与思维", sort_order: 18 },
];

export const SUBJECTS_GRADE8: Subject[] = [
  { id: "chinese8", name: "语文", icon: "📖", grade_level: "junior", grade: "初二", semester: 1, description: "包括古诗文、现代文阅读、说明文写作", sort_order: 1 },
  { id: "math8", name: "数学", icon: "🔢", grade_level: "junior", grade: "初二", semester: 1, description: "三角形、全等、轴对称、整式乘除、分式", sort_order: 2 },
  { id: "english8", name: "英语", icon: "🔤", grade_level: "junior", grade: "初二", semester: 1, description: "广州版英语教材，语法深化与阅读提升", sort_order: 3 },
  { id: "physics8", name: "物理", icon: "⚡", grade_level: "junior", grade: "初二", semester: 1, description: "声现象、光现象、透镜、质量密度", sort_order: 4 },
  { id: "history8", name: "历史", icon: "🏛️", grade_level: "junior", grade: "初二", semester: 1, description: "中国近现代史（鸦片战争到新中国成立）", sort_order: 5 },
  { id: "geography8", name: "地理", icon: "🌍", grade_level: "junior", grade: "初二", semester: 1, description: "中国地理（疆域、人口、自然环境、经济）", sort_order: 6 },
  { id: "biology8", name: "生物", icon: "🧬", grade_level: "junior", grade: "初二", semester: 1, description: "动物的运动与行为、生物的生殖与发育", sort_order: 7 },
  { id: "morality8", name: "道德与法治", icon: "⚖️", grade_level: "junior", grade: "初二", semester: 1, description: "社会生活、社会责任、法律保护", sort_order: 8 },
];

export const SUBJECTS_GRADE9: Subject[] = [
  { id: "chinese9", name: "语文", icon: "📖", grade_level: "junior", grade: "初三", semester: 1, description: "中考复习，议论文写作，名著阅读", sort_order: 1 },
  { id: "math9", name: "数学", icon: "🔢", grade_level: "junior", grade: "初三", semester: 1, description: "二次函数、旋转、圆、概率、相似、锐角三角函数", sort_order: 2 },
  { id: "english9", name: "英语", icon: "🔤", grade_level: "junior", grade: "初三", semester: 1, description: "广州版英语，中考题型训练", sort_order: 3 },
  { id: "physics9", name: "物理", icon: "⚡", grade_level: "junior", grade: "初三", semester: 1, description: "力与运动、压强、浮力、功与能、电学", sort_order: 4 },
  { id: "chemistry9", name: "化学", icon: "🧪", grade_level: "junior", grade: "初三", semester: 1, description: "物质的变化、空气、水、碳、金属、溶液", sort_order: 5 },
  { id: "history9", name: "历史", icon: "🏛️", grade_level: "junior", grade: "初三", semester: 1, description: "世界史（古代到现代）", sort_order: 6 },
  { id: "morality9", name: "道德与法治", icon: "⚖️", grade_level: "junior", grade: "初三", semester: 1, description: "国情教育、法治精神、社会责任", sort_order: 7 },
];

export const SUBJECTS_GRADE12: Subject[] = [
  { id: "chinese12", name: "语文", icon: "📖", grade_level: "senior", grade: "高三", semester: 1, description: "高考总复习，全部模块综合训练", sort_order: 1 },
  { id: "math12", name: "数学", icon: "🔢", grade_level: "senior", grade: "高三", semester: 1, description: "高考总复习，函数导数解析几何概率统计", sort_order: 2 },
  { id: "english12", name: "英语", icon: "🔤", grade_level: "senior", grade: "高三", semester: 1, description: "高考总复习，完形阅读写作综合", sort_order: 3 },
  { id: "physics12", name: "物理", icon: "⚡", grade_level: "senior", grade: "高三", semester: 1, description: "高考总复习，力学电磁学热学原子综合", sort_order: 4 },
  { id: "chemistry12", name: "化学", icon: "🧪", grade_level: "senior", grade: "高三", semester: 1, description: "高考总复习，原理结构有机综合", sort_order: 5 },
  { id: "biology12", name: "生物", icon: "🧬", grade_level: "senior", grade: "高三", semester: 1, description: "高考总复习，必修选修全模块", sort_order: 6 },
  { id: "history12", name: "历史", icon: "📜", grade_level: "senior", grade: "高三", semester: 1, description: "高考总复习，中外通史+选修", sort_order: 7 },
  { id: "geography12", name: "地理", icon: "🌏", grade_level: "senior", grade: "高三", semester: 1, description: "高考总复习，自然人文区域综合", sort_order: 8 },
  { id: "politics12", name: "政治", icon: "🏛️", grade_level: "senior", grade: "高三", semester: 1, description: "高考总复习，四本必修+三本选修", sort_order: 9 },
];

export const ALL_SUBJECTS = [...SUBJECTS_GRADE7, ...SUBJECTS_GRADE8, ...SUBJECTS_GRADE9, ...SUBJECTS_GRADE10, ...SUBJECTS_GRADE11, ...SUBJECTS_GRADE12];

export const SUBJECT_CHAPTERS: Record<string, RawChapter[]> = {
  "biology10": [
    { title: "必修一 第一章 走进细胞", description: "细胞学说、生命系统结构层次、显微镜观察", video_query: "https://search.bilibili.com/all?keyword=高一生物 走进细胞 细胞学说 显微镜", sections: ["细胞学说", "细胞的多样性与统一性", "显微镜观察"]},
    { title: "必修一 第二章 组成细胞的分子", description: "蛋白质、核酸、糖类、脂质、无机物", video_query: "https://search.bilibili.com/all?keyword=高一生物 组成细胞的分子 蛋白质 核酸", sections: ["元素和化合物", "蛋白质", "核酸", "糖类与脂质"]},
    { title: "必修一 第三章 细胞的基本结构", description: "细胞膜、细胞器、细胞核", video_query: "https://search.bilibili.com/all?keyword=高一生物 细胞结构 细胞膜 细胞器 细胞核", sections: ["细胞膜", "细胞器", "细胞核"]},
    { title: "必修一 第四章 细胞的物质输入和输出", description: "渗透作用、被动运输、主动运输", video_query: "https://search.bilibili.com/all?keyword=高一生物 物质跨膜运输 渗透 主动运输", sections: ["渗透作用", "被动运输", "主动运输"]},
    { title: "必修一 第五章 细胞的能量供应和利用", description: "酶、ATP、细胞呼吸、光合作用", video_query: "https://search.bilibili.com/all?keyword=高一生物 酶 ATP 细胞呼吸 光合作用", sections: ["酶", "ATP", "细胞呼吸", "光合作用"]},
    { title: "必修一 第六章 细胞的生命历程", description: "细胞增殖、分化、衰老、凋亡", video_query: "https://search.bilibili.com/all?keyword=高一生物 有丝分裂 细胞分化 衰老", sections: ["细胞增殖", "细胞分化", "衰老与死亡"]},
    { title: "必修二 遗传因子的发现", description: "孟德尔遗传定律、分离定律、自由组合定律", video_query: "https://search.bilibili.com/all?keyword=高一生物 孟德尔 分离定律 自由组合定律", sections: ["分离定律", "自由组合定律"] },
    { title: "必修二 基因的本质与表达", description: "DNA结构、复制、转录、翻译", video_query: "https://search.bilibili.com/all?keyword=高一生物 DNA结构 复制 转录 翻译", sections: ["DNA的结构与复制", "基因的表达"] },
  ],
  "biology11": [
    { title: "选择性必修一 人体的内环境与稳态", description: "内环境组成、稳态调节机制", video_query: "https://search.bilibili.com/all?keyword=高二生物 内环境 稳态 选择性必修", sections: ["内环境的组成", "稳态的调节机制"] },
    { title: "选择性必修一 神经调节", description: "神经系统的结构、兴奋的产生与传导", video_query: "https://search.bilibili.com/all?keyword=高二生物 神经调节 兴奋 突触", sections: ["神经系统的结构", "兴奋的产生与传导", "突触传递", "神经系统的分级调节"] },
    { title: "选择性必修一 体液调节", description: "激素调节、神经-体液调节", video_query: "https://search.bilibili.com/all?keyword=高二生物 体液调节 激素 血糖", sections: ["激素调节", "神经-体液调节", "免疫系统的组成", "特异性免疫"] },
    { title: "选择性必修一 免疫调节", description: "免疫系统、特异性免疫、免疫应用", video_query: "https://search.bilibili.com/all?keyword=高二生物 免疫调节 特异性免疫", sections: ["种群的特征", "种群数量的变化", "群落的结构", "生态系统的能量流动", "物质循环"] },
    { title: "选择性必修二 生物与环境", description: "种群的特征、群落的结构、生态系统的功能", video_query: "https://search.bilibili.com/all?keyword=高二生物 种群 群落 生态系统", sections: ["基因工程", "细胞工程", "胚胎工程", "生态工程"] },
    { title: "选择性必修三 生物技术与工程", description: "基因工程、细胞工程、发酵工程", video_query: "https://search.bilibili.com/all?keyword=高二生物 基因工程 细胞工程 发酵" },
  ],
  "biology7": [
    { title: "第一单元 生物和生物圈", description: "生物的特征、生物与环境的关系、生态系统", video_query: "https://search.bilibili.com/all?keyword=初一生物 生物的特征 生态系统", sections: ["生物的特征", "生物与环境的关系", "生态系统", "生物圈"] },
    { title: "第二单元 细胞是生命活动的基本单位", description: "显微镜使用、动植物细胞结构、细胞生活", video_query: "https://search.bilibili.com/all?keyword=初一生物 细胞结构 显微镜 动植物细胞", sections: ["显微镜的使用", "植物细胞", "动物细胞", "细胞的生活"] },
    { title: "第三单元 生物圈中的绿色植物", description: "藻类、苔藓、蕨类、种子植物", video_query: "https://search.bilibili.com/all?keyword=初一生物 绿色植物 藻类 苔藓 蕨类 种子植物", sections: ["藻类植物", "苔藓植物和蕨类植物", "种子植物", "种子的结构"] },
    { title: "第四单元 生物圈中的人", description: "人的由来、人体的营养、呼吸、血液循环", video_query: "https://search.bilibili.com/all?keyword=初一生物 人体 营养 呼吸 血液循环", sections: ["人的由来", "人体的营养", "人体的呼吸", "血液循环"] },
    { title: "第五单元 生物圈中的其他生物", description: "动物的主要类群、细菌和真菌", video_query: "https://search.bilibili.com/all?keyword=初一生物 动物类群 细菌 真菌" },
  ],
  "chemistry10": [
    { title: "必修一 第一章 物质及其变化", description: "物质的分类、离子反应、氧化还原反应", video_query: "https://search.bilibili.com/all?keyword=高一化学 物质的分类 离子反应 氧化还原反应" , sections: ["物质的分类", "离子反应", "氧化还原反应"]},
    { title: "必修一 第二章 海水中的重要元素——钠和氯", description: "钠及其化合物、氯及其化合物、物质的量", video_query: "https://search.bilibili.com/all?keyword=高一化学 钠 氯 物质的量 摩尔" , sections: ["钠及其化合物", "氯及其化合物", "物质的量"]},
    { title: "必修一 第三章 铁 金属材料", description: "铁及其化合物、合金、金属材料", video_query: "https://search.bilibili.com/all?keyword=高一化学 铁及其化合物 合金 金属材料" , sections: ["铁及其化合物", "铝及其化合物", "合金"]},
    { title: "必修一 第四章 物质结构 元素周期律", description: "原子结构、元素周期表、化学键", video_query: "https://search.bilibili.com/all?keyword=高一化学 元素周期表 原子结构 化学键" , sections: ["原子结构与周期表", "元素周期律", "化学键"]},
    { title: "必修二 第五章 化工生产中的重要非金属元素", description: "硫及其化合物、氮及其化合物", video_query: "https://search.bilibili.com/all?keyword=高一化学 硫 氮 非金属 硫酸 硝酸" , sections: ["热化学", "原电池", "化学反应速率"]},
    { title: "必修二 第六章 化学反应与能量", description: "化学能与热能、化学能与电能、化学反应速率", video_query: "https://search.bilibili.com/all?keyword=高一化学 化学能与电能 原电池 反应速率" , sections: ["硫与二氧化硫", "硫酸"]},
    { title: "必修二 第七章 有机化合物", description: "甲烷、乙烯、乙醇、乙酸、基本营养物质", video_query: "https://search.bilibili.com/all?keyword=高一化学 有机化合物 甲烷 乙烯 乙醇 乙酸" , sections: ["氨与铵盐", "硝酸"]},
  ],
  "chemistry11": [
    { title: "选择性必修一 化学反应原理", description: "反应热、盖斯定律、热化学方程式", video_query: "https://search.bilibili.com/all?keyword=高二化学 反应热 盖斯定律 选择性必修", sections: ["反应热与焓变", "热化学方程式", "盖斯定律"] },
    { title: "选择性必修一 化学反应速率与平衡", description: "化学平衡常数、勒夏特列原理、平衡移动", video_query: "https://search.bilibili.com/all?keyword=高二化学 化学平衡 平衡常数 移动", sections: ["化学反应速率", "化学平衡", "化学平衡常数", "影响平衡的因素"] },
    { title: "选择性必修一 水溶液中的离子平衡", description: "弱电解质的电离、水的离子积、pH计算、盐类水解", video_query: "https://search.bilibili.com/all?keyword=高二化学 离子平衡 水解 电离", sections: ["弱电解质的电离", "水的电离与pH", "盐类的水解", "沉淀溶解平衡"] },
    { title: "选择性必修二 物质结构与性质", description: "原子结构、分子结构、晶体结构", video_query: "https://search.bilibili.com/all?keyword=高二化学 原子结构 分子结构 晶体", sections: ["原电池", "化学电源", "电解池", "金属的腐蚀与防护"] },
    { title: "选择性必修三 有机化学基础（上）", description: "有机物的分类、命名、同分异构", video_query: "https://search.bilibili.com/all?keyword=高二化学 有机化学 分类 命名 同分异构", sections: ["原子结构模型", "核外电子排布", "元素周期律"] },
    { title: "选择性必修三 有机化学基础（下）", description: "烃的衍生物、有机合成、糖类蛋白质", video_query: "https://search.bilibili.com/all?keyword=高二化学 烃的衍生物 有机合成 糖类", sections: ["共价键与分子结构", "分子间作用力", "晶体结构与性质"] },
  ],
  "chinese10": [
    { title: "必修上册 第一单元", description: "现代诗歌与青春主题", video_query: "https://search.bilibili.com/all?keyword=高一语文 必修上册 第一单元 青春", sections: ["《沁园春·长沙》", "《立在地球边上放号》", "《百合花》"] },
    { title: "必修上册 第二单元", description: "劳动主题的新闻报道与通讯", video_query: "", sections: ["喜看稻菽千重浪", "心有一团火温暖众人心", "芣苢/插秧歌"] },
    { title: "必修上册 第三单元", description: "魏晋至唐宋诗词", video_query: "https://search.bilibili.com/all?keyword=高一语文 古诗词 魏晋 唐诗 宋词", sections: ["短歌行/归园田居", "梦游天姥吟留别/登高", "琵琶行并序", "念奴娇/永遇乐/声声慢"] },
    { title: "必修上册 第六单元", description: "议论文：劝学、师说等", video_query: "https://search.bilibili.com/all?keyword=劝学 师说 文言文 高一语文 翻译", sections: ["劝学", "师说", "反对党八股"] },
    { title: "必修上册 第七单元", description: "写景抒情散文", video_query: "https://search.bilibili.com/all?keyword=故都的秋 荷塘月色 赤壁赋 高一语文", sections: ["子路曾皙冉有公西华侍坐", "齐桓晋文之事", "庖丁解牛", "烛之武退秦师/鸿门宴"] },
    { title: "必修下册 古诗词诵读", description: "《子路曾皙冉有公西华侍坐》《齐桓晋文之事》《庖丁解牛》《鸿门宴》", video_query: "https://search.bilibili.com/all?keyword=子路曾皙冉有公西华侍坐 齐桓晋文之事 鸿门宴 讲解", sections: ["窦娥冤", "雷雨", "哈姆莱特"] },
  ],
  "chinese11": [
    { title: "选择性必修上册 第一单元", description: "新闻报道与时代精神", video_query: "https://search.bilibili.com/all?keyword=高二语文 选择性必修上册 第一单元", sections: ["中国人民站起来了", "长征胜利万岁", "大战中的插曲"] },
    { title: "选择性必修上册 第二单元", description: "《论语》《孟子》《老子》《庄子》《墨子》选读", video_query: "https://search.bilibili.com/all?keyword=高二语文 先秦诸子 论语 孟子 庄子", sections: ["《论语》选读", "《老子》四章", "兼爱"] },
    { title: "选择性必修中册 古诗词", description: "高中古诗词深度赏析", video_query: "https://search.bilibili.com/all?keyword=高二语文 唐诗 宋词 赏析 选择性必修", sections: ["大卫·科波菲尔", "复活", "老人与海"] },
    { title: "选择性必修中册 现代文学", description: "鲁迅、沈从文、老舍等名家作品", video_query: "https://search.bilibili.com/all?keyword=高二语文 现代文学 鲁迅 选择性必修", sections: ["阿Q正传", "边城", "大堰河——我的保姆", "再别康桥"] },
    { title: "选择性必修下册 古代散文", description: "《陈情表》《项脊轩志》《兰亭集序》《归去来兮辞》", video_query: "https://search.bilibili.com/all?keyword=高二语文 古代散文 陈情表 兰亭集序 归去来兮辞" },
    { title: "选择性必修下册 外国文学", description: "莎士比亚、契诃夫、卡夫卡等外国文学选读", video_query: "https://search.bilibili.com/all?keyword=高二语文 外国文学 莎士比亚 契诃夫" },
  ],
  "chinese7": [
    { title: "第一单元", description: "感受四季变换，学习描写景物的方法", video_query: "https://search.bilibili.com/all?keyword=初一语文 第一单元 四时之景 讲解" , sections: ["春（朱自清）", "济南的冬天（老舍）", "雨的四季（刘湛秋）", "古代诗歌四首"]},
    { title: "第二单元", description: "感受亲情，学习通过细节描写表达情感", video_query: "https://search.bilibili.com/all?keyword=初一语文 第二单元 至爱亲情" , sections: ["秋天的怀念（史铁生）", "散步（莫怀戚）", "散文诗二首", "《世说新语》二则"]},
    { title: "第三单元", description: "探讨学习的意义和方法", video_query: "https://search.bilibili.com/all?keyword=初一语文 第三单元 学习之美" , sections: ["从百草园到三味书屋", "再塑生命的人", "《论语》十二章"]},
    { title: "第四单元", description: "思考人生价值，学习议论性文章", video_query: "" , sections: ["纪念白求恩", "植树的牧羊人", "走一步再走一步", "诫子书"]},
    { title: "第五单元", description: "观察动物世界，学习说明文", video_query: "" , sections: ["猫（郑振铎）", "动物笑谈", "狼（蒲松龄）"]},
    { title: "第六单元", description: "发挥想象力，学习童话和寓言", video_query: "" , sections: ["皇帝的新装", "天上的街市", "女娲造人", "寓言四则"]},
  ],
  "english10": [
    { title: "必修一 Unit 1 Teenage Life", description: "青少年生活话题，定语从句", video_query: "https://search.bilibili.com/all?keyword=高一英语 必修一 Unit1 Teenage Life 定语从句", sections: ["Reading: The Freshman Challenge", "Grammar: Noun phrases", "Writing: A letter of advice"] },
    { title: "必修一 Unit 2 Travelling Around", description: "旅游话题，现在进行时表将来", video_query: "https://search.bilibili.com/all?keyword=高一英语 必修一 Unit2 Travelling Around", sections: ["Reading: Travel Peru", "Grammar: Present continuous for future", "Writing: A travel plan"] },
    { title: "必修一 Unit 3 Sports and Fitness", description: "运动健康话题，比较级", video_query: "https://search.bilibili.com/all?keyword=高一英语 必修一 Unit3 Sports Fitness", sections: ["Reading: Living Legends", "Grammar: Tag questions", "Writing: A wellness page"] },
    { title: "必修一 Unit 4 Natural Disasters", description: "自然灾害话题，非限制性定语从句", video_query: "https://search.bilibili.com/all?keyword=高一英语 必修一 Unit4 Natural Disasters", sections: ["Reading: The Night the Earth", "Grammar: Restrictive relative clauses", "Writing: Summary"] },
    { title: "必修一 Unit 5 Languages Around the World", description: "语言话题，关系副词引导定语从句", video_query: "https://search.bilibili.com/all?keyword=高一英语 必修一 Unit5 Languages", sections: ["Reading: The Chinese Writing System", "Grammar: Non-restrictive relative clauses", "Writing: Blog"] },
    { title: "必修二 Unit 1 Cultural Heritage", description: "文化遗产话题，非谓语动词入门", video_query: "https://search.bilibili.com/all?keyword=高一英语 必修二 Cultural Heritage", sections: ["Reading: From Problems to Solutions", "Grammar: Passive voice", "Writing: News report"] },
    { title: "必修二 Unit 2 Wildlife Protection", description: "野生动物保护，被动语态", video_query: "https://search.bilibili.com/all?keyword=高一英语 必修二 Wildlife Protection 被动语态", sections: ["Reading: A Day in the Clouds", "Grammar: Present continuous passive", "Writing: Poster"] },
  ],
  "english11": [
    { title: "选择性必修一 Unit 1 People of Achievement", description: "杰出人物话题，复习定语从句", video_query: "https://search.bilibili.com/all?keyword=高二英语 选择性必修一 Unit1 People Achievement", sections: ["Reading: Tu Youyou", "Grammar: Non-finite verbs", "Writing"] },
    { title: "选择性必修一 Unit 2 Looking into the Future", description: "未来科技话题，将来时态复习", video_query: "https://search.bilibili.com/all?keyword=高二英语 选择性必修一 Unit2 Future", sections: ["Reading: Smart Homes", "Grammar: Future continuous", "Prediction"] },
    { title: "选择性必修一 Unit 3 Fascinating Parks", description: "国家公园话题，非谓语动词", video_query: "https://search.bilibili.com/all?keyword=高二英语 选择性必修一 Unit3 Parks", sections: ["Reading: Sarek Park", "Grammar: -ing form", "Description"] },
    { title: "选择性必修一 Unit 4 Body Language", description: "身体语言话题，动词ing形式", video_query: "https://search.bilibili.com/all?keyword=高二英语 选择性必修一 Unit4 Body Language", sections: ["Reading: Body Language", "Grammar: -ed form", "Analysis"] },
    { title: "选择性必修二 Unit 1 Science and Scientists", description: "科学家话题，主语从句", video_query: "https://search.bilibili.com/all?keyword=高二英语 选择性必修二 Unit1 Science", sections: ["Reading: A Pioneer", "Grammar: Subject clauses", "Biography"] },
    { title: "选择性必修二 Unit 2 Bridging Cultures", description: "文化交流话题，表语从句", video_query: "https://search.bilibili.com/all?keyword=高二英语 选择性必修二 Unit2 Culture" },
    { title: "选择性必修二 Unit 3 Food and Culture", description: "饮食文化话题，同位语从句", video_query: "https://search.bilibili.com/all?keyword=高二英语 选择性必修二 Unit3 Food Culture" },
    { title: "选择性必修三 Unit 1 Art", description: "艺术话题，被动语态进阶", video_query: "https://search.bilibili.com/all?keyword=高二英语 选择性必修三 Unit1 Art" },
  ],
  "english7": [
    { title: "Unit 1 Making friends", description: "介绍自己、问候、数字与字母（广州版）", video_query: "https://search.bilibili.com/all?keyword=广州版 初一英语 沪教牛津 Unit1 Making friends" , sections: ["Greetings & Introductions", "Wh-questions", "Personal Information"]},
    { title: "Unit 2 Daily life", description: "日常生活，时间表达，一般现在时", video_query: "https://search.bilibili.com/all?keyword=广州版 初一英语 沪教牛津 Unit2 Daily life" , sections: ["Daily Routines", "Present Simple Tense", "Adverbs of Frequency"]},
    { title: "Unit 3 The Earth", description: "环保主题，现在进行时", video_query: "https://search.bilibili.com/all?keyword=广州版 初一英语 沪教牛津 Unit3 The Earth" , sections: ["Protect the Earth", "There be Structure", "Countable & Uncountable Nouns"]},
    { title: "Unit 4 Seasons", description: "四季主题，形容词比较级", video_query: "https://search.bilibili.com/all?keyword=广州版 初一英语 沪教牛津 Unit4 Seasons" , sections: ["The Four Seasons", "Adjectives", "Comparative Forms"]},
    { title: "Unit 5 Visiting the Moon", description: "太空主题，一般将来时", video_query: "https://search.bilibili.com/all?keyword=广州版 初一英语 沪教牛津 Unit5 Visiting the Moon" , sections: ["Space Travel", "Future Tense: will/be going to", "Writing a Diary"]},
    { title: "Unit 6 Travelling around Asia", description: "旅游主题，一般过去时", video_query: "https://search.bilibili.com/all?keyword=广州版 初一英语 沪教牛津 Unit6 Travelling Asia" , sections: ["Travelling in Asia", "Prepositions of Place", "If-conditionals"]},
    { title: "Unit 7 School clubs", description: "社团主题，情态动词", video_query: "https://search.bilibili.com/all?keyword=广州版 初一英语 沪教牛津 Unit7 School clubs" },
    { title: "Unit 8 Collecting things", description: "收藏主题，现在完成时入门", video_query: "https://search.bilibili.com/all?keyword=广州版 初一英语 沪教牛津 Unit8 Collecting" },
  ],
  "geography10": [
    { title: "必修一 第一章 宇宙中的地球", description: "地球的宇宙环境、太阳对地球的影响、地球的历史与圈层", video_query: "https://search.bilibili.com/all?keyword=高一地理 宇宙中的地球 太阳系 地球圈层", sections: ["地球在宇宙中", "太阳对地球的影响", "地球的历史", "地球的圈层结构"] },
    { title: "必修一 第二章 地球上的大气", description: "大气的组成和垂直分层、大气受热过程、热力环流", video_query: "https://search.bilibili.com/all?keyword=高一地理 大气 热力环流 大气受热", sections: ["大气的组成与垂直分层", "大气的受热过程", "大气运动", "天气系统"] },
    { title: "必修一 第三章 地球上的水", description: "水循环、海水的性质、海水的运动", video_query: "https://search.bilibili.com/all?keyword=高一地理 水循环 海水性质 洋流", sections: ["水循环", "海水的性质", "海水的运动"] },
    { title: "必修一 第四章 地貌", description: "常见地貌类型、地貌观察", video_query: "https://search.bilibili.com/all?keyword=高一地理 地貌类型 河流地貌 风沙地貌", sections: ["内力作用与地貌", "外力作用与地貌", "常见地貌类型"] },
    { title: "必修一 第五章 植被与土壤", description: "植被类型、土壤形成", video_query: "https://search.bilibili.com/all?keyword=高一地理 植被 土壤 自然带", sections: ["植被", "土壤"] },
    { title: "必修一 第六章 自然灾害", description: "气象灾害、地质灾害、防灾减灾", video_query: "https://search.bilibili.com/all?keyword=高一地理 自然灾害 气象 地质 防灾", sections: ["自然环境的整体性", "自然环境的地域差异性"] },
    { title: "必修二 人口与地理环境", description: "人口分布、人口迁移、环境承载力", video_query: "https://search.bilibili.com/all?keyword=高一地理 人口分布 人口迁移 环境承载力", sections: ["人口的分布", "人口迁移", "人口容量"] },
    { title: "必修二 城镇与乡村", description: "聚落、城市化、地域文化", video_query: "https://search.bilibili.com/all?keyword=高一地理 城镇 乡村 城市化 地域文化", sections: ["乡村与城镇的空间结构", "城镇化", "地域文化与城乡景观"] },
    { title: "必修二 产业区位与交通", description: "农业区位、工业区位、服务业、交通运输", video_query: "https://search.bilibili.com/all?keyword=高一地理 农业区位 工业区位 交通运输", sections: ["农业区位因素", "工业区位因素", "服务业区位因素"] },
  ],
  "geography11": [
    { title: "选择性必修一 地球运动", description: "自转与公转、昼夜长短、正午太阳高度", video_query: "https://search.bilibili.com/all?keyword=高二地理 地球自转 公转 昼夜", sections: ["区域的概念与类型", "区域的整体性与差异性"] },
    { title: "选择性必修一 大气的运动", description: "气压带风带、季风环流、天气系统", video_query: "https://search.bilibili.com/all?keyword=高二地理 大气运动 气压带 季风", sections: ["区域发展的自然环境基础", "资源枯竭型城市的转型", "生态脆弱区的综合治理"] },
    { title: "选择性必修一 水的运动", description: "陆地水体、洋流、海-气相互作用", video_query: "https://search.bilibili.com/all?keyword=高二地理 水体 洋流 海气作用", sections: ["城市的辐射功能", "产业转移", "资源跨区域调配"] },
    { title: "选择性必修一 自然环境的整体性与差异性", description: "自然带分布规律、垂直地域分异", video_query: "https://search.bilibili.com/all?keyword=高二地理 自然环境 整体性 差异性", sections: ["中国的能源安全", "中国的粮食安全", "海洋空间资源与国家安全"] },
    { title: "选择性必修二 区域发展", description: "区域与区域差异、区域协调发展", video_query: "https://search.bilibili.com/all?keyword=高二地理 区域发展 区域差异" },
    { title: "选择性必修二 城市与产业", description: "城市的辐射功能、产业结构转型", video_query: "https://search.bilibili.com/all?keyword=高二地理 城市 产业 区域" },
    { title: "选择性必修三 资源环境与国家安全", description: "资源安全、环境安全、生态保护", video_query: "https://search.bilibili.com/all?keyword=高二地理 资源 环境 生态 安全" },
  ],
  "geography7": [
    { title: "第一章 地球与地球仪", description: "地球的形状和大小、经纬线、经纬度", video_query: "https://search.bilibili.com/all?keyword=初一地理 地球与地球仪 经纬度", sections: ["地球的形状和大小", "经线和纬线", "经纬度"] },
    { title: "第二章 地图的阅读", description: "地图三要素、等高线地形图的判读", video_query: "https://search.bilibili.com/all?keyword=初一地理 地图三要素 等高线地形图", sections: ["地图的三要素", "等高线地形图", "地形剖面图"] },
    { title: "第三章 陆地和海洋", description: "七大洲四大洋、板块构造学说", video_query: "https://search.bilibili.com/all?keyword=初一地理 七大洲四大洋 板块构造", sections: ["七大洲和四大洋", "板块构造学说"] },
    { title: "第四章 天气与气候", description: "天气与气候的区别、气温和降水的分布", video_query: "https://search.bilibili.com/all?keyword=初一地理 天气 气候 气温 降水", sections: ["天气与气候的区别", "气温的分布", "降水的分布", "世界气候类型"] },
    { title: "第五章 世界的人口与聚落", description: "世界人口分布、人种、聚落的形成", video_query: "https://search.bilibili.com/all?keyword=初一地理 世界人口 人种 聚落", sections: ["世界人口的分布", "世界的人种", "世界的语言和宗教", "聚落的形成与发展"] },
  ],
  "history10": [
    { title: "中外历史纲要（上）第一单元", description: "中华文明起源、夏商周、秦统一、汉武帝", video_query: "https://search.bilibili.com/all?keyword=高一历史 中华文明的起源 夏商周 秦汉", sections: ["中华文明的起源", "夏商周的更替"] },
    { title: "中外历史纲要（上）第二单元", description: "三国两晋南北朝民族交融、隋唐繁荣", video_query: "https://search.bilibili.com/all?keyword=高一历史 三国两晋南北朝 隋唐 民族交融", sections: ["秦的统一与灭亡", "西汉与东汉"] },
    { title: "中外历史纲要（上）第三单元", description: "宋朝的建立、辽夏金元、经济重心南移", video_query: "https://search.bilibili.com/all?keyword=高一历史 辽宋夏金元 经济重心南移", sections: ["三国鼎立与西晋统一", "东晋与南北朝"] },
    { title: "中外历史纲要（上）第四单元", description: "明朝制度、清朝疆域、闭关锁国", video_query: "https://search.bilibili.com/all?keyword=高一历史 明清时期 版图 闭关锁国", sections: ["隋朝的统一与灭亡", "唐朝的繁荣与衰亡"] },
    { title: "中外历史纲要（上）第五至十单元", description: "鸦片战争、近代化探索、抗日战争、新中国成立", video_query: "https://search.bilibili.com/all?keyword=中国近代史 鸦片战争 辛亥革命 抗日战争 新中国", sections: ["北宋的建立与统治", "辽夏金与两宋", "经济重心南移"] },
    { title: "中外历史纲要（下）世界史", description: "古代文明、资本主义、两次大战、当代世界", video_query: "https://search.bilibili.com/all?keyword=高一历史 世界史 古代文明 资本主义 世界大战", sections: ["明朝的建立与统治", "清朝前中期的统治"] },
  ],
  "history11": [
    { title: "选择性必修一 国家制度", description: "中国古代政治制度演变、西方政治制度", video_query: "https://search.bilibili.com/all?keyword=高二历史 中国古代政治制度 选择性必修", sections: ["中国古代政治制度的演变", "西方政治制度的演变"] },
    { title: "选择性必修一 官员选拔与管理", description: "科举制度、西方文官制度", video_query: "https://search.bilibili.com/all?keyword=高二历史 科举制度 文官制度", sections: ["中国古代的选官制度", "西方的文官制度"] },
    { title: "选择性必修一 法律与教化", description: "中国法制史、西方法律、当代法治", video_query: "https://search.bilibili.com/all?keyword=高二历史 法律 教化 法制史", sections: ["中国古代法律与教化", "西方的法律与教化"] },
    { title: "选择性必修二 经济社会生活", description: "农业革命、工业革命、经济全球化", video_query: "https://search.bilibili.com/all?keyword=高二历史 经济与社会生活 农业革命 工业革命", sections: ["古代的农业生产", "工业革命与工厂制度", "现代科技"] },
    { title: "选择性必修二 交通与社会变迁", description: "古代交通、近代交通革命", video_query: "https://search.bilibili.com/all?keyword=高二历史 交通 社会变迁", sections: ["古代的商路贸易", "新航路开辟后的贸易", "20世纪以来的贸易"] },
    { title: "选择性必修三 文化交流", description: "中华文化对世界的影响、中外文化交流", video_query: "https://search.bilibili.com/all?keyword=高二历史 文化交流 中华文化 传播", sections: ["古代的人口迁移与文化交融", "殖民扩张与美洲文化", "现代移民与文化"] },
  ],
  "history7": [
    { title: "第一单元 史前时期", description: "中国早期人类、原始农耕生活", video_query: "", sections: ["中国早期人类的代表——北京人", "原始农耕生活", "远古的传说"] },
    { title: "第二单元 夏商周时期", description: "早期国家的产生与社会变革", video_query: "https://search.bilibili.com/all?keyword=初一历史 夏商周 西周 春秋战国", sections: ["夏商周的更替", "青铜器与甲骨文", "春秋战国时期的百家争鸣"] },
    { title: "第三单元 秦汉时期", description: "统一多民族国家的建立和巩固", video_query: "https://search.bilibili.com/all?keyword=初一历史 秦朝 汉朝 统一 巩固", sections: ["秦统一中国", "秦末农民起义", "汉武帝巩固大一统王朝", "丝绸之路"] },
    { title: "第四单元 三国两晋南北朝时期", description: "政权分立与民族交融", video_query: "", sections: ["三国鼎立", "两晋与南朝", "北魏政治与北方民族大交融", "魏晋南北朝的科技与文化"] },
  ],
  "math10": [
    { title: "必修一 第一章 集合与常用逻辑用语", description: "集合的概念与运算、充分必要条件", video_query: "https://search.bilibili.com/all?keyword=高一数学 集合 概念 运算 子集 交集 并集" , sections: ["集合的概念", "集合间的基本关系", "集合的基本运算", "充分条件与必要条件"]},
    { title: "必修一 第二章 一元二次函数、方程和不等式", description: "等式性质、不等式性质、基本不等式", video_query: "https://search.bilibili.com/all?keyword=高一数学 基本不等式 一元二次不等式 解法" , sections: ["等式与不等式性质", "基本不等式", "二次函数与一元二次方程", "一元二次不等式"]},
    { title: "必修一 第三章 函数的概念与性质", description: "函数定义域值域、单调性、奇偶性、幂函数", video_query: "https://search.bilibili.com/all?keyword=高一数学 函数 定义域 值域 单调性 奇偶性" , sections: ["函数的概念", "函数的单调性", "函数的奇偶性"]},
    { title: "必修一 第四章 指数函数与对数函数", description: "指数运算、指数函数、对数运算、对数函数、函数应用", video_query: "https://search.bilibili.com/all?keyword=高一数学 指数函数 对数函数 图像 性质" , sections: ["指数与指数幂", "指数函数", "对数与对数运算", "对数函数"]},
    { title: "必修一 第五章 三角函数", description: "任意角与弧度制、三角函数的图像与性质", video_query: "https://search.bilibili.com/all?keyword=高一数学 三角函数 图像 性质 诱导公式" , sections: ["任意角和弧度制", "三角函数的概念", "诱导公式", "三角函数的图像与性质"]},
    { title: "必修二 第六章 平面向量及其应用", description: "向量概念、线性运算、数量积、余弦定理正弦定理", video_query: "https://search.bilibili.com/all?keyword=高一数学 平面向量 线性运算 数量积" , sections: ["向量的概念与运算", "向量的数量积", "向量在几何中的应用"]},
    { title: "必修二 第七章 复数", description: "复数的概念、四则运算", video_query: "https://search.bilibili.com/all?keyword=高一数学 复数 概念 四则运算" , sections: ["复数的概念", "复数的四则运算"]},
    { title: "必修二 第八章 立体几何初步", description: "空间几何体、点线面位置关系、平行与垂直", video_query: "https://search.bilibili.com/all?keyword=高一数学 立体几何 空间几何体 平行 垂直" , sections: ["空间中的点线面", "平行关系", "垂直关系"]},
    { title: "必修二 第九章 统计", description: "抽样方法、用样本估计总体", video_query: "https://search.bilibili.com/all?keyword=高一数学 统计 抽样 样本估计总体" },
    { title: "必修二 第十章 概率", description: "随机事件、古典概型、独立事件", video_query: "https://search.bilibili.com/all?keyword=高一数学 概率 古典概型 随机事件" },
  ],
  "math11": [
    { title: "选择性必修一 第一章 空间向量与立体几何", description: "空间向量运算、向量法解立体几何", video_query: "https://search.bilibili.com/all?keyword=高二数学 空间向量 立体几何 选择性必修", sections: ["数列的概念", "等差数列", "等比数列"] },
    { title: "选择性必修一 第二章 直线和圆的方程", description: "直线方程、圆的方程、直线与圆的位置关系", video_query: "https://search.bilibili.com/all?keyword=高二数学 直线方程 圆的方程 选择性必修", sections: ["导数的概念", "导数的运算", "导数研究函数"] },
    { title: "选择性必修一 第三章 圆锥曲线的方程", description: "椭圆、双曲线、抛物线", video_query: "https://search.bilibili.com/all?keyword=高二数学 椭圆 双曲线 抛物线 圆锥曲线", sections: ["分类加法与分步乘法", "排列与组合", "二项式定理"] },
    { title: "选择性必修二 第四章 数列", description: "等差数列、等比数列、数列求和", video_query: "https://search.bilibili.com/all?keyword=高二数学 数列 等差数列 等比数列 求和", sections: ["随机变量", "二项分布", "正态分布"] },
    { title: "选择性必修二 第五章 一元函数的导数", description: "导数概念、求导法则、导数应用", video_query: "https://search.bilibili.com/all?keyword=高二数学 导数 求导 单调性 极值", sections: ["直线与方程", "圆与方程", "椭圆", "双曲线", "抛物线"] },
    { title: "选择性必修三 第六章 计数原理", description: "分类加法计数、分步乘法计数、排列组合", video_query: "https://search.bilibili.com/all?keyword=高二数学 排列组合 计数原理 二项式" },
    { title: "选择性必修三 第七章 随机变量及其分布", description: "条件概率、离散型随机变量、正态分布", video_query: "https://search.bilibili.com/all?keyword=高二数学 随机变量 正态分布 二项分布" },
    { title: "选择性必修三 第八章 成对数据的统计分析", description: "回归分析、独立性检验", video_query: "https://search.bilibili.com/all?keyword=高二数学 回归分析 独立性检验" },
  ],
  "math7": [
    { title: "第一章 有理数", description: "正负数、数轴、相反数、绝对值、有理数运算", video_query: "https://search.bilibili.com/all?keyword=初一数学 有理数 正负数 数轴 绝对值" , sections: ["正数和负数", "数轴", "相反数与绝对值", "有理数的加减法", "有理数的乘除法", "有理数的乘方"]},
    { title: "第二章 整式的加减", description: "代数式、整式概念、合并同类项、去括号", video_query: "https://search.bilibili.com/all?keyword=初一数学 整式的加减 合并同类项" , sections: ["代数式与整式的概念", "合并同类项", "去括号与添括号", "整式的加减运算"]},
    { title: "第三章 一元一次方程", description: "方程的定义、解方程、应用题", video_query: "https://search.bilibili.com/all?keyword=初一数学 一元一次方程 解法 应用题" , sections: ["方程与等式的性质", "解一元一次方程（移项合并）", "解一元一次方程（去括号去分母）", "实际问题与一元一次方程"]},
    { title: "第四章 几何图形初步", description: "立体图形、平面图形、线段、角", video_query: "https://search.bilibili.com/all?keyword=初一数学 几何图形初步 线段 角" , sections: ["立体图形与平面图形", "直线、射线、线段", "角的概念和度量", "角的比较与运算", "余角与补角"]},
    { title: "第五章 相交线与平行线", description: "对顶角、邻补角、平行线的判定和性质", video_query: "https://search.bilibili.com/all?keyword=初一数学 相交线与平行线 判定 性质" , sections: ["相交线", "平行线的判定", "平行线的性质"]},
    { title: "第六章 实数", description: "平方根、立方根、实数的概念", video_query: "https://search.bilibili.com/all?keyword=初一数学 实数 平方根 立方根" , sections: ["平方根", "立方根", "实数"]},
    { title: "第七章 平面直角坐标系", description: "坐标表示位置、坐标表示平移", video_query: "https://search.bilibili.com/all?keyword=初一数学 平面直角坐标系" , sections: ["平面直角坐标系", "坐标表示平移"]},
    { title: "第八章 二元一次方程组", description: "代入消元法、加减消元法、应用题", video_query: "https://search.bilibili.com/all?keyword=初一数学 二元一次方程组 代入消元 加减消元" , sections: ["二元一次方程", "代入消元法", "加减消元法", "列方程组解应用题"]},
  ],
  "morality7": [
    { title: "第一单元 成长的节拍", description: "中学时代、认识自己、做更好的自己", video_query: "https://search.bilibili.com/all?keyword=初一道德与法治 成长的节拍 认识自己", sections: ["中学时代", "认识自己", "做更好的自己"] },
    { title: "第二单元 友谊的天空", description: "友谊的力量、交友的智慧、网络交友", video_query: "https://search.bilibili.com/all?keyword=初一道德与法治 友谊的天空 交友", sections: ["友谊的力量", "交友的智慧", "网络交友"] },
    { title: "第三单元 师长情谊", description: "师生关系、亲情之爱、孝亲敬长", video_query: "https://search.bilibili.com/all?keyword=初一道德与法治 师长情谊 师生 亲情", sections: ["师生之间", "亲情之爱"] },
    { title: "第四单元 生命的思考", description: "探问生命、珍视生命、绽放生命之花", video_query: "https://search.bilibili.com/all?keyword=初一道德与法治 生命的思考 珍爱生命", sections: ["探问生命", "珍视生命", "绽放生命之花"] },
  ],
  "physics10": [
    { title: "必修一 第一章 运动的描述", description: "质点、参考系、位移、速度、加速度", video_query: "https://search.bilibili.com/all?keyword=高一物理 运动的描述 质点 位移 加速度" , sections: ["质点与参考系", "时间和位移", "速度", "加速度"]},
    { title: "必修一 第二章 匀变速直线运动的研究", description: "匀变速规律、自由落体、实验探究", video_query: "https://search.bilibili.com/all?keyword=高一物理 匀变速直线运动 自由落体 公式" , sections: ["匀变速的v-t关系", "匀变速的x-t关系", "自由落体运动"]},
    { title: "必修一 第三章 相互作用——力", description: "重力、弹力、摩擦力、力的合成与分解", video_query: "https://search.bilibili.com/all?keyword=高一物理 相互作用 重力 弹力 摩擦力 力的合成" , sections: ["重力与重心", "弹力（胡克定律）", "摩擦力", "力的合成与分解", "共点力平衡"]},
    { title: "必修一 第四章 运动和力的关系", description: "牛顿第一定律、牛顿第二定律、牛顿第三定律", video_query: "https://search.bilibili.com/all?keyword=高一物理 牛顿第一定律 牛顿第二定律 应用" , sections: ["牛顿第一定律", "牛顿第二定律", "牛顿第三定律", "应用"]},
    { title: "必修二 第五章 抛体运动", description: "运动的合成与分解、平抛运动", video_query: "https://search.bilibili.com/all?keyword=高一物理 抛体运动 平抛 运动的合成与分解" , sections: ["运动的合成与分解", "平抛运动"]},
    { title: "必修二 第六章 圆周运动", description: "向心力、向心加速度、生活中的圆周运动", video_query: "https://search.bilibili.com/all?keyword=高一物理 圆周运动 向心力 向心加速度" , sections: ["圆周运动概念", "向心力与向心加速度"]},
    { title: "必修二 第七章 万有引力与宇宙航行", description: "行星运动、万有引力定律、宇宙速度", video_query: "https://search.bilibili.com/all?keyword=高一物理 万有引力 宇宙速度 卫星" , sections: ["开普勒三定律", "万有引力定律", "宇宙速度"]},
    { title: "必修二 第八章 机械能守恒定律", description: "功与功率、动能定理、机械能守恒", video_query: "https://search.bilibili.com/all?keyword=高一物理 机械能守恒 动能定理 功 功率" , sections: ["功与功率", "动能与动能定理", "机械能守恒定律"]},
  ],
  "physics11": [
    { title: "选择性必修一 第一章 动量守恒定律", description: "动量、冲量、动量定理、碰撞", video_query: "https://search.bilibili.com/all?keyword=高二物理 动量守恒 碰撞 选择性必修", sections: ["动量与冲量", "动量定理", "动量守恒定律", "碰撞"] },
    { title: "选择性必修一 第二章 机械振动", description: "简谐运动、单摆、阻尼振动", video_query: "https://search.bilibili.com/all?keyword=高二物理 简谐运动 单摆 振动", sections: ["简谐运动", "单摆", "受迫振动与共振"] },
    { title: "选择性必修一 第三章 机械波", description: "波的传播、干涉、衍射、多普勒效应", video_query: "https://search.bilibili.com/all?keyword=高二物理 机械波 干涉 衍射", sections: ["机械波", "波的图像", "波的干涉与衍射", "多普勒效应"] },
    { title: "选择性必修一 第四章 光", description: "光的折射、全反射、光的干涉衍射", video_query: "https://search.bilibili.com/all?keyword=高二物理 光的折射 全反射 干涉", sections: ["光的折射与全反射", "光的干涉", "光的衍射与偏振"] },
    { title: "选择性必修二 电磁感应", description: "楞次定律、法拉第电磁感应定律、自感", video_query: "https://search.bilibili.com/all?keyword=高二物理 电磁感应 楞次定律", sections: ["电磁感应现象", "法拉第电磁感应定律", "楞次定律", "涡流"] },
    { title: "选择性必修二 交变电流", description: "交变电流的产生、变压器、远距离输电", video_query: "https://search.bilibili.com/all?keyword=高二物理 交变电流 变压器 输电", sections: ["交变电流的产生与描述", "电感与电容", "变压器", "远距离输电"] },
    { title: "选择性必修三 热学", description: "分子动理论、气体定律、热力学定律", video_query: "https://search.bilibili.com/all?keyword=高二物理 分子动理论 气体 热力学", sections: ["分子动理论", "气体实验定律", "理想气体状态方程", "热力学定律"] },
    { title: "选择性必修三 原子物理", description: "原子结构、波粒二象性、原子核", video_query: "https://search.bilibili.com/all?keyword=高二物理 原子结构 波粒二象性 原子核", sections: ["原子结构", "放射性", "核反应", "核能"] },
  ],
  "politics10": [
    { title: "必修一 中国特色社会主义", description: "社会主义从空想到科学、中国特色社会主义的创立", video_query: "https://search.bilibili.com/all?keyword=高一政治 中国特色社会主义 社会主义发展", sections: ["社会主义从空想到科学", "只有社会主义才能救中国", "中国特色社会主义", "新时代思想"] },
    { title: "必修二 经济与社会", description: "基本经济制度、市场经济、新发展理念", video_query: "https://search.bilibili.com/all?keyword=高一政治 经济与社会 基本经济制度 市场经济", sections: ["基本经济制度", "社会主义市场经济", "经济发展与社会进步"] },
    { title: "必修三 政治与法治", description: "中国共产党领导、人民当家作主、依法治国", video_query: "https://search.bilibili.com/all?keyword=高一政治 政治与法治 党的领导 人民民主", sections: ["中国共产党的领导", "人民当家作主", "全面依法治国"] },
    { title: "必修四 哲学与文化", description: "探索世界、认识社会、文化自信", video_query: "https://search.bilibili.com/all?keyword=高一政治 哲学与文化 唯物论 辩证法 文化", sections: ["探索世界的本质", "认识社会与价值选择", "文化传承与创新"] },
  ],
  "politics11": [
    { title: "选择性必修一 国际政治", description: "国际关系、国际组织、中国外交", video_query: "https://search.bilibili.com/all?keyword=高二政治 国际政治 国际组织 中国外交", sections: ["国家与国际关系", "经济全球化", "中国的外交政策"] },
    { title: "选择性必修一 国际形势", description: "经济全球化、全球治理", video_query: "https://search.bilibili.com/all?keyword=高二政治 经济全球化 全球治理", sections: ["民事权利与义务", "合同与侵权", "家庭与婚姻"] },
    { title: "选择性必修二 法律与生活", description: "民法典、物权、合同、侵权责任", video_query: "https://search.bilibili.com/all?keyword=高二政治 法律与生活 民法典 合同", sections: ["概念与判断", "演绎推理", "辩证思维"] },
    { title: "选择性必修三 逻辑与思维", description: "概念、判断、推理、辩证思维", video_query: "https://search.bilibili.com/all?keyword=高二政治 逻辑与思维 推理 辩证" },
  ],

  "chinese8": [
    { title: "第一单元 社会感悟", description: "新闻阅读与写作，关注社会生活", video_query: "", sections: ["新闻阅读", "新闻写作"] },
    { title: "第二单元 散文阅读", description: "回忆性散文与传记阅读", video_query: "", sections: ["《藤野先生》", "《回忆我的母亲》", "传记阅读"] },
    { title: "第三单元 古诗文（上）", description: "《三峡》《短文两篇》等写景文言文", video_query: "", sections: ["《三峡》", "《短文两篇》", "山水诗文"] },
    { title: "第四单元 哲理散文", description: "托物言志类散文", video_query: "", sections: ["《背影》", "《白杨礼赞》", "散文阅读"] },
    { title: "第五单元 说明文阅读", description: "说明文的阅读方法和写作", video_query: "", sections: ["《中国石拱桥》", "《苏州园林》", "说明文写作"] },
    { title: "第六单元 古诗文（下）", description: "《孟子》三章、《愚公移山》等", video_query: "", sections: ["《孟子》三章", "《愚公移山》", "《周亚夫军细柳》"] },
  ],
  "math8": [
    { title: "第十一章 三角形", description: "三角形的边、角、多边形内角和", video_query: "", sections: ["三角形的边", "三角形的高、中线与角平分线", "三角形的内角和外角"] },
    { title: "第十二章 全等三角形", description: "全等三角形的判定和性质", video_query: "", sections: ["全等三角形的概念", "SSS判定", "SAS/ASA/AAS判定", "HL判定", "角平分线的性质"] },
    { title: "第十三章 轴对称", description: "轴对称图形、等腰三角形", video_query: "", sections: ["轴对称与轴对称图形", "线段垂直平分线", "等腰三角形"] },
    { title: "第十四章 整式的乘法与因式分解", description: "幂运算、乘法公式、因式分解", video_query: "", sections: ["同底数幂的乘法", "幂的乘方", "积的乘方", "整式的乘法", "乘法公式", "因式分解"] },
    { title: "第十五章 分式", description: "分式的概念、运算、分式方程", video_query: "", sections: ["分式的概念与性质", "分式的运算", "分式方程"] },
    { title: "第十六章 二次根式", description: "二次根式的概念和运算", video_query: "", sections: ["二次根式的概念", "二次根式的乘除", "二次根式的加减"] },
    { title: "第十七章 勾股定理", description: "勾股定理及其逆定理", video_query: "", sections: ["勾股定理", "勾股定理的逆定理", "勾股定理的应用"] },
  ],
  "english8": [
    { title: "Unit 1 Encyclopaedias", description: "百科全书阅读，形容词比较级最高级", video_query: "", sections: ["Reading: Encyclopaedias", "Grammar: Comparatives & Superlatives", "Writing"] },
    { title: "Unit 2 Numbers", description: "数字与计算，基数词序数词", video_query: "", sections: ["Reading: Numbers", "Grammar: Cardinal & Ordinal Numbers", "Instructions"] },
    { title: "Unit 3 Computers", description: "电脑科技，现在完成时", video_query: "", sections: ["Reading: Computers", "Grammar: Present Perfect", "Comparison"] },
    { title: "Unit 4 Inventions", description: "发明创造，被动语态", video_query: "", sections: ["Reading: Inventions", "Grammar: Passive Voice", "Describing"] },
    { title: "Unit 5 Educational exchanges", description: "教育交流，现在完成时进阶", video_query: "", sections: ["Reading: Exchanges", "Grammar: Present Perfect Progressive", "Experience"] },
    { title: "Unit 6 Ancient stories", description: "古代故事，过去进行时", video_query: "", sections: ["Reading: Ancient Stories", "Grammar: Past Continuous", "Narrative"] },
  ],
  "physics8": [
    { title: "第一章 机械运动", description: "长度和时间的测量、运动的描述、速度", video_query: "", sections: ["长度和时间的测量", "运动的描述", "速度"] },
    { title: "第二章 声现象", description: "声音的产生与传播、声音的特性", video_query: "", sections: ["声音的产生与传播", "声音的特性", "噪声的控制"] },
    { title: "第三章 物态变化", description: "温度、熔化和凝固、汽化和液化", video_query: "", sections: ["温度", "熔化和凝固", "汽化和液化", "升华和凝华"] },
    { title: "第四章 光现象", description: "光的直线传播、反射、折射", video_query: "", sections: ["光的直线传播", "光的反射", "光的折射"] },
    { title: "第五章 透镜及其应用", description: "凸透镜成像规律、眼睛和眼镜", video_query: "", sections: ["透镜", "凸透镜成像规律", "眼睛和眼镜"] },
    { title: "第六章 质量与密度", description: "质量、密度、测量物质的密度", video_query: "", sections: ["质量", "密度", "测量物质的密度"] },
  ],
  "history8": [
    { title: "第一单元 中国开始沦为半殖民地半封建社会", description: "鸦片战争、第二次鸦片战争", video_query: "", sections: ["鸦片战争", "第二次鸦片战争", "太平天国运动"] },
    { title: "第二单元 近代化的早期探索与民族危机的加剧", description: "洋务运动、甲午中日战争、戊戌变法", video_query: "", sections: ["洋务运动", "甲午中日战争", "戊戌变法", "八国联军侵华"] },
    { title: "第三单元 资产阶级民主革命与中华民国的建立", description: "辛亥革命、北洋军阀统治", video_query: "", sections: ["辛亥革命", "中华民国的创建", "北洋军阀的统治"] },
    { title: "第四单元 新民主主义革命的开始", description: "五四运动、中国共产党成立", video_query: "", sections: ["新文化运动", "五四运动", "中国共产党的诞生"] },
    { title: "第五单元 从国共合作到国共对立", description: "北伐战争、红军长征", video_query: "", sections: ["北伐战争", "毛泽东开辟井冈山道路", "红军长征"] },
    { title: "第六单元 中华民族的抗日战争", description: "九一八事变到抗战胜利", video_query: "", sections: ["九一八事变", "七七事变与全民族抗战", "正面战场与敌后战场", "抗战胜利"] },
    { title: "第七单元 人民解放战争", description: "重庆谈判到新中国成立", video_query: "", sections: ["重庆谈判", "解放区的土地改革", "三大战役与南京解放"] },
  ],
  "geography8": [
    { title: "第一章 从世界看中国", description: "疆域、人口、民族", video_query: "", sections: ["疆域", "行政区划", "人口", "民族"] },
    { title: "第二章 中国的自然环境", description: "地形地势、气候、河流", video_query: "", sections: ["地形和地势", "气候", "河流", "自然灾害"] },
    { title: "第三章 中国的自然资源", description: "自然资源的基本特征、土地资源、水资源", video_query: "", sections: ["自然资源的基本特征", "土地资源", "水资源"] },
    { title: "第四章 中国的经济发展", description: "交通运输、农业、工业", video_query: "", sections: ["交通运输", "农业", "工业"] },
    { title: "第五章 中国的地理差异", description: "四大地理区域的划分", video_query: "", sections: ["四大地理区域", "北方地区", "南方地区", "西北地区", "青藏地区"] },
  ],
  "biology8": [
    { title: "第五单元 生物圈中的其他生物", description: "动物的主要类群、细菌和真菌", video_query: "", sections: ["腔肠动物和扁形动物", "线形动物和环节动物", "软体动物和节肢动物", "鱼", "两栖动物和爬行动物", "鸟", "哺乳动物"] },
    { title: "第六单元 生物的多样性及其保护", description: "分类、生物多样性", video_query: "", sections: ["细菌和真菌的分布", "细菌", "真菌", "细菌和真菌在自然界中的作用"] },
    { title: "第七单元 生物圈中生命的延续和发展", description: "生殖和发育、遗传与变异", video_query: "", sections: ["根据生物的特征进行分类", "认识生物的多样性", "保护生物的多样性"] },
    { title: "第八单元 健康地生活", description: "传染病、免疫、用药与急救", video_query: "", sections: ["植物的生殖", "昆虫的生殖和发育", "两栖动物的生殖和发育", "鸟的生殖和发育"] },
  ],
  "morality8": [
    { title: "第一单元 走进社会生活", description: "丰富的社会生活、网络生活新空间", video_query: "", sections: ["我与社会", "在社会中成长"] },
    { title: "第二单元 遵守社会规则", description: "社会生活离不开规则、诚实守信", video_query: "", sections: ["网络改变世界", "合理利用网络"] },
    { title: "第三单元 勇担社会责任", description: "责任与角色、服务社会", video_query: "", sections: ["维护秩序", "遵守规则", "诚实守信"] },
    { title: "第四单元 维护国家利益", description: "国家利益至上、国家安全", video_query: "", sections: ["我对谁负责", "做负责任的人"] },
  ],

  "chinese9": [
    { title: "第一单元 诗歌鉴赏", description: "《沁园春·雪》《我爱这土地》《乡愁》等", video_query: "", sections: ["《沁园春·雪》", "《我爱这土地》", "《乡愁》", "现代诗歌鉴赏"] },
    { title: "第二单元 议论文阅读", description: "《敬业与乐业》等议论性文章", video_query: "", sections: ["《敬业与乐业》", "《就英法联军远征中国致巴特勒上尉的信》", "议论文阅读"] },
    { title: "第三单元 古诗文（上）", description: "《岳阳楼记》《醉翁亭记》《湖心亭看雪》", video_query: "", sections: ["《岳阳楼记》", "《醉翁亭记》", "《湖心亭看雪》", "《诗词三首》"] },
    { title: "第四单元 小说阅读", description: "《故乡》《我的叔叔于勒》《孤独之旅》", video_query: "", sections: ["《故乡》", "《我的叔叔于勒》", "《孤独之旅》", "小说阅读"] },
    { title: "第五单元 议论文写作", description: "论证方法、论证思路", video_query: "", sections: ["观点与材料", "论证方法", "议论文写作"] },
    { title: "第六单元 古诗文（下）", description: "《鱼我所欲也》《唐雎不辱使命》《出师表》", video_query: "", sections: ["《鱼我所欲也》", "《唐雎不辱使命》", "《送东阳马生序》", "《词四首》"] },
  ],
  "math9": [
    { title: "第二十一章 一元二次方程", description: "解法和应用", video_query: "", sections: ["一元二次方程的概念", "配方法", "公式法", "因式分解法", "根与系数的关系", "应用题"] },
    { title: "第二十二章 二次函数", description: "图像性质、与方程不等式的关系", video_query: "", sections: ["二次函数的概念", "y=ax²的图像", "y=a(x-h)²+k", "用函数观点看方程"] },
    { title: "第二十三章 旋转", description: "旋转、中心对称", video_query: "", sections: ["图形的旋转", "中心对称", "关于原点对称的点的坐标"] },
    { title: "第二十四章 圆", description: "圆的性质、与直线的位置关系", video_query: "", sections: ["圆的概念", "垂径定理", "弧弦圆心角", "圆周角", "点和圆的位置关系", "直线和圆", "切线"] },
    { title: "第二十五章 概率初步", description: "随机事件与概率", video_query: "", sections: ["随机事件", "概率的意义", "用列举法求概率"] },
    { title: "第二十六章 反比例函数", description: "反比例函数的图像和性质", video_query: "", sections: ["反比例函数的概念", "反比例函数的图像和性质", "实际问题"] },
    { title: "第二十七章 相似", description: "相似三角形的判定和性质", video_query: "", sections: ["图形的相似", "相似三角形的判定", "相似三角形的性质", "位似"] },
    { title: "第二十八章 锐角三角函数", description: "正弦、余弦、正切", video_query: "", sections: ["锐角三角函数", "解直角三角形", "应用举例"] },
  ],
  "english9": [
    { title: "Unit 1 Wise men in history", description: "历史智者，宾语从句", video_query: "", sections: ["Reading: Wise men", "Grammar: Object clauses", "Famous sayings"] },
    { title: "Unit 2 Great minds", description: "伟大思想家，定语从句", video_query: "", sections: ["Reading: Great minds", "Grammar: Relative clauses", "Biography"] },
    { title: "Unit 3 Family life", description: "家庭生活，状语从句", video_query: "", sections: ["Reading: Family life", "Grammar: Adverbial clauses", "Interview"] },
    { title: "Unit 4 Problems and advice", description: "问题与建议，情态动词", video_query: "", sections: ["Reading: Problems & advice", "Grammar: Modal verbs review", "Advice column"] },
    { title: "Unit 5 Action!", description: "电影与电视，被动语态进阶", video_query: "", sections: ["Reading: Film & TV", "Grammar: Passive voice advanced", "Review"] },
    { title: "Unit 6 Caring for your health", description: "健康关怀，复习时态", video_query: "", sections: ["Reading: Health", "Grammar: Tense review", "Report"] },
  ],
  "physics9": [
    { title: "第十三章 内能", description: "分子热运动、内能、比热容", video_query: "", sections: ["分子热运动", "内能", "比热容"] },
    { title: "第十四章 内能的利用", description: "热机、热机的效率、能量守恒", video_query: "", sections: ["热机", "热机的效率", "能量的转化和守恒"] },
    { title: "第十五章 电流和电路", description: "电荷、电流、串联和并联", video_query: "", sections: ["两种电荷", "电流和电路", "串联和并联", "电流的测量"] },
    { title: "第十六章 电压 电阻", description: "电压、电阻、变阻器", video_query: "", sections: ["电压", "串并联电路电压规律", "电阻", "变阻器"] },
    { title: "第十七章 欧姆定律", description: "欧姆定律、电阻的测量", video_query: "", sections: ["电流与电压和电阻的关系", "欧姆定律", "电阻的测量", "欧姆定律的应用"] },
    { title: "第十八章 电功率", description: "电能、电功率、焦耳定律", video_query: "", sections: ["电能电功", "电功率", "测量小灯泡的电功率", "焦耳定律"] },
    { title: "第十九章 生活用电", description: "家庭电路、安全用电", video_query: "", sections: ["家庭电路的组成", "安全用电"] },
    { title: "第二十章 电与磁", description: "磁现象、电生磁、电动机、发电机", video_query: "", sections: ["磁现象磁场", "电生磁", "电磁铁", "电动机", "磁生电"] },
  ],
  "chemistry9": [
    { title: "第一单元 走进化学世界", description: "物质的变化和性质、化学实验", video_query: "", sections: ["物质的变化和性质", "化学是一门以实验为基础的科学", "走进化学实验室"] },
    { title: "第二单元 我们周围的空气", description: "空气、氧气", video_query: "", sections: ["空气", "氧气", "制取氧气"] },
    { title: "第三单元 物质构成的奥秘", description: "分子和原子、元素", video_query: "", sections: ["分子和原子", "原子的结构", "元素"] },
    { title: "第四单元 自然界的水", description: "水的组成、化学式与化合价", video_query: "", sections: ["爱护水资源", "水的净化", "水的组成", "化学式与化合价"] },
    { title: "第五单元 化学方程式", description: "质量守恒定律、化学方程式", video_query: "", sections: ["质量守恒定律", "如何正确书写化学方程式", "利用化学方程式的简单计算"] },
    { title: "第六单元 碳和碳的氧化物", description: "CO₂与CO", video_query: "", sections: ["金刚石石墨和C₆₀", "二氧化碳制取的研究", "二氧化碳和一氧化碳"] },
    { title: "第七单元 燃料及其利用", description: "燃烧和灭火、能源", video_query: "", sections: ["燃烧和灭火", "燃料的合理利用与开发"] },
    { title: "第八单元 金属和金属材料", description: "金属的性质、铁的冶炼", video_query: "", sections: ["金属材料", "金属的化学性质", "金属资源的利用和保护"] },
    { title: "第九单元 溶液", description: "溶液的形成、溶解度", video_query: "", sections: ["溶液的形成", "溶解度", "溶液的浓度"] },
    { title: "第十单元 酸和碱", description: "酸碱的性质", video_query: "", sections: ["常见的酸和碱", "酸和碱的中和反应"] },
    { title: "第十一单元 盐 化肥", description: "盐的性质、化学肥料", video_query: "", sections: ["生活中常见的盐", "化学肥料"] },
    { title: "第十二单元 化学与生活", description: "营养物质、有机合成材料", video_query: "", sections: ["人类重要的营养物质", "化学元素与人体健康", "有机合成材料"] },
  ],
  "history9": [
    { title: "第一单元 古代亚非文明", description: "古埃及、古巴比伦、古印度", video_query: "", sections: ["古代埃及", "古代两河流域", "古代印度"] },
    { title: "第二单元 古代欧洲文明", description: "古希腊、古罗马", video_query: "", sections: ["希腊城邦和亚历山大帝国", "罗马城邦和罗马帝国", "希腊罗马古典文化"] },
    { title: "第三单元 封建时代的欧洲与亚洲", description: "中世纪欧洲、阿拉伯帝国", video_query: "", sections: ["基督教的兴起和法兰克王国", "西欧庄园", "中世纪城市和大学的兴起", "拜占庭帝国", "阿拉伯帝国"] },
    { title: "第四单元 步入近代", description: "文艺复兴、新航路开辟", video_query: "", sections: ["西欧经济和社会的发展", "文艺复兴运动", "探寻新航路", "早期殖民掠夺"] },
    { title: "第五单元 资本主义制度的初步确立", description: "英法美资产阶级革命", video_query: "", sections: ["君主立宪制的英国", "美国的独立", "法国大革命和拿破仑帝国"] },
    { title: "第六单元 工业革命和国际共产主义运动的兴起", description: "工业革命、马克思主义", video_query: "", sections: ["第一次工业革命", "马克思主义的诞生和国际工人运动的兴起"] },
    { title: "第七单元 第二次工业革命和近代科学文化", description: "电气时代", video_query: "", sections: ["第二次工业革命", "工业化国家的社会变化", "近代科学与文化"] },
    { title: "第八单元 第一次世界大战和战后初期的世界", description: "一战与战后格局", video_query: "", sections: ["第一次世界大战", "列宁与十月革命", "《凡尔赛条约》和《九国公约》", "苏联的社会主义建设"] },
    { title: "第九单元 二战后的世界变化", description: "冷战、多极化趋势", video_query: "", sections: ["罗斯福新政", "法西斯国家的侵略扩张", "第二次世界大战", "冷战", "冷战后的世界格局"] },
  ],
  "morality9": [
    { title: "第一单元 富强与创新", description: "改革开放、创新驱动发展", video_query: "", sections: ["坚持改革开放", "走向共同富裕", "创新改变生活", "创新永无止境"] },
    { title: "第二单元 民主与法治", description: "追求民主价值、建设法治中国", video_query: "", sections: ["生活在新型民主国家", "参与民主生活", "凝聚法治共识"] },
    { title: "第三单元 文明与家园", description: "中华文化、生态文明", video_query: "", sections: ["延续文化血脉", "凝聚价值追求", "正视发展挑战", "共筑生命家园"] },
    { title: "第四单元 和谐与梦想", description: "民族团结、中国梦", video_query: "", sections: ["促进民族团结", "维护祖国统一", "我们的梦想", "共圆中国梦"] },
  ],

  "chinese12": [
    { title: "高考复习 现代文阅读", description: "论述类、实用类、文学类文本阅读", video_query: "", sections: ["论述类文本阅读策略", "实用类文本阅读策略", "文学类文本阅读策略"] },
    { title: "高考复习 古诗文阅读", description: "文言文阅读、古代诗歌鉴赏", video_query: "", sections: ["文言实词与虚词", "文言断句与翻译", "古代诗歌鉴赏方法"] },
    { title: "高考复习 语言文字运用", description: "成语、病句、衔接、仿写", video_query: "", sections: ["成语辨析", "病句修改", "语言表达连贯"] },
    { title: "高考复习 写作", description: "议论文写作、素材积累", video_query: "", sections: ["审题立意", "论证结构与论证方法", "素材积累与运用"] },
    { title: "高考复习 名篇名句默写", description: "64篇必背篇目", video_query: "", sections: ["初中必背61篇", "高中必背14篇"] },
  ],
  "math12": [
    { title: "高考复习 函数与导数", description: "函数性质、导数应用", video_query: "", sections: ["函数的概念与性质", "基本初等函数", "导数与函数综合"] },
    { title: "高考复习 三角函数与解三角形", description: "三角恒等变换、正余弦定理", video_query: "", sections: ["三角恒等变换", "三角函数图像与性质", "解三角形"] },
    { title: "高考复习 数列", description: "等差等比数列、递推", video_query: "", sections: ["等差与等比数列", "数列求和", "数列综合"] },
    { title: "高考复习 立体几何", description: "空间向量、几何体", video_query: "", sections: ["空间几何体", "点线面位置关系", "空间向量与立体几何"] },
    { title: "高考复习 解析几何", description: "直线圆、圆锥曲线", video_query: "", sections: ["直线和圆的方程", "椭圆", "双曲线与抛物线", "直线与圆锥曲线"] },
    { title: "高考复习 概率与统计", description: "排列组合、分布列", video_query: "", sections: ["计数原理", "概率", "随机变量及其分布", "统计"] },
  ],
  "english12": [
    { title: "高考复习 阅读理解", description: "四大题型专项训练", video_query: "", sections: ["细节理解题", "推理判断题", "主旨大意题", "词义猜测题"] },
    { title: "高考复习 完形填空", description: "上下文逻辑和词汇辨析", video_query: "", sections: ["上下文逻辑关系", "词汇复现", "语法搭配"] },
    { title: "高考复习 语法填空与改错", description: "语法专项", video_query: "", sections: ["动词时态语态", "非谓语动词", "从句连接词", "词性转换"] },
    { title: "高考复习 书面表达", description: "应用文、读后续写", video_query: "", sections: ["应用文写作模板", "读后续写技巧", "概要写作"] },
    { title: "高考复习 听力训练", description: "听力技巧与模拟", video_query: "", sections: ["短对话理解", "长对话与独白", "信息转换"] },
  ],
  "physics12": [
    { title: "高考复习 力学综合", description: "运动学、动力学、功能关系", video_query: "", sections: ["匀变速直线运动", "力与平衡", "牛顿运动定律", "曲线运动", "功与能"] },
    { title: "高考复习 电磁学综合", description: "电场、磁场、电磁感应", video_query: "", sections: ["电场", "恒定电流", "磁场", "电磁感应", "交变电流"] },
    { title: "高考复习 热学与近代物理", description: "热学、原子物理、光学", video_query: "", sections: ["分子动理论", "气体", "热力学定律", "机械振动与波", "光学", "原子与原子核"] },
    { title: "高考复习 实验专题", description: "力学实验+电学实验", video_query: "", sections: ["力学实验归纳", "电学实验归纳", "创新实验"] },
  ],
  "chemistry12": [
    { title: "高考复习 化学基本概念与理论", description: "物质的量、离子反应、氧化还原", video_query: "", sections: ["物质的量与阿伏伽德罗常数", "离子反应与离子方程式", "氧化还原反应"] },
    { title: "高考复习 元素化合物", description: "金属、非金属及其化合物", video_query: "", sections: ["金属元素及其化合物", "非金属元素及其化合物", "无机推断"] },
    { title: "高考复习 化学反应原理", description: "热化学、速率、平衡、电化学", video_query: "", sections: ["反应热与热化学", "化学反应速率与化学平衡", "水溶液中的离子平衡", "电化学"] },
    { title: "高考复习 有机化学", description: "烃、衍生物、合成", video_query: "", sections: ["烃的结构与性质", "烃的衍生物", "有机合成与推断"] },
    { title: "高考复习 物质结构与性质", description: "原子结构、晶体", video_query: "", sections: ["原子结构与元素周期律", "分子结构与性质", "晶体结构与性质"] },
  ],
  "biology12": [
    { title: "高考复习 分子与细胞", description: "细胞的分子组成、结构、代谢", video_query: "", sections: ["组成细胞的分子", "细胞的结构与功能", "细胞的代谢"] },
    { title: "高考复习 遗传与进化", description: "遗传定律、变异、进化", video_query: "", sections: ["遗传的基本规律", "基因的本质与表达", "变异与育种", "现代生物进化理论"] },
    { title: "高考复习 稳态与环境", description: "调节、生态系统", video_query: "", sections: ["人体的稳态与调节", "免疫调节", "植物激素", "种群与群落", "生态系统"] },
    { title: "高考复习 生物技术与工程", description: "基因工程、细胞工程", video_query: "", sections: ["基因工程", "细胞工程", "微生物的培养与应用"] },
  ],
  "history12": [
    { title: "高考复习 中国古代史", description: "先秦到明清", video_query: "", sections: ["早期中华文明", "秦汉隋唐", "宋元明清"] },
    { title: "高考复习 中国近现代史", description: "鸦片战争到改革开放", video_query: "", sections: ["晚清时期", "民国时期", "新中国"] },
    { title: "高考复习 世界史", description: "古代到当代", video_query: "", sections: ["古代世界文明", "近代世界", "现代世界"] },
    { title: "高考复习 选修模块", description: "改革、战争与和平、人物", video_query: "", sections: ["历史上重大改革回眸", "20世纪的战争与和平", "中外历史人物评说"] },
  ],
  "geography12": [
    { title: "高考复习 自然地理", description: "大气、水、地貌、整体性", video_query: "", sections: ["地球运动与地理意义", "大气运动与气候", "水体运动", "地壳物质循环与地表形态"] },
    { title: "高考复习 人文地理", description: "人口、城市、产业、交通", video_query: "", sections: ["人口与城市", "农业与工业", "交通运输与地域联系"] },
    { title: "高考复习 区域发展", description: "区域协调、资源安全", video_query: "", sections: ["区域地理环境与人类活动", "区域可持续发展", "地理信息技术的应用"] },
    { title: "高考复习 选修模块", description: "旅游地理、环境保护", video_query: "", sections: ["旅游资源的类型与分布", "旅游规划与环境保护", "环境问题与可持续发展"] },
  ],
  "politics12": [
    { title: "高考复习 经济生活", description: "生产消费、市场经济", video_query: "", sections: ["生活与消费", "生产劳动与经营", "收入与分配", "发展社会主义市场经济"] },
    { title: "高考复习 政治生活", description: "公民、政府、制度", video_query: "", sections: ["公民的政治生活", "为人民服务的政府", "发展社会主义民主政治", "当代国际社会"] },
    { title: "高考复习 文化生活", description: "文化传承创新", video_query: "", sections: ["文化与生活", "文化传承与创新", "中华文化与民族精神", "发展中国特色社会主义文化"] },
    { title: "高考复习 生活与哲学", description: "唯物论、辩证法、认识论、历史唯物主义", video_query: "", sections: ["生活智慧与时代精神", "探索世界与追求真理", "思想方法与创新意识", "认识社会与价值选择"] },
  ],
};

export function getChaptersForSubject(subjectId: string): ChapterWithQuery[] {
  const raw = SUBJECT_CHAPTERS[subjectId] || [];
  return buildChapters(subjectId, raw);
}