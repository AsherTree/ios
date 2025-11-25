import { WeeklyPlan } from './types';

export const TRANSLATIONS = {
  zh: {
    nav: {
      dashboard: '今日',
      plan: '计划',
      tutor: '导师',
      interview: '面试',
      settings: '设置'
    },
    dashboard: {
      title: '仪表盘',
      subtitle: 'Java 高级工程师进阶之路',
      overallProgress: '总体进度',
      start: '开始',
      goal: '目标',
      upNext: '待办任务',
      markDone: '标记为完成',
      takeQuiz: '开始测验学习',
      time: '时长',
      allCaughtUp: '任务已清空！',
      keepItUp: '干得漂亮，继续保持计划。'
    },
    plan: {
      title: '课程表',
      subtitle: '6个月详细学习路线图',
      week: '第',
      done: '已完成',
      quizBtn: '测验'
    },
    tutor: {
      title: 'AI 导师',
      welcome: '你好！我是你的 Java AI 导师。你可以问我学习计划中的任何概念。',
      placeholder: '询问关于 synchronized, JVM...',
      send: '发送'
    },
    interview: {
      title: '模拟面试',
      subtitle: '语音 & 文字智能评估',
      readyTitle: '准备好练习了吗？',
      readyDesc: '我会根据你目前的学习进度，随机抽取一道面试题。支持语音回答。',
      startBtn: '开始面试',
      questionLabel: '面试题',
      placeholder: '在这里输入你的回答 (或点击麦克风说话)...',
      submitBtn: '提交回答',
      skipBtn: '跳过 / 取消',
      feedbackTitle: '面试反馈',
      nextBtn: '下一题',
      listening: '正在听...',
      speak: '朗读题目'
    },
    quiz: {
      loading: '正在生成题目...',
      correct: '回答正确！',
      incorrect: '回答错误',
      explanation: '解析',
      next: '完成学习'
    },
    settings: {
      title: '设置',
      aboutTitle: '关于',
      version: '版本 v1.1.0',
      description: '专为 Java 高级工程师面试准备。数据存储在本地浏览器中。',
      language: '语言 / Language',
      resetBtn: '重置应用数据',
      resetConfirm: '确定要重置所有进度吗？'
    }
  },
  en: {
    nav: {
      dashboard: 'Today',
      plan: 'Plan',
      tutor: 'Tutor',
      interview: 'Interview',
      settings: 'Settings'
    },
    dashboard: {
      title: 'Dashboard',
      subtitle: 'Road to Senior Engineer',
      overallProgress: 'Overall Progress',
      start: 'Start',
      goal: 'Goal',
      upNext: 'Up Next',
      markDone: 'Mark as Done',
      takeQuiz: 'Take Quiz to Learn',
      time: 'Time',
      allCaughtUp: 'All Caught Up!',
      keepItUp: 'Great job keeping up with the schedule.'
    },
    plan: {
      title: 'Curriculum',
      subtitle: '6-month detailed roadmap',
      week: 'Week',
      done: 'Done',
      quizBtn: 'Quiz'
    },
    tutor: {
      title: 'AI Tutor',
      welcome: 'Hello! I am your Java AI Tutor. Ask me about any concept in your study plan.',
      placeholder: 'Ask about synchronized, JVM...',
      send: 'Send'
    },
    interview: {
      title: 'Mock Interview',
      subtitle: 'Voice & Text Assessment',
      readyTitle: 'Ready to practice?',
      readyDesc: 'I will ask you a question based on your current study plan progress. Voice input supported.',
      startBtn: 'Start Interview',
      questionLabel: 'Question',
      placeholder: 'Type your answer here (or use mic)...',
      submitBtn: 'Submit Answer',
      skipBtn: 'Skip / Cancel',
      feedbackTitle: 'Feedback',
      nextBtn: 'Next Question',
      listening: 'Listening...',
      speak: 'Read Question'
    },
    quiz: {
      loading: 'Generating Quiz...',
      correct: 'Correct!',
      incorrect: 'Incorrect',
      explanation: 'Explanation',
      next: 'Complete Task'
    },
    settings: {
      title: 'Settings',
      aboutTitle: 'About',
      version: 'JavaMaster v1.1.0',
      description: 'Designed for Senior Java Engineer Interview Prep. Data is stored in your browser\'s LocalStorage.',
      language: 'Language',
      resetBtn: 'Reset Application Data',
      resetConfirm: 'Reset all progress?'
    }
  }
};

// Updated dates to start from Dec 2025 as requested
export const STUDY_PLAN: WeeklyPlan[] = [
  {
    id: 'week-1',
    title: '第一周: Java线程基础',
    dateRange: '2025.12.01 – 12.07',
    tasks: [
      { id: 'w1-d1', day: '周一', date: '12.01', topic: 'Java线程基础', detail: '理解线程生命周期，创建线程的几种方式', resource: '尚硅谷并发编程P1-5', output: '笔记：线程的5种状态转换', hours: 2 },
      { id: 'w1-d2', day: '周二', date: '12.02', topic: 'synchronized关键字', detail: 'synchronized的实现原理，锁升级过程', resource: '《Java并发编程实战》第2章', output: '代码：synchronized同步块测试', hours: 2 },
      { id: 'w1-d3', day: '周三', date: '12.03', topic: 'volatile关键字', detail: 'volatile的内存语义，禁止指令重排序', resource: '极客时间《Java并发》第3讲', output: '博客：volatile为什么不能保证原子性', hours: 2 },
      { id: 'w1-d4', day: '周四', date: '12.04', topic: '单例模式', detail: '手写DCL双重检查锁单例，解释volatile作用', resource: '《Java并发编程实战》第3章', output: '代码：单例模式的几种实现对比', hours: 2 },
      { id: 'w1-d5', day: '周五', date: '12.05', topic: '线程安全', detail: '理解线程安全的概念，常见线程安全问题', resource: '《Java并发编程实战》第4章', output: '笔记：线程安全的实现方式', hours: 2 },
      { id: 'w1-d6', day: '周六', date: '12.06', topic: '练习', detail: '多线程环境下计数器实现', resource: '-', output: '代码：AtomicInteger vs synchronized对比', hours: 3 },
      { id: 'w1-d7', day: '周日', date: '12.07', topic: '总结', detail: '整理本周学习内容', resource: '-', output: '思维导图：线程基础概念', hours: 3 },
    ]
  },
  {
    id: 'week-2',
    title: '第二周: Lock接口与AQS',
    dateRange: '2025.12.08 – 12.14',
    tasks: [
      { id: 'w2-d1', day: '周一', date: '12.08', topic: 'Lock接口', detail: 'ReentrantLock与synchronized对比', resource: '极客时间《Java并发》第5讲', output: '代码：ReentrantLock的基本使用', hours: 2 },
      { id: 'w2-d2', day: '周二', date: '12.09', topic: 'AQS原理', detail: 'AbstractQueuedSynchronizer工作原理', resource: '《Java并发编程实战》第14章', output: '笔记：AQS队列结构分析', hours: 2 },
      { id: 'w2-d3', day: '周三', date: '12.10', topic: '读写锁', detail: 'ReentrantReadWriteLock的使用场景', resource: '尚硅谷并发编程P20-22', output: '代码：读写锁性能测试', hours: 2 },
      { id: 'w2-d4', day: '周四', date: '12.11', topic: 'Condition', detail: 'Condition的await/signal机制', resource: '《Java并发编程实战》第14章', output: '代码：生产者消费者模式', hours: 2 },
      { id: 'w2-d5', day: '周五', date: '12.12', topic: '信号量', detail: 'Semaphore的使用，限流场景', resource: '极客时间《Java并发》第6讲', output: '代码：线程池大小控制', hours: 2 },
      { id: 'w2-d6', day: '周六', date: '12.13', topic: '练习', detail: '自定义阻塞队列实现', resource: '-', output: '代码：ArrayBlockingQueue简化版', hours: 3 },
      { id: 'w2-d7', day: '周日', date: '12.14', topic: '总结', detail: 'Lock相关API对比总结', resource: '-', output: '表格：synchronized vs Lock对比', hours: 3 },
    ]
  },
  {
    id: 'week-3',
    title: '第三周: 线程池深度解析',
    dateRange: '2025.12.15 – 12.21',
    tasks: [
      { id: 'w3-d1', day: '周一', date: '12.15', topic: '线程池基础', detail: 'ThreadPoolExecutor 7大参数详解', resource: '极客时间《Java并发》第8讲', output: '笔记：线程池7个参数详解', hours: 2 },
      { id: 'w3-d2', day: '周二', date: '12.16', topic: '线程池创建', detail: '自定义线程池，监控线程池状态', resource: '《Java并发编程实战》第9章', output: '代码：自定义线程池工具类', hours: 2 },
      { id: 'w3-d3', day: '周三', date: '12.17', topic: '拒绝策略', detail: '4种拒绝策略适用场景', resource: '尚硅谷P25-27', output: '笔记：拒绝策略选择', hours: 2 },
      { id: 'w3-d4', day: '周四', date: '12.18', topic: 'Callable/Future', detail: '异步计算结果获取', resource: '《Java并发编程实战》第5章', output: '代码：Future模式实现', hours: 2 },
      { id: 'w3-d5', day: '周五', date: '12.19', topic: 'CompletableFuture', detail: '异步编排，链式调用', resource: '极客时间《Java并发》第9讲', output: '代码：并行调用多个服务', hours: 2 },
      { id: 'w3-d6', day: '周六', date: '12.20', topic: '练习', detail: '线程池监控系统', resource: '-', output: '代码：线程池监控仪表盘', hours: 3 },
      { id: 'w3-d7', day: '周日', date: '12.21', topic: '总结', detail: '线程池最佳实践总结', resource: '-', output: '文章：如何正确配置线程池', hours: 3 },
    ]
  },
  {
    id: 'week-4',
    title: '第四周: JVM内存与GC基础',
    dateRange: '2025.12.22 – 12.28',
    tasks: [
      { id: 'w4-d1', day: '周一', date: '12.22', topic: 'JVM内存结构', detail: '堆、栈、方法区、程序计数器', resource: '马士兵JVM P1-3', output: '笔记：JVM内存区域划分', hours: 2 },
      { id: 'w4-d2', day: '周二', date: '12.23', topic: '对象创建过程', detail: '对象创建、内存布局、访问定位', resource: '《深入理解JVM》第3章', output: '笔记：对象创建过程', hours: 2 },
      { id: 'w4-d3', day: '周三', date: '12.24', topic: '垃圾回收算法', detail: '标记-清除、标记-整理、复制算法', resource: '极客时间', output: '笔记：GC算法优缺点', hours: 2 },
      { id: 'w4-d4', day: '周四', date: '12.25', topic: '垃圾收集器', detail: 'Serial, Parallel, CMS, G1', resource: '《深入理解JVM》第3章', output: '笔记：各收集器适用场景', hours: 2 },
      { id: 'w4-d5', day: '周五', date: '12.26', topic: 'GC日志分析', detail: '使用jstat, jmap查看GC', resource: 'Oracle文档', output: '实践：分析GC日志', hours: 2 },
      { id: 'w4-d6', day: '周六', date: '12.27', topic: '练习', detail: 'JVM参数调优实践', resource: '-', output: '代码：性能对比测试', hours: 3 },
      { id: 'w4-d7', day: '周日', date: '12.28', topic: '总结', detail: 'JVM调优思路总结', resource: '-', output: '思维导图：JVM调优流程', hours: 3 },
    ]
  },
  {
    id: 'week-5',
    title: '第五周: JVM高级特性与调优',
    dateRange: '2025.12.29 – 01.04',
    tasks: [
      { id: 'w5-d1', day: '周一', date: '12.29', topic: 'G1垃圾收集器', detail: 'G1的特点、工作原理', resource: '极客时间', output: '笔记：G1与其他对比', hours: 2 },
      { id: 'w5-d2', day: '周二', date: '12.30', topic: 'ZGC', detail: 'ZGC的设计理念、性能特点', resource: 'Oracle ZGC文档', output: '笔记：ZGC与G1对比', hours: 2 },
      { id: 'w5-d3', day: '周三', date: '12.31', topic: 'JVM调优参数', detail: '-Xmx, -Xms, -XX:+UseG1GC等', resource: '《深入理解JVM》', output: '笔记：常用JVM参数', hours: 2 },
      { id: 'w5-d4', day: '周四', date: '01.01', topic: 'OOM分析', detail: '堆溢出、栈溢出、方法区溢出', resource: '马士兵JVM', output: '代码：复现各种OOM', hours: 2 },
      { id: 'w5-d5', day: '周五', date: '01.02', topic: 'Arthas使用', detail: '线上问题诊断工具', resource: 'Arthas文档', output: '实践：Arthas监控应用', hours: 2 },
      { id: 'w5-d6', day: '周六', date: '01.03', topic: '练习', detail: 'JVM性能监控系统', resource: '-', output: '代码：JVM监控仪表盘', hours: 3 },
      { id: 'w5-d7', day: '周日', date: '01.04', topic: '总结', detail: 'JVM调优实战经验', resource: '-', output: '文章：JVM调优最佳实践', hours: 3 },
    ]
  },
  {
    id: 'week-6',
    title: '第六周: 多线程项目实战',
    dateRange: '2026.01.05 – 01.11',
    tasks: [
      { id: 'w6-d1', day: '周一', date: '01.05', topic: '项目启动', detail: '多线程任务调度系统设计', resource: '-', output: '架构图', hours: 2 },
      { id: 'w6-d2', day: '周二', date: '01.06', topic: '任务提交', detail: '设计任务提交接口', resource: '-', output: '代码：任务提交API', hours: 2 },
      { id: 'w6-d3', day: '周三', date: '01.07', topic: '线程池管理', detail: '实现动态线程池管理', resource: '-', output: '代码：监控功能', hours: 2 },
      { id: 'w6-d4', day: '周四', date: '01.08', topic: '任务执行', detail: '实现任务异步执行', resource: '-', output: '代码：执行引擎', hours: 2 },
      { id: 'w6-d5', day: '周五', date: '01.09', topic: '监控指标', detail: '实现线程池监控指标', resource: '-', output: '代码：监控端点', hours: 2 },
      { id: 'w6-d6', day: '周六', date: '01.10', topic: '项目完善', detail: '完善任务调度系统', resource: '-', output: '代码：完整系统', hours: 3 },
      { id: 'w6-d7', day: '周日', date: '01.11', topic: '项目总结', detail: '项目总结和优化', resource: '-', output: '文档：项目README', hours: 3 },
    ]
  },
  {
    id: 'week-9',
    title: '第九周: MySQL索引原理',
    dateRange: '2026.01.12 – 01.18',
    tasks: [
      { id: 'w9-d1', day: '周一', date: '01.12', topic: '索引原理', detail: 'B+树索引结构，聚簇索引', resource: 'MySQL实战45讲', output: '笔记：B+树原理', hours: 2 },
      { id: 'w9-d2', day: '周二', date: '01.13', topic: '索引类型', detail: '主键、唯一、组合索引', resource: '《高性能MySQL》', output: '笔记：索引使用场景', hours: 2 },
      { id: 'w9-d3', day: '周三', date: '01.14', topic: '索引选择', detail: '如何选择合适的索引列', resource: 'MySQL实战45讲', output: '实践：索引优化案例', hours: 2 },
      { id: 'w9-d4', day: '周四', date: '01.15', topic: 'EXPLAIN分析', detail: '使用EXPLAIN分析SQL执行计划', resource: '《高性能MySQL》', output: '实践：分析慢查询', hours: 2 },
      { id: 'w9-d5', day: '周五', date: '01.16', topic: '索引失效', detail: '索引失效的常见场景', resource: 'B站视频', output: '笔记：10种失效情况', hours: 2 },
      { id: 'w9-d6', day: '周六', date: '01.17', topic: '练习', detail: '索引优化练习', resource: '-', output: '代码：性能对比', hours: 3 },
      { id: 'w9-d7', day: '周日', date: '01.18', topic: '总结', detail: '索引设计最佳实践', resource: '-', output: '文章：索引设计指南', hours: 3 },
    ]
  },
  {
    id: 'week-10',
    title: '第十周: MySQL事务与锁',
    dateRange: '2026.01.19 – 01.25',
    tasks: [
      { id: 'w10-d1', day: '周一', date: '01.19', topic: '事务基础', detail: 'ACID特性，事务的隔离级别', resource: 'MySQL实战45讲', output: '笔记：隔离级别', hours: 2 },
      { id: 'w10-d2', day: '周二', date: '01.20', topic: '隔离级别', detail: '读未提交、RC、RR、串行化', resource: '《高性能MySQL》', output: '实践：演示隔离级别', hours: 2 },
      { id: 'w10-d3', day: '周三', date: '01.21', topic: 'MVCC', detail: '多版本并发控制原理', resource: 'MySQL实战45讲', output: '笔记：MVCC机制', hours: 2 },
      { id: 'w10-d4', day: '周四', date: '01.22', topic: '锁机制', detail: '表锁、行锁、意向锁', resource: '《高性能MySQL》', output: '笔记：锁类型', hours: 2 },
      { id: 'w10-d5', day: '周五', date: '01.23', topic: '死锁', detail: '死锁产生原因与避免', resource: 'MySQL实战45讲', output: '实践：模拟死锁', hours: 2 },
      { id: 'w10-d6', day: '周六', date: '01.24', topic: '练习', detail: '事务和锁的练习', resource: '-', output: '代码：事务测试', hours: 3 },
      { id: 'w10-d7', day: '周日', date: '01.25', topic: '总结', detail: '事务和锁最佳实践', resource: '-', output: '文章：事务锁指南', hours: 3 },
    ]
  },
  {
    id: 'week-11',
    title: '第十一周: SQL深度优化',
    dateRange: '2026.01.26 – 02.01',
    tasks: [
      { id: 'w11-d1', day: '周一', date: '01.26', topic: '锁类型深入', detail: '行锁、间隙锁、临键锁', resource: 'MySQL实战45讲', output: '笔记：锁的区别', hours: 2 },
      { id: 'w11-d2', day: '周二', date: '01.27', topic: '幻读问题', detail: 'RR级别下如何解决幻读', resource: '《高性能MySQL》', output: '实践：演示幻读', hours: 2 },
      { id: 'w11-d3', day: '周三', date: '01.28', topic: '慢查询优化', detail: '慢查询日志分析，SQL优化', resource: 'MySQL实战45讲', output: '实践：优化慢SQL', hours: 2 },
      { id: 'w11-d4', day: '周四', date: '01.29', topic: '查询优化', detail: 'SQL语句优化技巧', resource: '《高性能MySQL》', output: '实践：优化案例', hours: 2 },
      { id: 'w11-d5', day: '周五', date: '01.30', topic: '分页优化', detail: '深分页问题，游标分页', resource: 'MySQL实战45讲', output: '实践：分页优化', hours: 2 },
      { id: 'w11-d6', day: '周六', date: '01.31', topic: '练习', detail: '分页优化练习', resource: '-', output: '代码：高性能分页', hours: 3 },
      { id: 'w11-d7', day: '周日', date: '02.01', topic: '总结', detail: '查询优化最佳实践', resource: '-', output: '文章：查询优化指南', hours: 3 },
    ]
  },
  {
    id: 'week-12',
    title: '第十二周: 用户中心实战',
    dateRange: '2026.02.02 – 02.08',
    tasks: [
      { id: 'w12-d1', day: '周一', date: '02.02', topic: '项目启动', detail: '高性能用户中心设计', resource: '-', output: '架构设计', hours: 2 },
      { id: 'w12-d2', day: '周二', date: '02.03', topic: '数据库设计', detail: '设计用户表，索引优化', resource: '-', output: '代码：表结构', hours: 2 },
      { id: 'w12-d3', day: '周三', date: '02.04', topic: '索引优化', detail: '为用户查询添加合适索引', resource: '-', output: '代码：索引实现', hours: 2 },
      { id: 'w12-d4', day: '周四', date: '02.05', topic: '分页查询', detail: '实现高性能分页查询', resource: '-', output: '代码：游标分页', hours: 2 },
      { id: 'w12-d5', day: '周五', date: '02.06', topic: '性能测试', detail: '压力测试，性能分析', resource: 'JMeter', output: '报告：性能测试', hours: 2 },
      { id: 'w12-d6', day: '周六', date: '02.07', topic: '项目完善', detail: '完善用户中心系统', resource: '-', output: '代码：完整系统', hours: 3 },
      { id: 'w12-d7', day: '周日', date: '02.08', topic: '项目总结', detail: '项目总结和优化', resource: '-', output: '文档：项目README', hours: 3 },
    ]
  }
];