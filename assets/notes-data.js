/* ==========================================================================
   资料数据（唯一需要维护的地方）
   --------------------------------------------------------------------------
   新增一份资料：在下面的数组里加一条对象即可，首页会自动生成卡片、标签筛选和搜索。
   字段说明：
     id      唯一标识，短横线小写，用于搜索锚点，不要重复
     title   卡片标题
     kicker  卡片上方的分类小字（可选，留空则不显示）
     desc    一句话摘要
     href    相对路径，例如 "notes/xxx.html"
     tags    标签数组，首页的筛选按钮由所有标签自动汇总生成
     added   加入时间 YYYY-MM-DD，列表按它倒序排列
     minutes 篇幅提示，例如 "约 10 分钟"、"9 篇 · 约 45 分钟"
   ========================================================================== */
window.NOTES = [
  {
    id: 'mysql-innodb',
    title: 'MySQL InnoDB 引擎学习笔记（6.1 ~ 6.4）',
    kicker: '数据库 · InnoDB 引擎',
    desc: '10 张矢量图解串联逻辑存储五层结构、内存四大区、磁盘与后台线程、Redo/Undo（WAL）及 MVCC（隐藏字段、版本链、ReadView），附双互动模拟器、10 道高频面试题与 10 题打卡。',
    href: 'notes/mysql-innodb-notes.html',
    tags: ['数据库', 'MySQL', 'InnoDB', 'MVCC', '面试'],
    added: '2026-12-03',
    minutes: '7 章 · 约 45 分钟'
  },
  {
    id: 'linux-basics',
    title: 'Linux / Ubuntu 常用命令与操作笔记',
    kicker: '系统运维 · Ubuntu 命令速查',
    desc: '纯 Ubuntu 命令速查笔记：10 章 62 项常用操作，覆盖目录文件、重定向管道、find/grep/sed/awk、vim、用户权限、tar/zip、apt/systemctl/crontab、进程监控、Netplan/ufw/ssh/rsync/curl，每条均列清作用、语法、参数表与示例。',
    href: 'notes/linux-notes.html',
    tags: ['系统', 'Linux', 'Ubuntu', '命令'],
    added: '2026-12-04',
    minutes: '10 章 · 62 项操作'
  },
  {
    id: 'mysql-lock',
    title: 'MySQL 锁机制学习笔记（5.1 ~ 5.4）',
    kicker: '数据库 · 锁机制',
    desc: '覆盖全局锁、表锁（读/写锁）、元数据锁 MDL、意向锁 IS/IX、InnoDB 行级锁（S/X）、stu 表四组双客户端实验及间隙锁与临键锁，附兼容矩阵、9 大避坑与自测打卡。',
    href: 'notes/mysql-lock-notes.html',
    tags: ['数据库', 'MySQL', '锁', 'InnoDB', '面试'],
    added: '2026-12-02',
    minutes: '9 章 · 约 40 分钟'
  },
  {
    id: 'mysql-stored-procedure',
    title: 'MySQL 存储过程与存储函数学习笔记',
    kicker: '数据库 · 存储过程与函数',
    desc: '覆盖 4.2 存储过程与 4.3 存储函数全章：基本语法、三类变量、if/case 分支、IN/OUT/INOUT 参数、三种循环、游标与 Handler、1418 报错，附双互动模拟器与自测打卡。',
    href: 'notes/mysql-stored-procedure-notes.html',
    tags: ['数据库', 'MySQL', 'SQL', '存储过程', '面试'],
    added: '2026-12-01',
    minutes: '8 章 · 约 40 分钟'
  },
  {
    id: 'sql-optimization',
    title: 'SQL 优化笔记（七个主题图解）',
    kicker: '数据库 · SQL 优化',
    desc: '插入优化、主键优化（页分裂与页合并）、排序、分组、深分页、count 计数与行锁更新七大主题，按原理图解、执行计划对比与脚本代码逐章展开。',
    href: 'notes/sql-optimization-notes.html',
    tags: ['数据库', 'MySQL', 'SQL', '优化', '面试'],
    added: '2026-11-30',
    minutes: '7 篇 · 约 35 分钟'
  },
  {
    id: 'mysql-index',
    title: 'MySQL 索引系统学习笔记',
    kicker: '数据库 · 索引专题',
    desc: '从建索引、EXPLAIN 实操讲到 B+ 树、最左前缀、回表与覆盖索引，把「会写」和「知道为什么快」连成一条线。',
    href: 'notes/mysql-index-notes.html',
    tags: ['数据库', 'MySQL', '索引', '面试'],
    added: '2026-11-28',
    minutes: '深度长文'
  },  {
    id: 'mysql',
    title: 'MySQL 数据库操作笔记（九篇合集）',
    kicker: '数据库 · 笔记合集',
    desc: 'DDL、DML、DQL、DCL 四篇打底，再补进阶用法、函数、事务与多表操作，按「先会用 → 再懂规矩 → 最后会避坑」的顺序排好。',
    href: 'notes/mysql-notes.html',
    tags: ['数据库', 'MySQL', 'SQL', '面试'],
    added: '2026-11-28',
    minutes: '9 篇 · 约 45 分钟'
  },
  {
    id: 'http',
    title: 'HTTP 协议通俗学习笔记',
    kicker: '网络协议 · 图解与实战',
    desc: '9 大主题图解 HTTP：一问一答全景、URL 彩色拆解、请求/响应报文解剖、方法安全与幂等、可筛选状态码、Cookie/Session/Token、缓存与跨域，附 5 场景交互解剖台、FastAPI 对照代码与自测 6 题。',
    href: 'notes/http-protocol-notes.html',
    tags: ['网络', '应用层', 'HTTP', 'FastAPI', '面试', '自测'],
    added: '2026-12-01',
    minutes: '9 章 · 约 15 分钟'
  },
  {
    id: 'tcp-flow',
    title: 'TCP 开发流程图',
    kicker: '网络协议 · 图解',
    desc: '服务端与客户端两条泳道，把 socket/bind/listen/accept 与 connect/close 对应到内核状态迁移，并标出 ①–⑤ 五处最容易翻车的坑。',
    href: 'notes/tcp-flow-chart.html',
    tags: ['网络', '传输层', 'TCP', '图解'],
    added: '2026-11-06',
    minutes: '1 张流程图'
  },
  {
    id: 'tcp',
    title: 'TCP 协议学习笔记',
    kicker: '网络协议 · RFC 9293 基准',
    desc: '以 RFC 9293 为准绳重写：16 章从速览、握手挥手讲到可靠传输、流控拥塞、报文段结构，附易错点、面试题、参数速查、自测十题与抓包验证。',
    href: 'notes/tcp-protocol-notes.html',
    tags: ['网络', '传输层', 'TCP', '面试', '自测'],
    added: '2026-11-06',
    minutes: '16 章 · 约 25 分钟'
  }
];
