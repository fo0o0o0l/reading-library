/* ==========================================================================
   资料与分类数据（日常唯一需要维护的文件）
   --------------------------------------------------------------------------
   一、新增一个左侧分类目录：
       在 window.CATEGORIES 数组里追加一个对象即可：
         id    分类唯一标识（英文小写/短横线，如 'redis'、'java'、'algo'）
         name  左侧目录与页头显示的名称（如 'Redis'、'算法'）
         desc  分类页副标题简介（可选）
         icon  内置图标键：'net' | 'db' | 'sys' | 'algo' | 'flow' | 'code' | 'book' | 'def'
         tone  主题色键：'net' | 'db' | 'sys' | 'algo' | 'def'

   二、新增一篇笔记：
       在 window.NOTES 数组里追加一条对象即可，填好 category 对应上面的分类 id。
       字段说明：
         id       唯一标识，短横线小写，不要重复
         category 所属分类 id（对应 CATEGORIES 中的 id）
         title    卡片标题
         kicker   卡片上方的细分类小字（可选，留空则自动用所属分类名）
         desc     一句话摘要
         href     相对路径，例如 "notes/xxx.html"
         tags     标签数组（用于卡片展示与全局搜索高亮）
         added    加入时间 YYYY-MM-DD，列表按它倒序排列
         minutes  篇幅提示，例如 "约 10 分钟"、"7 章 · 约 45 分钟"
   ========================================================================== */

window.LIBRARY_CONFIG = {
  // 全新打开主页时默认显示的分类 id（对应下面 CATEGORIES 里的某一项，或填 'all' 显示全部）
  defaultCategory: 'protocol'
};

window.CATEGORIES = [
  {
    id: 'protocol',
    name: '协议',
    desc: 'TCP / UDP / HTTP / HTTPS 协议原理、开发流程图解与抓包实战',
    icon: 'flow',
    tone: 'algo'
  },
  {
    id: 'cs-network',
    name: '计算机网络',
    desc: '计算机网络体系结构、交换方式、性能指标、物理层及各层原理图解',
    icon: 'net',
    tone: 'net'
  },
  {
    id: 'mysql',
    name: 'MySQL',
    desc: '基础操作、索引原理、SQL 优化、存储过程、锁机制与 InnoDB 引擎',
    icon: 'db',
    tone: 'db'
  },
  {
    id: 'linux',
    name: 'Linux',
    desc: 'Ubuntu 常用命令、管道检索、用户权限、服务管理与网络配置速查',
    icon: 'sys',
    tone: 'sys'
  }
];

window.NOTES = [
  {
    id: 'cn-dns-cdn',
    category: 'cs-network',
    title: '应用层 · DNS 域名系统与 CDN 调度（图解笔记）',
    kicker: '计算机网络 · 应用层',
    desc: '域名倒置树与四类服务器分工、递归/迭代完整时序与本地缓存优先级、六大记录类型与 TTL 迁移 SOP、UDP/TCP 53 切换、CDN CNAME+GSLB 智能调度、DoH/DoT 防劫持、终端/Python 实操与 5 步故障排查。',
    href: 'notes/cn-dns-cdn-notes.html',
    tags: ['计算机网络', '应用层', '协议', 'DNS', 'CDN', 'DoH', '图解'],
    added: '2026-12-19',
    minutes: '7 节 · 3 张图解'
  },
  {
    id: 'cn-datalink-layer',
    category: 'cs-network',
    title: '第 3 章 · 数据链路层笔记（图解笔记）',
    kicker: '计算机网络 · 第 3 章',
    desc: '封装成帧与字节/零比特透明传输、CRC 模 2 除法算例、停止-等待/GBN/SR 可靠传输与窗口上限解析、PPP 帧格式、CSMA/CD 与无线 CSMA/CA、MAC 地址与以太网 V2 帧、交换机自学习转发、VLAN/STP 及冲突域/广播域隔离总表。',
    href: 'notes/cn-datalink-layer-notes.html',
    tags: ['计算机网络', '数据链路层', 'CRC', 'CSMA', '交换机', 'VLAN', '图解'],
    added: '2026-12-19',
    minutes: '8 节 · 9 张图解'
  },
  {
    id: 'https',
    category: 'protocol',
    title: 'HTTPS / TLS 握手与性能优化笔记（九篇专题合集）',
    kicker: '协议 · TLS 1.2 / 1.3 图解',
    desc: '仿 MDN 纯白分组文档流 + 8 张 SVG 图解 + One Dark 代码块：加密组合拳与 CA 信任链、RSA 与 ECDHE 握手全解析（前向保密/False Start）、TLS 1.3 与抓包原理、软硬件/协议/证书/OCSP Stapling 优化、Session ID/Ticket/PSK 会话复用、Nginx/OpenSSL/Python 实操及 6 场景交互解剖台与 14 题自测。',
    href: 'notes/https-protocol-notes.html',
    tags: ['协议', 'HTTPS', 'TLS', 'RSA', 'ECDHE', '优化', '面试'],
    added: '2026-12-11',
    minutes: '9 篇 · 8 张图解'
  },
  {
    id: 'udp',
    category: 'protocol',
    title: 'UDP 协议与开发流程（图解精简版）',
    kicker: '协议 · RFC 768 图解',
    desc: '协议原理与 Socket 双泳道流程图合一：4 大核心特点、8 字节首部与伪首部校验和、面向报文与 1472B MTU 分片边界、Python 风格 Socket 示例与 4 个实战坑、TCP 对比、QUIC/KCP 可靠化思路及 6 题自测。',
    href: 'notes/udp-protocol-notes.html',
    tags: ['协议', 'UDP', 'Socket', 'QUIC', '图解'],
    added: '2026-12-09',
    minutes: '7 章 · 5 张图解'
  },
  {
    id: 'cn-overview',
    category: 'cs-network',
    title: '第 1 章 · 计算机网络基础概述（图解笔记）',
    kicker: '计算机网络 · 第 1 章',
    desc: '电路/报文/分组三种交换方式时序图解、五大分类与四种拓扑、速率/带宽/吞吐量/时延/RTT/利用率/丢包率 8 大性能指标，以及 OSI/TCP-IP/五层模型封装解封装与核心术语。',
    href: 'notes/cn-overview-notes.html',
    tags: ['计算机网络', '交换方式', '性能指标', '体系结构', '图解'],
    added: '2026-12-07',
    minutes: '4 节 · 7 张图解'
  },
  {
    id: 'cn-physical-layer',
    category: 'cs-network',
    title: '第 2 章 · 物理层笔记（图解笔记）',
    kicker: '计算机网络 · 第 2 章',
    desc: '物理层四大特性、导引/非导引传输媒体与单/多模光纤、串并行/同步异步/单双工、NRZ/RZ/NRZI/曼彻斯特编码波形与 ASK/FSK/PSK 调制、奈氏准则与香农公式、四种信道复用及中继器/集线器。',
    href: 'notes/cn-physical-layer-notes.html',
    tags: ['计算机网络', '物理层', '编码调制', '信道复用', '图解'],
    added: '2026-12-07',
    minutes: '7 节 · 6 张图解'
  },
  {
    id: 'mysql-admin-tools',
    category: 'mysql',
    title: 'MySQL 管理与常用工具笔记（7.1 ~ 7.2）',
    kicker: 'MySQL · 管理与工具',
    desc: '4 个自带系统库（mysql / information_schema / performance_schema / sys）与 6 组命令行工具（mysql / mysqladmin / mysqlbinlog / mysqlshow / mysqldump / mysqlimport / source），附 Error 1290 排错、按场景选工具速查与 6 条避坑。',
    href: 'notes/mysql-admin-tools-notes.html',
    tags: ['数据库', 'MySQL', '运维', '备份', '工具'],
    added: '2026-12-05',
    minutes: '8 节 · 约 20 分钟'
  },
  {
    id: 'mysql-innodb',
    category: 'mysql',
    title: 'MySQL InnoDB 引擎学习笔记（6.1 ~ 6.4）',
    kicker: 'MySQL · InnoDB 引擎',
    desc: '10 张矢量图解串联逻辑存储五层结构、内存四大区、磁盘与后台线程、Redo/Undo（WAL）及 MVCC（隐藏字段、版本链、ReadView），附双互动模拟器、10 道高频面试题与 10 题打卡。',
    href: 'notes/mysql-innodb-notes.html',
    tags: ['数据库', 'MySQL', 'InnoDB', 'MVCC', '面试'],
    added: '2026-12-03',
    minutes: '7 章 · 约 45 分钟'
  },
  {
    id: 'linux-basics',
    category: 'linux',
    title: 'Linux / Ubuntu 常用命令与操作笔记',
    kicker: 'Linux · Ubuntu 命令速查',
    desc: '纯 Ubuntu 命令速查笔记：10 章 62 项常用操作，覆盖目录文件、重定向管道、find/grep/sed/awk、vim、用户权限、tar/zip、apt/systemctl/crontab、进程监控、Netplan/ufw/ssh/rsync/curl，每条均列清作用、语法、参数表与示例。',
    href: 'notes/linux-notes.html',
    tags: ['系统', 'Linux', 'Ubuntu', '命令'],
    added: '2026-12-04',
    minutes: '10 章 · 62 项操作'
  },
  {
    id: 'mysql-lock',
    category: 'mysql',
    title: 'MySQL 锁机制学习笔记（5.1 ~ 5.4）',
    kicker: 'MySQL · 锁机制',
    desc: '覆盖全局锁、表锁（读/写锁）、元数据锁 MDL、意向锁 IS/IX、InnoDB 行级锁（S/X）、stu 表四组双客户端实验及间隙锁与临键锁，附兼容矩阵、9 大避坑与自测打卡。',
    href: 'notes/mysql-lock-notes.html',
    tags: ['数据库', 'MySQL', '锁', 'InnoDB', '面试'],
    added: '2026-12-02',
    minutes: '9 章 · 约 40 分钟'
  },
  {
    id: 'mysql-stored-procedure',
    category: 'mysql',
    title: 'MySQL 存储过程与存储函数学习笔记',
    kicker: 'MySQL · 存储过程与函数',
    desc: '覆盖 4.2 存储过程与 4.3 存储函数全章：基本语法、三类变量、if/case 分支、IN/OUT/INOUT 参数、三种循环、游标与 Handler、1418 报错，附双互动模拟器与自测打卡。',
    href: 'notes/mysql-stored-procedure-notes.html',
    tags: ['数据库', 'MySQL', 'SQL', '存储过程', '面试'],
    added: '2026-12-01',
    minutes: '8 章 · 约 40 分钟'
  },
  {
    id: 'sql-optimization',
    category: 'mysql',
    title: 'SQL 优化笔记（七个主题图解）',
    kicker: 'MySQL · SQL 优化',
    desc: '插入优化、主键优化（页分裂与页合并）、排序、分组、深分页、count 计数与行锁更新七大主题，按原理图解、执行计划对比与脚本代码逐章展开。',
    href: 'notes/sql-optimization-notes.html',
    tags: ['数据库', 'MySQL', 'SQL', '优化', '面试'],
    added: '2026-11-30',
    minutes: '7 篇 · 约 35 分钟'
  },
  {
    id: 'mysql-index',
    category: 'mysql',
    title: 'MySQL 索引系统学习笔记',
    kicker: 'MySQL · 索引专题',
    desc: '从建索引、EXPLAIN 实操讲到 B+ 树、最左前缀、回表与覆盖索引，把「会写」和「知道为什么快」连成一条线。',
    href: 'notes/mysql-index-notes.html',
    tags: ['数据库', 'MySQL', '索引', '面试'],
    added: '2026-11-28',
    minutes: '深度长文'
  },
  {
    id: 'mysql',
    category: 'mysql',
    title: 'MySQL 数据库操作笔记（九篇合集）',
    kicker: 'MySQL · 笔记合集',
    desc: 'DDL、DML、DQL、DCL 四篇打底，再补进阶用法、函数、事务与多表操作，按「先会用 → 再懂规矩 → 最后会避坑」的顺序排好。',
    href: 'notes/mysql-notes.html',
    tags: ['数据库', 'MySQL', 'SQL', '面试'],
    added: '2026-11-28',
    minutes: '9 篇 · 约 45 分钟'
  },
  {
    id: 'http',
    category: 'protocol',
    title: 'HTTP 协议系统学习笔记（十二篇专题合集）',
    kicker: '协议 · RFC 基准十二篇合集',
    desc: '按专题分篇阅读（仿 MDN 纯白分组目录文档流 + One Dark 代码块）：URL 与报文、Header 字典、状态码、Cookie/Session/JWT、缓存、分块与上传、CORS、HTTPS/TLS 与演进、代理与 WebSocket/SSE、下载/httpx/幂等/Webhook/Nginx 排错、OAuth 2.0 与安全头，附 7 场景解剖台与 15 题自测。',
    href: 'notes/http-protocol-notes.html',
    tags: ['协议', '网络', '应用层', 'HTTP', 'FastAPI', '面试', '自测'],
    added: '2026-12-10',
    minutes: '12 篇 · 分章合集'
  },
  {
    id: 'tcp-flow',
    category: 'protocol',
    title: 'TCP 多线程并发开发流程图',
    kicker: '协议 · 多线程并发图解',
    desc: '主线程监听 accept 派发 ↔ 工作线程/线程池并发读写 ↔ 多客户端接入三泳道图解，附 Python threading 与 ThreadPoolExecutor 精简示例、并发模型对比及 6 大多线程避坑。',
    href: 'notes/tcp-flow-chart.html',
    tags: ['协议', '传输层', 'TCP', '多线程', 'Socket', '图解'],
    added: '2026-12-09',
    minutes: '三泳道图解 + Python 示例'
  },
  {
    id: 'tcp',
    category: 'protocol',
    title: 'TCP 协议学习笔记（图解精简版）',
    kicker: '协议 · RFC 9293 图解',
    desc: '清爽白底 10 章 7 张图解：4 大核心特点、20 字节首部、三次握手、四次挥手与 TIME_WAIT、快重传与 SACK、滑动窗口、拥塞控制曲线、Socket 精简流程图与 Python 示例、参数速查及 8 题自测。',
    href: 'notes/tcp-protocol-notes.html',
    tags: ['协议', '传输层', 'TCP', 'Socket', '图解', '面试', '自测'],
    added: '2026-11-06',
    minutes: '10 章 · 7 张图解'
  }
];
