/* ============================================================
 * 「长带知道」YZU Know · 数据文件
 * 数据来源：https://yangtzeu.edu.cn/ss.jsp?wbtreeid=1218 （站内搜索前 8 页）
 *           https://news.yangtzeu.edu.cn/tzgg.htm （通知公告）
 * 采集快照：2026-11-30
 * 说明：每条记录保留原站标题、日期、链接与来源，便于反向核对。
 *       分类（c）为搬运时按 pkuknow.cn 分类体系人工归类，可自由改。
 * ============================================================ */
window.YZKN_DATA = {
  meta: {
    site: '「长带知道」 YZU Know',
    school: '长江大学',
    updated: '2026-11-30 21:20',
    sourceUrl: 'https://yangtzeu.edu.cn/ss.jsp?wbtreeid=1218',
    sourceName: '长江大学站内搜索 / 新闻网通知公告',
    totalPool: 7165
  },

  /* 一级分组：活动 / 通知（与 pkuknow 的 activity / information 对应） */
  groups: [
    { id: 'activity',    name: '活动', desc: '可参与、可报名、有时有地的活动' },
    { id: 'information', name: '通知', desc: '以阅读与办理为主的通知资讯' }
  ],

  /* 二级分类：完全对齐 pkuknow.cn 的 6 + 7 分类，描述文案沿用其定位 */
  categories: [
    { slug: 'arts',          name: '文体',   group: 'activity',    desc: '演出、电影、展览、游园与体育赛事' },
    { slug: 'recruitment',   name: '社团',   group: 'activity',    desc: '社团招新、学生组织、志愿服务与社会实践' },
    { slug: 'lectures',      name: '讲座',   group: 'activity',    desc: '讲座、论坛、公开课与现场交流活动' },
    { slug: 'skills',        name: '学习',   group: 'activity',    desc: '技能培训、阅读分享、学科竞赛与课外实践' },
    { slug: 'careers',       name: '就业',   group: 'activity',    desc: '实习招聘、学生助理、选调宣讲与职业发展机会' },
    { slug: 'exchange',      name: '留学',   group: 'activity',    desc: '交换留学、境外暑校、访学与出国项目申请' },

    { slug: 'campus',        name: '校园',   group: 'information', desc: '学校新闻、活动回顾、人物故事与校园综合消息' },
    { slug: 'research',      name: '科研',   group: 'information', desc: '科研成果、学术进展、学术会议纪要与研究资讯' },
    { slug: 'departments',   name: '院系',   group: 'information', desc: '院系通知、院系新闻、培养介绍与单位动态' },
    { slug: 'life',          name: '生活',   group: 'information', desc: '食宿出行、运动入门、假期安全、消费优惠、场馆开放、健康与生活指南' },
    { slug: 'academics',     name: '学业',   group: 'information', desc: '选课考试、学籍学位、证书课程与科研学分办理' },
    { slug: 'scholarships',  name: '奖学金', group: 'information', desc: '奖学金、助学贷款、补助、综测与荣誉评选办理' },
    { slug: 'services',      name: '服务',   group: 'information', desc: '场馆网络维修、校园卡、账号权限、证件、缴费与系统办理' }
  ],

  /* t 标题 / d 日期 / c 分类 / s 来源 / u 原文链接 / x 摘要 */
  items: [
    /* ---------- 讲座 ---------- */
    { t: '【长江讲坛】第82讲：Dominic Foo院士畅谈过程集成技术在碳捕获与封存中的应用', d: '2025-12-18', c: 'lectures', s: '长江大学新闻网', u: 'http://news.yangtzeu.edu.cn/info/1002/37047.htm', x: '12月16日上午，长江讲坛第82讲在武汉校区学术报告厅开讲，马来西亚科学院院士、马来西亚诺丁汉大学Dominic Foo教授作专题报告。' },
    { t: '“长江讲坛”第82讲：过程集成技术在碳捕获与封存中的应用', d: '2025-12-15', c: 'lectures', s: '科学技术发展研究院', u: 'https://kxyj.yangtzeu.edu.cn/info/1097/8906.htm' },
    { t: '计科讲坛（2025年第二十讲）：基金申请书写作漫谈', d: '2025-12-10', c: 'lectures', s: '计算机科学学院', u: 'https://jky.yangtzeu.edu.cn/info/1266/6165.htm' },
    { t: '长江大学人文讲坛（第155讲）：从职役到士绅：明代在地势力的嬗变', d: '2025-12-17', c: 'lectures', s: '人文与新媒体学院', u: 'https://zhongwen.yangtzeu.edu.cn/info/1053/7885.htm' },
    { t: '信息与数学学院学术报告：Multi-agent reinforcement learning techniques in N-player strategic games', d: '2025-12-16', c: 'lectures', s: '信息与数学学院', u: 'https://shuxue.yangtzeu.edu.cn/info/1063/3705.htm' },
    { t: '长江外语讲坛2025年第十六讲：2026年国家级项目选题论证', d: '2025-12-22', c: 'lectures', s: '外国语学院', u: 'https://fl.yangtzeu.edu.cn/info/1148/11975.htm' },
    { t: '长江外语讲坛2025年第十七讲：2026年国家级项目申报辅导（三）', d: '2025-12-25', c: 'lectures', s: '外国语学院', u: 'https://fl.yangtzeu.edu.cn/info/1148/11983.htm' },
    { t: '长江化工讲坛：二氧化碳捕集与转化进展分析', d: '2026-01-06', c: 'lectures', s: '化学与环境工程学院', u: 'https://chem.yangtzeu.edu.cn/info/1062/4466.htm' },
    { t: '“博研论坛”第二十四期开讲：混沌及其油气勘探应用', d: '2025-12-30', c: 'lectures', s: '长江大学新闻网', u: 'http://news.yangtzeu.edu.cn/info/1021/37093.htm', x: '地球物理与石油资源学院程为彬教授做客第24期“博研论坛”，以“混沌及其油气勘探应用”为主题作报告。' },
    { t: '2026年岩石学与地球动力学青年学术论坛（第一号通知）', d: '2025-12-17', c: 'lectures', s: '长江大学新闻网', u: 'http://news.yangtzeu.edu.cn/info/1006/37045.htm', x: '论坛聚焦岩石与地球动力学前沿，面向青年学者征集报告，第一号通知公布主题、时间与投稿方式。' },
    { t: '中国矿物岩石地球化学学会2026年岩石学与地球动力学青年学术论坛（第三号通知）', d: '2026-04-13', c: 'lectures', s: '科学技术发展研究院', u: 'https://kxyj.yangtzeu.edu.cn/info/1097/9098.htm' },
    { t: '第八届非常规油气地质评价学术研讨会会议通知（第二号）', d: '2025-12-30', c: 'lectures', s: '长江大学新闻网', u: 'http://news.yangtzeu.edu.cn/info/1006/37090.htm' },
    { t: '第十九届全国渗流力学学术会议二号通知', d: '2026-09-15', c: 'lectures', s: '长江大学新闻网', u: 'https://news.yangtzeu.edu.cn/info/1006/38123.htm' },
    { t: '第十二届智能数字油田开放论坛（iDOF 2026）第三轮通知', d: '2026-05-08', c: 'lectures', s: '计算机科学学院', u: 'https://jky.yangtzeu.edu.cn/info/1266/6358.htm' },
    { t: '南方复杂非常规油气地质高端论坛通知', d: '2026-06-24', c: 'lectures', s: '长江大学新闻网', u: 'https://news.yangtzeu.edu.cn/info/1006/37764.htm' },
    { t: '2026年世界著名科学家来鄂讲学计划：Arbuscular mycorrhizal fungi-driven pesticide degradation in constructed wetlands', d: '2026-06-29', c: 'lectures', s: '农学院', u: 'https://nxy.yangtzeu.edu.cn/info/1020/13275.htm' },

    /* ---------- 学习 ---------- */
    { t: '武汉校区启动谈心教育20周年系列活动之考研助学暨“谈心周”活动', d: '2025-12-09', c: 'skills', s: '长江大学新闻网', u: 'http://news.yangtzeu.edu.cn/info/1021/37002.htm', x: '冬至阳生，考研初试喜逢冬至。12月9日，武汉校区图书馆门前广场举行“温暖‘研’路”考研助学活动。' },
    { t: '图书馆2026年春季学期信息素养讲座预约通知', d: '2026-04-30', c: 'skills', s: '图书馆', u: 'https://lib.yangtzeu.edu.cn/info/1081/5430.htm' },
    { t: '地球科学学院将沉积岩石学课堂搬进九真山', d: '2025-12-30', c: 'skills', s: '长江大学新闻网', u: 'http://news.yangtzeu.edu.cn/info/1021/37091.htm', x: '12月26日，武汉九真山地质遗迹区迎来2024级资源勘查工程专业本科生，开展沉浸式地质野外课堂。' },

    /* ---------- 文体 ---------- */
    { t: '奋楫新征程 2026校园健身跑激情开跑', d: '2025-12-31', c: 'arts', s: '长江大学新闻网', u: 'http://news.yangtzeu.edu.cn/info/1003/37107.htm', x: '12月30日下午，长江大学校园健身跑活动在荆州校区、武汉校区同时开跑。' },
    { t: '关于开展“喜迎新年 决胜一流”系列活动的通知', d: '2025-12-23', c: 'arts', s: '校工会', u: 'https://gh.yangtzeu.edu.cn/info/1028/2312.htm' },
    { t: '【学院传真】长江大学2025年“九歌”诗会决赛圆满落幕', d: '2025-12-12', c: 'arts', s: '长江大学新闻网', u: 'http://news.yangtzeu.edu.cn/info/1021/37018.htm', x: '12月9日，2025年“九歌”诗会决赛举行，选手围绕长江文化主题展开角逐。' },
    { t: '【学院传真】地科学院“一二·九”演讲比赛激荡爱国情怀', d: '2025-12-11', c: 'arts', s: '长江大学新闻网', u: 'http://news.yangtzeu.edu.cn/info/1021/37010.htm', x: '12月8日，地科学院“一二·九”爱国主义主题演讲比赛在武汉校区学术报告厅举行。' },
    { t: '中国教育报：长江大学原创剧《奔赴》激荡学子爱国情', d: '2025-12-11', c: 'arts', s: '中国教育报', u: 'http://www.jyb.cn/rmtzcg/xwy/wzxw/202512/t20251209_2111423616.html' },
    { t: '中国青年报：舞台即课堂 长江大学原创剧《奔赴》首演', d: '2025-12-10', c: 'arts', s: '中国青年报', u: 'https://ugc-s.cyol.com/share/mp/articles/2025-12/10/content_M0G4SPw4l.html' },
    { t: '荆楚网：舞台即课堂，长江大学原创剧《奔赴》首演', d: '2025-12-09', c: 'arts', s: '荆楚网', u: 'http://m.cnhubei.com/content/2025-12/06/content_19712090.html' },
    { t: '极目新闻：舞台即课堂，长江大学原创剧《奔赴》首演', d: '2025-12-08', c: 'arts', s: '极目新闻', u: 'https://jms.ctdsb.net/jmythshare/#/news_detail?contentType=5&contentId=2610642' },
    { t: '荆州发布：《信·荆楚》第三季启新章', d: '2025-12-24', c: 'arts', s: '荆州发布', u: 'https://mp.weixin.qq.com/s/jMs2GPKVim37tSwhscyOxQ' },
    { t: '关于举办长江大学第二十三届运动会的通知', d: '2026-10-14', c: 'arts', s: '长江大学新闻网', u: 'https://jtxy.yangtzeu.edu.cn/info/1045/9108.htm' },
    { t: '艺术学院6月“美育浸润校园”系列活动精彩纷呈', d: '2026-06-02', c: 'arts', s: '艺术学院', u: 'https://art.yangtzeu.edu.cn/info/1043/4427.htm' },
    { t: '艺术学院2026年“美育浸润校园”系列活动五月活动预告', d: '2026-05-11', c: 'arts', s: '艺术学院', u: 'https://art.yangtzeu.edu.cn/info/1043/4346.htm' },

    /* ---------- 就业 ---------- */
    { t: '长江大学面向校内外公开选聘外国语学院院长公告', d: '2026-11-18', c: 'careers', s: '长江大学新闻网', u: 'https://news.yangtzeu.edu.cn/info/1006/38433.htm' },
    { t: '长江大学2024年人才招聘公告', d: '2024-11-01', c: 'careers', s: '人事处', u: 'https://rsc.yangtzeu.edu.cn/info/1012/2051.htm' },
    { t: '中国石化联合会来校交流调研', d: '2025-12-19', c: 'careers', s: '长江大学新闻网', u: 'http://news.yangtzeu.edu.cn/info/1003/37051.htm', x: '12月19日，中国石油和化学工业联合会副会长李彬一行来校，就科研工作及“十五五”科技规划开展专题调研。' },

    /* ---------- 校园 ---------- */
    { t: '奋进“十五五” 建功“双一流”——长江大学2026年新年献词', d: '2025-12-31', c: 'campus', s: '长江大学新闻网', u: 'http://news.yangtzeu.edu.cn/info/1002/37110.htm', x: '值此辞旧迎新的美好时刻，学校党委和行政向全体师生员工、离退休老同志、海内外校友致以节日问候。' },
    { t: '汪元程到长江大学讲授“大思政课”', d: '2025-12-11', c: 'campus', s: '长江大学新闻网', u: 'http://news.yangtzeu.edu.cn/info/1002/37012.htm', x: '12月11日下午，省委宣讲团成员、市委书记汪元程以“深学细悟四中全会精神”为主题讲授思政课。' },
    { t: '荆州新闻：汪元程到长江大学讲授“大思政课”', d: '2025-12-12', c: 'campus', s: '荆州新闻', u: 'https://wap.cjyunjianghanfeng.cn/p/500775.html' },
    { t: '中国教育在线：长江大学校长刘勇胜讲授“大思政课”', d: '2025-12-16', c: 'campus', s: '中国教育在线', u: 'https://www.eol.cn/hubei/hubgd/202512/t20251215_2709307.shtml' },
    { t: '奋力谱写特色高水平大学建设新篇章 王建平宣讲党的二十届四中全会精神', d: '2025-12-26', c: 'campus', s: '长江大学新闻网', u: 'http://news.yangtzeu.edu.cn/info/1002/37078.htm', x: '12月25日下午，学校举行党的二十届四中全会精神宣讲报告会暨校党委理论学习中心组（扩大）学习会。' },
    { t: '凝聚侨界力量服务高质量发展 长江大学侨联完成换届', d: '2025-12-26', c: 'campus', s: '长江大学新闻网', u: 'http://news.yangtzeu.edu.cn/info/1003/37082.htm' },
    { t: '学校召开谈心教育20周年总结大会', d: '2025-12-30', c: 'campus', s: '长江大学新闻网', u: 'http://news.yangtzeu.edu.cn/info/1002/37102.htm', x: '12月29日下午，学校谈心教育20周年总结大会在东校区15教101国际学术报告厅举行。' },
    { t: '党的二十届四中全会精神融入荆州市大中小学思政课集体备课会在我校举行', d: '2025-12-31', c: 'campus', s: '长江大学新闻网', u: 'http://news.yangtzeu.edu.cn/info/1003/37105.htm' },
    { t: '校友吴华清履新安徽财经大学校长', d: '2025-12-18', c: 'campus', s: '长江大学新闻网', u: 'http://news.yangtzeu.edu.cn/info/1003/37049.htm', x: '我校会计96级校友、二级教授吴华清出任安徽财经大学党委副书记、校长。' },
    { t: '我校在2025年湖北省教育厅关工委“读懂中国”活动中获佳绩', d: '2026-01-01', c: 'campus', s: '长江大学新闻网', u: 'http://news.yangtzeu.edu.cn/info/1021/37113.htm' },
    { t: '【新锐风采】十九年深耕师生服务一线 倾情赋能教师成长——记本科生院周敏', d: '2025-12-12', c: 'campus', s: '长江大学新闻网', u: 'http://news.yangtzeu.edu.cn/info/1024/37015.htm' },
    { t: '【新锐风采】深耕科研管理十六载 护航“双一流”建设践初心——记科发院王莎莎', d: '2025-12-15', c: 'campus', s: '长江大学新闻网', u: 'http://news.yangtzeu.edu.cn/info/1024/37029.htm' },
    { t: '【新锐风采】身属编外 心系长大——记后勤保障部物业服务中心张霞', d: '2025-12-17', c: 'campus', s: '长江大学新闻网', u: 'http://news.yangtzeu.edu.cn/info/1024/37040.htm' },
    { t: '【新锐风采】扎根管理一线 勇担“双一流”建设服务使命——记平台与实验室管理处黄鹤', d: '2025-12-24', c: 'campus', s: '长江大学新闻网', u: 'http://news.yangtzeu.edu.cn/info/1024/37067.htm' },
    { t: '【新锐风采】于平凡中坚守初心 在实干中彰显担当——记基本建设处何明星', d: '2025-12-24', c: 'campus', s: '长江大学新闻网', u: 'http://news.yangtzeu.edu.cn/info/1024/37068.htm' },
    { t: '荆楚网：长江大学以“干部素质提升年”破题“双一流”建设', d: '2025-12-08', c: 'campus', s: '荆楚网', u: 'http://m.cnhubei.com/content/2025-12/05/content_19709126.html' },
    { t: '中国三农发布：张学昆——30年匠心深耕，筑牢中国油菜产业根基', d: '2025-12-30', c: 'campus', s: '中国三农发布', u: 'https://mp.weixin.qq.com/s/a2k8o6KiY3nAAaiLQ8EU2w' },
    { t: '致长江大学全体老师的一封信', d: '2026-09-09', c: 'campus', s: '长江大学新闻网', u: 'https://news.yangtzeu.edu.cn/info/1006/38083.htm' },
    { t: '2026年重阳节致全体离退休老同志的慰问信', d: '2026-10-16', c: 'campus', s: '长江大学新闻网', u: 'https://news.yangtzeu.edu.cn/info/1006/38217.htm' },
    { t: '关于举办长江大学2026年毕业典礼暨学位授予仪式的通知', d: '2026-06-10', c: 'campus', s: '长江大学新闻网', u: 'https://news.yangtzeu.edu.cn/info/1006/37713.htm' },
    /* 学校标识规范（视觉形象） */
    { t: '校徽规范', d: '2025-12-15', c: 'campus', s: '党委宣传部', u: 'https://www.yangtzeu.edu.cn/info/1339/24969.htm' },
    { t: '标识组合规范', d: '2025-12-15', c: 'campus', s: '党委宣传部', u: 'https://www.yangtzeu.edu.cn/info/1342/24971.htm' },
    { t: '校歌规范', d: '2025-12-15', c: 'campus', s: '党委宣传部', u: 'https://www.yangtzeu.edu.cn/info/1358/24975.htm' },
    { t: '信封-DL（A）', d: '2025-12-09', c: 'campus', s: '党委宣传部', u: 'https://www.yangtzeu.edu.cn/info/1326/24928.htm', x: '尺寸 220mm × 110mm，邮政编码框、贴邮票处、邮政编码均按国家标准统一放置。' },
    { t: '文稿纸（A）', d: '2025-12-09', c: 'campus', s: '党委宣传部', u: 'https://www.yangtzeu.edu.cn/info/1327/24930.htm' },
    { t: '便签纸', d: '2025-12-09', c: 'campus', s: '党委宣传部', u: 'https://www.yangtzeu.edu.cn/info/1328/24932.htm' },
    { t: '文件袋（A）', d: '2025-12-09', c: 'campus', s: '党委宣传部', u: 'https://www.yangtzeu.edu.cn/info/1329/24934.htm' },
    { t: '固定资产标签', d: '2025-12-09', c: 'campus', s: '党委宣传部', u: 'https://www.yangtzeu.edu.cn/info/1331/24936.htm' },
    { t: '席卡', d: '2025-12-09', c: 'campus', s: '党委宣传部', u: 'https://www.yangtzeu.edu.cn/info/1333/24938.htm' },
    { t: '纸杯和杯垫', d: '2025-12-09', c: 'campus', s: '党委宣传部', u: 'https://www.yangtzeu.edu.cn/info/1335/24940.htm' },
    { t: '手提袋—A', d: '2025-12-09', c: 'campus', s: '党委宣传部', u: 'https://www.yangtzeu.edu.cn/info/1336/24942.htm' },
    { t: '办公室铭牌', d: '2025-12-15', c: 'campus', s: '党委宣传部', u: 'https://www.yangtzeu.edu.cn/info/1349/24981.htm' },
    { t: '鼠标垫', d: '2025-12-15', c: 'campus', s: '党委宣传部', u: 'https://www.yangtzeu.edu.cn/info/1351/24983.htm' },

    /* ---------- 科研 ---------- */
    { t: '【决胜一流】学校入选中低阶煤层气绿色高效开发重点实验室联合建设单位', d: '2025-12-06', c: 'research', s: '长江大学新闻网', u: 'http://news.yangtzeu.edu.cn/info/1002/36986.htm', x: '12月4日，中国海洋石油集团“中低阶煤层气绿色高效开发重点实验室”在山西太原正式启动。' },
    { t: '【决胜一流】长江大学：紧盯“双碳”目标 推动能源行业绿色发展', d: '2025-12-08', c: 'research', s: '长江大学新闻网', u: 'http://news.yangtzeu.edu.cn/info/1002/36995.htm', x: '碳捕集、利用与封存是“双碳”目标的关键支撑，学校科研团队持续推进能源绿色转型研究。' },
    { t: '地球科学学院黄海平教授等在《Nature Communications》发表论文', d: '2025-12-08', c: 'research', s: '长江大学新闻网', u: 'https://news.yangtzeu.edu.cn/info/1002/36959.htm' },
    { t: '我校承担的湖北省农业微生物产业发展重大专项揭榜挂帅项目启动', d: '2025-12-15', c: 'research', s: '长江大学新闻网', u: 'http://news.yangtzeu.edu.cn/info/1003/37026.htm', x: '12月13日，“洪湖流域示范基地”启动会在西校区1教217会议室召开。' },
    { t: '新华社：长江大学石油与天然气工程冲刺一流学科', d: '2026-01-04', c: 'research', s: '新华社', u: 'https://h.xinhuaxmt.com/vh512/share/12904212' },
    { t: '长江云新闻：冲刺一流学科！8位院士为长江大学石油学科把脉献策', d: '2025-12-30', c: 'research', s: '长江云新闻', u: 'https://m.hbtv.com.cn/p/4576376.html' },
    { t: '中国网：8位院士为长江大学把脉问诊 助力石油与天然气工程冲刺一流学科', d: '2025-12-30', c: 'research', s: '中国网', u: 'http://hb.china.com.cn/2025-12/29/content_43322182.htm' },
    { t: '楚天都市报：八院士为长江大学冲刺一流学科“问诊”', d: '2025-12-30', c: 'research', s: '楚天都市报', u: 'https://ctdsbepaper.hubeidaily.net/pc/content/202512/30/content_336365.html' },
    { t: '湖北日报客户端：院士专家把脉问诊，助力石油与天然气工程冲刺一流学科', d: '2026-01-01', c: 'research', s: '湖北日报', u: 'https://news.hubeidaily.net/hbrbsharenew/news_detail/5/4971225/4472040/0' },
    { t: '【决胜一流】为油气藏开发装上“智慧大脑”——记赵辉教授团队', d: '2026-01-05', c: 'research', s: '长江大学新闻网', u: 'http://news.yangtzeu.edu.cn/info/1002/37118.htm' },
    { t: '我校研究生在国际期刊《npj Heritage Science》发表论文', d: '2026-01-05', c: 'research', s: '长江大学新闻网', u: 'http://news.yangtzeu.edu.cn/info/1003/37119.htm' },
    { t: '中国科学报：用科学预警为群众撑起“安全伞”', d: '2025-12-25', c: 'research', s: '中国科学报', u: 'https://rmtzx.sciencenet.cn/mixmedia/a/202512/25/WS694ce679e4b0cb2d1eee12be.html' },
    { t: '极目新闻：长江大学陈宁生用科学预警为百姓撑起“安全伞”', d: '2025-12-31', c: 'research', s: '极目新闻', u: 'https://jms.ctdsb.net/jmythshare/#/news_detail?contentType=5&contentId=250696' },
    { t: '长江大学能源科技卓越研究院', d: '2025-12-29', c: 'research', s: '能源科技卓越研究院', u: 'https://aiet.yangtzeu.edu.cn/' },
    { t: '洪湖实验室关于2026年度“生态产品价值实现”方向科技专项申报工作的通知', d: '2026-10-10', c: 'research', s: '洪湖实验室', u: 'https://cdhhsys.yangtzeu.edu.cn/info/1022/1193.htm' },
    { t: '洪湖实验室关于2026年度淡水生物绿色种养和淡水产品绿色加工方向科技专项申报工作的通知', d: '2026-08-30', c: 'research', s: '长江大学新闻网', u: 'https://news.yangtzeu.edu.cn/info/1006/38043.htm' },
    { t: '湿地生态与农业利用教育部工程研究中心2026年度开放课题申报指南', d: '2026-07-08', c: 'research', s: '农学院', u: 'https://nxy.yangtzeu.edu.cn/info/1019/13305.htm' },
    { t: '第十九届全国渗流力学学术会议征文通知', d: '2026-05-23', c: 'research', s: '长江大学新闻网', u: 'https://mp.weixin.qq.com/s/EuZHudObML1ULbkPv7c7-A' },

    /* ---------- 院系 ---------- */
    { t: '【学院传真】地球科学学院召开青年人才座谈会 凝聚青春力量赋能“双一流”建设', d: '2025-12-12', c: 'departments', s: '长江大学新闻网', u: 'http://news.yangtzeu.edu.cn/info/1021/37019.htm', x: '12月10日上午，地球科学学院在石油科技大楼C201会议室召开青年人才工作座谈会。' },
    { t: '光明日报：长江大学经济与管理学院厚植创感文化底蕴 建设创造型高水平学院', d: '2025-12-23', c: 'departments', s: '光明日报', u: 'https://app.guangmingdaily.cn/as/opened/n/1dada43b996847fa94933cc0bf7d9784' },
    { t: '【决胜一流】赛教互促强本领 以优质教学服务一流学科建设', d: '2025-12-15', c: 'departments', s: '长江大学新闻网', u: 'http://news.yangtzeu.edu.cn/info/1002/37023.htm', x: '资源与环境学院《资源与环境概论》等课程以课程创新为抓手，推动教学与一流学科建设互促。' },
    { t: '中国教育在线：赛教互促强本领 以优质教学服务一流学科建设', d: '2025-12-15', c: 'departments', s: '中国教育在线', u: 'https://hubei.eol.cn/hubgd/202512/t20251215_2709424.shtml' },
    { t: '湖北日报客户端：赛教互促强本领 以优质教学服务一流学科建设', d: '2025-12-16', c: 'departments', s: '湖北日报', u: 'https://news.hubeidaily.net/hbrbsharenew/news_detail/5/4908840/4413926/0' },

    /* ---------- 学业 ---------- */
    { t: '【长江大学2027年研招】长江大学2027年博士研究生招生章程', d: '2026-11-25', c: 'academics', s: '研究生院', u: 'https://gs.yangtzeu.edu.cn/info/1065/6685.htm' },
    { t: '关于参加第十五届“挑战杯”中国大学生创业计划竞赛东北振兴产业升级专项赛的项目公示', d: '2026-08-14', c: 'academics', s: '长江大学新闻网', u: 'https://news.yangtzeu.edu.cn/info/1006/37993.htm' },
    { t: '关于推荐参加第十五届“挑战杯”中国大学生创业计划竞赛参赛作品的公示', d: '2026-06-25', c: 'academics', s: '长江大学新闻网', u: 'https://news.yangtzeu.edu.cn/info/1006/37770.htm' },

    /* ---------- 生活 ---------- */
    { t: '关于做好2026年“五一”、端午期间正风肃纪工作的通知', d: '2026-04-30', c: 'life', s: '纪委监察专员办公室', u: 'https://jw.yangtzeu.edu.cn/info/1004/4674.htm' },

    /* ---------- 服务 ---------- */
    { t: '第15周学校重要会议（活动）安排表', d: '2025-12-14', c: 'services', s: '学校办公室', u: 'https://www.yangtzeu.edu.cn/nr.jsp?urltype=news.NewsContentUrl&wbtreeid=1241&wbnewsid=24966' },
    { t: '第16周学校重要会议（活动）安排表', d: '2025-12-21', c: 'services', s: '学校办公室', u: 'https://www.yangtzeu.edu.cn/nr.jsp?urltype=news.NewsContentUrl&wbtreeid=1241&wbnewsid=25021' },
    { t: '第17周学校重要会议（活动）安排表', d: '2025-12-28', c: 'services', s: '学校办公室', u: 'https://www.yangtzeu.edu.cn/nr.jsp?urltype=news.NewsContentUrl&wbtreeid=1241&wbnewsid=25050' },
    { t: '第18周学校重要会议（活动）安排表', d: '2026-01-04', c: 'services', s: '学校办公室', u: 'https://www.yangtzeu.edu.cn/nr.jsp?urltype=news.NewsContentUrl&wbtreeid=1241&wbnewsid=25084' },
    { t: '关于征集五届三次教代会议题的通知', d: '2026-01-05', c: 'services', s: '校工会', u: 'https://gh.yangtzeu.edu.cn/info/1028/2314.htm' },
    { t: '关于开展僵尸网站（信息系统）及仿冒镜像专项自查整改的通知', d: '2026-10-19', c: 'services', s: '长江大学新闻网', u: 'https://news.yangtzeu.edu.cn/info/1006/38255.htm' },
    { t: '关于进一步严明2026年中秋、国庆节期间有关纪律要求的通知', d: '2026-09-23', c: 'services', s: '纪委监察专员办公室', u: 'https://jw.yangtzeu.edu.cn/info/1004/4757.htm' },
    { t: '关于严肃2026年职称评审工作纪律的通知', d: '2026-09-17', c: 'services', s: '纪委监察专员办公室', u: 'https://jw.yangtzeu.edu.cn/info/1004/4752.htm' },
    { t: '长江大学二届党委第五轮巡察公告', d: '2026-03-31', c: 'services', s: '纪委监察专员办公室', u: 'https://jw.yangtzeu.edu.cn/content.jsp?urltype=news.NewsContentUrl&wbtreeid=1004&wbnewsid=4661' },
    { t: '关于组织开展2026年学生思想政治状况网络问卷调查的通知', d: '2026-05-25', c: 'services', s: '长江大学新闻网', u: 'https://news.yangtzeu.edu.cn/info/1006/37654.htm' },
    { t: '关于召开长江大学第五届教职工代表大会第三次全体会议的通知', d: '2026-03-25', c: 'services', s: '长江大学新闻网', u: 'https://news.yangtzeu.edu.cn/info/1006/37383.htm' },
    { t: '长江大学教代会五届三次会议提案征集通知', d: '2026-01-05', c: 'services', s: '校工会', u: 'https://gh.yangtzeu.edu.cn/info/1028/2313.htm' },
    { t: '关于做好2026年元旦春节期间正风肃纪工作的通知', d: '2025-12-30', c: 'services', s: '纪委监察专员办公室', u: 'https://jw.yangtzeu.edu.cn/info/1004/4569.htm' },
    { t: '关于开展2025年度机关及直属单位工作满意度集中评价的通知', d: '2025-12-10', c: 'services', s: '长江大学新闻网', u: 'https://news.yangtzeu.edu.cn/info/1006/37003.htm' },
    { t: '长江大学二届党委第四轮巡察公告', d: '2025-11-06', c: 'services', s: '长江大学新闻网', u: 'https://news.yangtzeu.edu.cn/info/1006/36857.htm' },
    { t: '关于开展2024年度专业技术职务评聘工作的通知', d: '2024-09-30', c: 'services', s: '人事处', u: 'https://rsc.yangtzeu.edu.cn/info/1080/2591.htm' },
    { t: '关于加强车辆和人员门禁通行管控的通知', d: '2024-12-06', c: 'services', s: '保卫处', u: 'https://bwc.yangtzeu.edu.cn/info/1058/3571.htm' },
    { t: '关于公开征询长江大学“十五五”规划编制意见建议的公告', d: '2025-08-19', c: 'services', s: '发展规划处', u: 'https://development.yangtzeu.edu.cn/info/1003/4178.htm' },
    { t: '关于举办“消防安全隐患随手拍”活动的通知', d: '2025-06-04', c: 'services', s: '保卫处', u: 'https://bwc.yangtzeu.edu.cn/info/1058/3701.htm' },

    /* ---------- 补充：讲座 ---------- */
    { t: '关于举办树立和践行正确政绩观学习教育读书班专题辅导报告会的通知', d: '2026-03-23', c: 'lectures', s: '长江大学新闻网', u: 'https://news.yangtzeu.edu.cn/info/1006/37367.htm' },
    { t: '中国矿物岩石地球化学学会2026年岩石学与地球动力学青年学术论坛（第二号通知）', d: '2026-02-10', c: 'lectures', s: '科学技术发展研究院', u: 'https://kxyj.yangtzeu.edu.cn/info/1097/9025.htm' },
    { t: '关于召开第2届非常规储层岩石物理及测井技术创新长江国际论坛暨第6届SPWLA-SW学术年会的通知（二号通知）', d: '2025-12-23', c: 'lectures', s: '地球物理与石油资源学院', u: 'https://dqwl.yangtzeu.edu.cn/info/1139/7208.htm' },
    { t: '非常规油气地球物理与应用技术国际研讨会（二号通知）', d: '2025-12-08', c: 'lectures', s: '地球物理与石油资源学院', u: 'https://dqwl.yangtzeu.edu.cn/info/1139/7193.htm' },
    { t: '湖北省机械工程学会机械设计与传动专业委员会2025年第三十三届学术年会通知', d: '2025-11-24', c: 'lectures', s: '机械工程学院', u: 'https://jxgc.yangtzeu.edu.cn/info/1321/8892.htm' },
    { t: '第二届作物分子生理与进化国际研讨会会议通知', d: '2025-08-27', c: 'lectures', s: '科学技术发展研究院', u: 'https://kxyj.yangtzeu.edu.cn/info/1097/8776.htm' },
    { t: '关于召开第三届复杂油气藏开发与连续油管技术研讨会的通知', d: '2025-04-21', c: 'lectures', s: '机械工程学院', u: 'https://jxgc.yangtzeu.edu.cn/info/1321/8549.htm' },
    { t: '第十九届全国有机地球化学学术会议（第一号通知）', d: '2025-04-15', c: 'lectures', s: '科学技术发展研究院', u: 'https://kxyj.yangtzeu.edu.cn/info/1097/8576.htm' },

    /* ---------- 补充：学业 ---------- */
    { t: '关于严肃2026年研究生招生考试纪律要求的通知', d: '2025-12-05', c: 'academics', s: '纪委监察专员办公室', u: 'https://jw.yangtzeu.edu.cn/info/1004/4541.htm' },
    { t: '长江大学2026年攻读硕士学位研究生招生简章及专业目录', d: '2025-10-09', c: 'academics', s: '研究生院', u: 'https://gs.yangtzeu.edu.cn/info/1052/4794.htm' },
    { t: '关于推荐参加湖北省第十五届“挑战杯”大学生课外学术科技作品竞赛参赛作品的公示', d: '2025-04-13', c: 'academics', s: '创新创业学院', u: 'https://xywh.yangtzeu.edu.cn/info/1007/4658.htm' },
    { t: '关于做好《中华人民共和国学位法》学习宣传和贯彻落实工作的通知', d: '2024-12-26', c: 'academics', s: '长江大学新闻网', u: 'https://news.yangtzeu.edu.cn/info/1006/35695.htm' },
    { t: '【长江大学2025年研招】长江大学2025年攻读硕士学位研究生招生简章及专业目录', d: '2024-10-14', c: 'academics', s: '研究生院', u: 'https://gs.yangtzeu.edu.cn/info/1023/3846.htm' },

    /* ---------- 补充：生活 ---------- */
    { t: '关于2025—2026学年寒假期间荆州校园部分通道临时关闭的通知', d: '2026-01-21', c: 'life', s: '保卫处', u: 'https://bwc.yangtzeu.edu.cn/info/1058/3771.htm' },
    { t: '长江大学2025年教职工健康体检通知', d: '2025-06-17', c: 'life', s: '校工会', u: 'https://gh.yangtzeu.edu.cn/info/1028/2251.htm' },
    { t: '致全省学生家长的一封消防安全信', d: '2025-07-01', c: 'life', s: '长江大学新闻网', u: 'https://news.yangtzeu.edu.cn/info/1006/36408.htm' },
    { t: '关于防范大风天气的安全温馨提示', d: '2025-03-03', c: 'life', s: '后勤保障部', u: 'https://hqbzb.yangtzeu.edu.cn/info/1011/4039.htm' },
    { t: '东校区研究生宿舍建设项目施工公告', d: '2024-12-17', c: 'life', s: '基本建设处', u: 'https://jjc.yangtzeu.edu.cn/info/1093/2156.htm' },
    { t: '关于2024-2025学年寒假相关工作安排的通知', d: '2025-01-03', c: 'life', s: '长江大学新闻网', u: 'https://news.yangtzeu.edu.cn/info/1006/35652.htm' },

    /* ---------- 补充：科研 ---------- */
    { t: '2025年度教育部重点实验室开放基金项目申报通知', d: '2025-11-11', c: 'research', s: '油气资源与勘探技术教育部重点实验室', u: 'https://kletor.yangtzeu.edu.cn/info/1046/3922.htm' },
    { t: '湿地生态与农业利用教育部工程研究中心2025年度开放课题申报通知', d: '2025-10-22', c: 'research', s: '农学院', u: 'https://nxy.yangtzeu.edu.cn/info/1019/11959.htm' },
    { t: '2024年度教育部重点实验室开放基金项目申报通知', d: '2024-10-30', c: 'research', s: '油气资源与勘探技术教育部重点实验室', u: 'https://kletor.yangtzeu.edu.cn/info/1046/3841.htm' },

    /* ---------- 补充：文体 ---------- */
    { t: '关于举办长江大学第二十二届运动会的通知', d: '2025-10-11', c: 'arts', s: '长江大学新闻网', u: 'https://news.yangtzeu.edu.cn/info/1006/36714.htm' },
    { t: '关于举办长江大学第二十一届运动会的通知', d: '2024-10-10', c: 'arts', s: '长江大学新闻网', u: 'https://news.yangtzeu.edu.cn/info/1006/35187.htm' },

    /* ---------- 补充：就业 ---------- */
    { t: '长江大学面向海内外公开招聘化学与环境工程学院院长公告', d: '2025-04-02', c: 'careers', s: '长江大学新闻网', u: 'https://news.yangtzeu.edu.cn/info/1006/35939.htm' },
    { t: '长江大学面向海内外公开招聘地球物理与石油资源学院、农学院院长公告', d: '2024-12-20', c: 'careers', s: '长江大学新闻网', u: 'https://news.yangtzeu.edu.cn/info/1006/35578.htm' },
    { t: '长江大学第四届海内外青年学者论坛直播预告', d: '2025-03-28', c: 'careers', s: '长江大学新闻网', u: 'https://news.yangtzeu.edu.cn/info/1006/35909.htm' },

    /* ---------- 补充：校园 ---------- */
    { t: '关于发布长江大学视觉形象识别系统的通知', d: '2026-01-20', c: 'campus', s: '长江大学新闻网', u: 'https://news.yangtzeu.edu.cn/info/1006/37176.htm' },
    { t: '关于公布部分校园场所重新命名的通知', d: '2025-12-30', c: 'campus', s: '长江大学新闻网', u: 'https://news.yangtzeu.edu.cn/info/1006/37100.htm' },
    { t: '关于规范使用校歌的通知', d: '2025-09-12', c: 'campus', s: '长江大学新闻网', u: 'https://news.yangtzeu.edu.cn/info/1006/36621.htm' },
    { t: '关于召开长江大学庆祝中国共产党成立104周年暨“两优一先”表彰大会的通知', d: '2025-06-25', c: 'campus', s: '长江大学新闻网', u: 'https://news.yangtzeu.edu.cn/info/1006/36383.htm' },
    { t: '2025年重阳节致全体离退休老同志的慰问信', d: '2025-10-25', c: 'campus', s: '长江大学新闻网', u: 'https://news.yangtzeu.edu.cn/info/1006/36756.htm' },
    { t: '首夺全国擂主 我校在2026“挑战杯”国赛中实现重大突破', d: '2026-10-13', c: 'campus', s: '长江大学新闻网', u: 'https://news.yangtzeu.edu.cn/info/1002/38221.htm' },
    { t: '【长江讲坛】第96讲：徐义刚院士纵论地球科学对人类文明的贡献', d: '2026-09-23', c: 'campus', s: '长江大学新闻网', u: 'https://news.yangtzeu.edu.cn/info/1002/38161.htm' },
    { t: '院士专家齐聚长大 把脉植物保护学科高质量发展', d: '2026-09-22', c: 'campus', s: '长江大学新闻网', u: 'https://news.yangtzeu.edu.cn/info/1002/38160.htm' },

    /* ---------- 补充：学习 ---------- */
    { t: '你读书 我买单——可知电子书荐购活动', d: '2024-10-29', c: 'skills', s: '图书馆', u: 'https://lib.yangtzeu.edu.cn/info/1081/4533.htm' }
  ],

  /* ---------- 校内平台导航（#/links） ----------
   * n 名称 / d 一句话说明 / u 入口地址（留空则显示「链接待补充」）
   * tag 域名或归属 / badge 角标 / tags 附带账号矩阵
   */
  links: [
    {
      group: '总入口',
      desc: '进校第一站：从官网跳到办事大厅，再靠统一身份认证打通所有业务系统',
      items: [
        {
          n: '长江大学官网', badge: '官方',
          d: '所有校内平台的总入口，也是官方新闻发布平台，可快速跳转至各系统。',
          u: 'https://www.yangtzeu.edu.cn/', tag: 'yangtzeu.edu.cn'
        },
        {
          n: '网上办事大厅', badge: '官方',
          d: '线上办事总枢纽，聚合教务、学工、财务、图书馆等各类业务系统。',
          u: 'https://ehall.yangtzeu.edu.cn/', tag: 'ehall.yangtzeu.edu.cn'
        },
        {
          n: '统一身份认证账号', badge: '账号体系',
          d: '访问绝大多数校内平台的「万能钥匙」，用于登录办事大厅、教务系统、图书馆预约等。账号由学校统一发放，忘记密码走办事大厅的找回流程。',
          u: 'https://ehall.yangtzeu.edu.cn/', tag: '随办事大厅登录'
        }
      ]
    },
    {
      group: '学习与科研',
      desc: '课表成绩、数据库、培养管理、招聘信息——本科生到研究生的高频入口',
      items: [
        {
          n: '教务处', badge: '官方',
          d: '查询课表、选课、成绩、考试报名等教务通知的核心网站。',
          u: 'https://jwc.yangtzeu.edu.cn/', tag: 'jwc.yangtzeu.edu.cn'
        },
        {
          n: '图书馆', badge: '官方',
          d: '访问知网、Web of Science 等数据库，以及预约座位、查询借阅信息的入口。其公众号也提供座位预约和数字资源服务。',
          u: 'https://lib.yangtzeu.edu.cn/', tag: 'lib.yangtzeu.edu.cn'
        },
        {
          n: '研究生院', badge: '官方',
          d: '研究生相关的培养管理与通知发布平台。',
          u: 'https://gs.yangtzeu.edu.cn/', tag: 'gs.yangtzeu.edu.cn'
        },
        {
          n: '就业信息网', badge: '官方',
          d: '获取招聘信息与就业指导服务的官方渠道。',
          u: 'http://yangtzeu.91wllm.cn/', tag: 'yangtzeu.91wllm.cn'
        }
      ]
    },
    {
      group: '资讯与媒体',
      desc: '想第一时间知道学校在发生什么，看这里',
      items: [
        {
          n: '长江大学新闻网', badge: '官方',
          d: '学校网络新闻宣传的核心门户，聚焦重大活动与教学科研动态。本站的通知类条目大量来自这里。',
          u: 'https://news.yangtzeu.edu.cn/', tag: 'news.yangtzeu.edu.cn'
        },
        {
          n: '融媒体中心矩阵', badge: '官方统筹',
          d: '由官方统筹运营的全媒体矩阵，同一事件在不同平台有不同呈现形式。',
          u: '', tag: '多平台 · 无单一入口',
          tags: ['《长江大学报》', '「长大之声」广播', '官方微信', '官方微博', '视频号', '抖音', 'B 站']
        }
      ]
    },
    {
      group: '学生生活',
      desc: '非官方的学生自运营阵地',
      items: [
        {
          n: '「长大在线」', badge: '学生团队',
          d: '由学生团队运营的综合门户，提供论坛、二手市场等生活服务功能。入口在校内传播，网址以校内公告或学长学姐分享为准。',
          u: '', tag: '校内传播 · 入口待补充'
        }
      ]
    }
  ]
};
