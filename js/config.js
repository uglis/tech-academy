// ─── Tech Academy 学科配置 ───
// 添加新学科：只需在这个数组中加一个对象，然后在 subjects/ 下创建 index.html
// 系统会自动构建侧边栏导航

const ACADEMY_CONFIG = {
  version: "2.0",
  lastUpdated: "2026-05-21",

  subjects: [
    {
      id: "c-cpp",
      name: "C/C++ 系统编程",
      icon: "⚙",
      color: "#58a6ff",
      path: "subjects/c-cpp/index.html",
      tags: ["系统", "底层", "性能"],
      chapters: [
        "0. 导言", "1. 环境搭建", "2. 数据类型", "3. 运算符",
        "4. 控制流", "5. 函数与作用域", "6. 数组与字符串",
        "7. 指针", "8. 动态内存", "9. 结构体/联合体",
        "10. 文件 I/O", "11. 预处理器", "12. 函数指针",
        "13. 位运算", "14. C++ 入门", "15. 类与对象",
        "16. RAII", "17. 继承", "18. 多态", "19. 运算符重载",
        "20. 模板", "21. STL 容器", "22. STL 算法",
        "23. 智能指针", "24. 移动语义", "25. Lambda",
        "26. 异常", "27. 内存模型", "28. 多线程",
        "29. 设计模式", "30. CMake", "31. GDB",
        "32. 性能优化", "33. 网络编程", "34. 系统编程"
      ]
    },
    {
      id: "java-backend",
      name: "Java 后端开发",
      icon: "☕",
      color: "#f78166",
      path: "subjects/java-backend/index.html",
      tags: ["Spring", "微服务", "JVM"],
      chapters: [
        "0. 导言", "1. JVM 初识", "2. 面向对象基础",
        "3. 继承/多态/接口", "4. 异常/泛型/注解",
        "5. 集合框架", "6. I/O 与 NIO", "7. 并发编程",
        "8. JVM 内存与 GC", "9. Spring IoC/AOP",
        "10. Spring MVC", "11. Spring Boot",
        "12. JPA & MyBatis", "13. Redis 缓存",
        "14. 消息队列", "15. 微服务 Spring Cloud",
        "16. Docker", "17. CI/CD 测试",
        "18. 性能优化", "19. 安全 OAuth2", "20. 系统设计"
      ]
    },
    {
      id: "python",
      name: "Python 精通",
      icon: "🐍",
      color: "#3fb950",
      path: "subjects/python-mastery/index.html",
      tags: ["脚本", "AI", "Web"],
      chapters: [
        "0. 导言", "1. 数据类型", "2. 函数与闭包",
        "3. 面向对象", "4. 迭代器/生成器/装饰器",
        "5. 异常与上下文", "6. 并发编程",
        "7. 类型注解", "8. NumPy & Pandas",
        "9. FastAPI", "10. 测试与 CI",
        "11. 打包部署", "12. C 扩展与性能", "13. 元编程"
      ]
    },
    {
      id: "operating-systems",
      name: "操作系统",
      icon: "💻",
      color: "#a371f7",
      path: "subjects/operating-systems/index.html",
      tags: ["内核", "进程", "内存"],
      chapters: [
        "0. 导言", "1. OS 概述", "2. 进程管理", "3. 线程与并发",
        "4. CPU 调度", "5. 同步与互斥", "6. 死锁",
        "7. 内存管理基础", "8. 虚拟内存", "9. 页面置换",
        "10. 文件系统", "11. I/O 磁盘", "12. Linux 内核",
        "13. 系统编程", "14. 容器原理"
      ]
    },
    {
      id: "computer-networks",
      name: "计算机网络",
      icon: "🌐",
      color: "#79c0ff",
      path: "subjects/computer-networks/index.html",
      tags: ["协议", "TCP/IP", "HTTP"],
      chapters: [
        "0. 导言", "1. OSI & TCP/IP", "2. 链路层",
        "3. IP 协议", "4. 路由协议", "5. TCP",
        "6. UDP & QUIC", "7. HTTP", "8. DNS",
        "9. TLS & 安全", "10. 网络性能", "11. CDN 负载均衡",
        "12. Socket 编程", "13. Wireshark"
      ]
    },
    {
      id: "compiler-principles",
      name: "编译原理",
      icon: "🔧",
      color: "#d2991d",
      path: "subjects/compiler-principles/index.html",
      tags: ["编译器", "AST", "LLVM"],
      chapters: [
        "0. 导言", "1. 编译器结构", "2. 词法分析",
        "3. 语法分析", "4. LL 分析", "5. LR 分析",
        "6. AST", "7. 语义分析", "8. 中间表示 IR",
        "9. 代码优化", "10. 代码生成", "11. 运行时环境",
        "12. LLVM", "13. JIT 编译器"
      ]
    },
    {
      id: "database-systems",
      name: "数据库系统",
      icon: "🗄",
      color: "#f85149",
      path: "subjects/database-systems/index.html",
      tags: ["SQL", "索引", "事务"],
      chapters: [
        "0. 导言", "1. 关系模型", "2. SQL 高级查询",
        "3. 存储引擎", "4. B+Tree 索引", "5. 查询优化",
        "6. 事务 ACID", "7. 并发控制 MVCC",
        "8. 恢复与 WAL", "9. 分布式数据库",
        "10. NoSQL", "11. 范式设计"
      ]
    },
    {
      id: "distributed-systems",
      name: "分布式系统",
      icon: "🖧",
      color: "#ff7b72",
      path: "subjects/distributed-systems/index.html",
      tags: ["共识", "微服务", "CAP"],
      chapters: [
        "0. 导言", "1. CAP 定理", "2. 一致性模型",
        "3. 分布式时钟", "4. Paxos & Raft",
        "5. 分布式事务", "6. 复制与分区",
        "7. 分布式存储", "8. 微服务架构",
        "9. 服务发现", "10. 分布式缓存",
        "11. 消息队列", "12. 可观测性"
      ]
    },
    {
      id: "infra-engineering",
      name: "Infra 基础架构",
      icon: "🏗",
      color: "#d2a8ff",
      path: "subjects/infra-engineering/index.html",
      tags: ["SRE", "K8s", "IaC", "监控"],
      chapters: [
        "0. 导言", "1. Linux 系统管理",
        "2. 网络底层与调试", "3. 容器与 Kubernetes",
        "4. CI/CD 流水线", "5. 监控与告警体系",
        "6. 日志与可观测性", "7. IaC 基础设施即代码",
        "8. 负载均衡与代理", "9. 灾备与高可用",
        "10. 安全加固", "11. 存储系统",
        "12. 成本优化 FinOps"
      ]
    },
    {
      id: "js-reverse",
      name: "JavaScript 逆向工程",
      icon: "🔍",
      color: "#f0c000",
      path: "subjects/js-reverse/index.html",
      tags: ["逆向", "V8", "AST"],
      chapters: [
        "0. 导言", "1. JS 引擎 V8 深度",
        "2. 混淆技术全景", "3. AST 变换与反混淆",
        "4. 调试器协议 CDP", "5. 反调试与绕过",
        "6. WebAssembly 逆向", "7. 加密算法识别",
        "8. 补环境框架", "9. 网络协议逆向",
        "10. 移动端 JS 逆向", "11. 自动化与工具链",
        "12. 法律边界与合规"
      ]
    },
    {
      id: "web-crawler",
      name: "爬虫工程实战",
      icon: "🕷",
      color: "#56d364",
      path: "subjects/web-crawler/index.html",
      tags: ["爬虫", "反爬", "数据"],
      chapters: [
        "0. 导言", "1. HTTP 爬虫基础",
        "2. 请求库深度使用", "3. 解析与提取",
        "4. JavaScript 渲染爬取", "5. App 抓包与协议分析",
        "6. 反爬对抗体系", "7. 验证码识别",
        "8. 分布式爬虫架构", "9. 数据清洗与存储",
        "10. 合规与 Robots 协议", "11. 监控与运维",
        "12. 实战案例集"
      ]
    },
    {
      id: "javascript",
      name: "JavaScript 精通",
      icon: "📜",
      color: "#f0db4f",
      path: "subjects/javascript/index.html",
      tags: ["前端", "全栈", "Node.js"],
      chapters: [
        "0. 导言", "1. 类型系统", "2. 作用域/闭包/this",
        "3. 原型链与 OOP", "4. 异步编程", "5. 事件循环",
        "6. ES6+ 语法全解", "7. 模块系统 CJS/ESM",
        "8. TypeScript", "9. Node.js 运行时",
        "10. 迭代器/生成器", "11. Proxy 与 Reflect",
        "12. 性能与内存", "13. Web API"
      ]
    },
    {
      id: "golang",
      name: "Go 语言",
      icon: "🐹",
      color: "#00ADD8",
      path: "subjects/golang/index.html",
      tags: ["并发", "云原生", "系统"],
      chapters: [
        "0. 导言", "1. 类型系统与零值", "2. 切片/映射/字符串",
        "3. 方法/接口/断言", "4. 错误处理", "5. Goroutine 调度",
        "6. Channel 与 select", "7. 并发模式",
        "8. sync 与原子操作", "9. 模块与包管理",
        "10. 测试与基准", "11. 标准库精选",
        "12. 性能分析 pprof", "13. HTTP 服务与中间件"
      ]
    },
    {
      id: "rust",
      name: "Rust 语言",
      icon: "🦀",
      color: "#f74c00",
      path: "subjects/rust/index.html",
      tags: ["系统", "内存安全", "零成本抽象"],
      chapters: [
        "0. 导言", "1. 所有权/移动/拷贝", "2. 引用与借用",
        "3. 生命周期", "4. 枚举与模式匹配",
        "5. 泛型与 Trait", "6. 错误处理",
        "7. 集合与迭代器", "8. 智能指针",
        "9. 并发编程", "10. Unsafe Rust",
        "11. 宏与元编程", "12. FFI 与 C 互操作",
        "13. async/.await"
      ]
    }
  ]
};

// 导出以便 hub 使用
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ACADEMY_CONFIG;
}
