# Tech Academy · 工程师全栈修炼平台

从操作系统内核到分布式架构，从编译原理到逆向工程——14 个学科的完整知识体系，220+ 章节，65+ 梯度项目。

**双击 `index.html` 即可使用，无需安装任何依赖。**

## 学科矩阵

| # | 学科 | 章节 | 项目 | 关键词 |
|---|------|------|------|--------|
| ⚙ | **C/C++ 系统编程** | 34 | 10 | 指针、RAII、STL、多线程、性能优化 |
| ☕ | **Java 后端开发** | 20 | 5 | Spring Boot、JPA/MyBatis、Redis、微服务 |
| 🐍 | **Python 精通** | 14 | 5 | 生成器、asyncio、FastAPI、pandas、性能 |
| 📜 | **JavaScript 精通** | 14 | 5 | 闭包、Promise、事件循环、Node.js、TS |
| 🐹 | **Go 语言** | 14 | 5 | Goroutine、Channel、GMP 调度、并发模式 |
| 🦀 | **Rust 语言** | 14 | 5 | 所有权、生命周期、Trait、Send/Sync、FFI |
| 💻 | **操作系统** | 15 | 5 | 进程/线程、虚拟内存、文件系统、容器原理 |
| 🌐 | **计算机网络** | 14 | 4 | TCP/IP、HTTP/TLS、路由、Socket 编程 |
| 🔧 | **编译原理** | 14 | 4 | 词法/语法分析、LL/LR、LLVM IR、JIT |
| 🗄 | **数据库系统** | 12 | 3 | B+Tree、MVCC、WAL、事务隔离、查询优化 |
| 🖧 | **分布式系统** | 13 | 4 | CAP、Raft、2PC/TCC、微服务、可观测性 |
| 🏗 | **Infra 基础架构** | 13 | 5 | Linux 调优、K8s、Terraform、CI/CD、SLO |
| 🔍 | **JS 逆向工程** | 13 | 4 | AST 变换、CDP 协议、补环境、加密还原 |
| 🕷 | **爬虫工程实战** | 13 | 4 | 代理池、分布式爬虫、反爬对抗、验证码 |

## 项目结构

```
tech-academy/
├── index.html          ← 统一 Hub（侧边栏导航 + iframe 内容 + 全文搜索）
├── js/
│   └── config.js       ← 学科配置清单（添加新学科改这里即可）
├── subjects/           ← 14 个独立教材
│   ├── c-cpp/
│   ├── java-backend/
│   ├── python-mastery/
│   ├── javascript/
│   ├── golang/
│   ├── rust/
│   ├── operating-systems/
│   ├── computer-networks/
│   ├── compiler-principles/
│   ├── database-systems/
│   ├── distributed-systems/
│   ├── infra-engineering/
│   ├── js-reverse/
│   └── web-crawler/
└── README.md
```

## 使用方法

1. 打开 `index.html`（双次点击或拖入浏览器）
2. 左侧边栏选择学科 → 展开章节 → 点击加载内容
3. `Ctrl+K` 全局搜索任意章节
4. `Esc` 清空搜索 / 在移动端关闭侧边栏

## 扩展新学科

在 `js/config.js` 的 `subjects` 数组中添加一条配置，然后在 `subjects/` 下放入教材 HTML：

```js
{
  id: "my-subject",
  name: "新学科名",
  icon: "📘",
  color: "#58a6ff",
  path: "subjects/my-subject/index.html",
  tags: ["标签1", "标签2"],
  chapters: ["0. 导言", "1. 第一章", "2. 第二章", ...]
}
```

平台自动完成侧边栏构建、欢迎页卡片、搜索索引——无需修改任何其他代码。

## 教材特色

- **暗色主题**：护眼，适合长时间阅读
- **三种信息卡片**：知识（绿色）、练习（黄色）、坑点（红色）
- **每章代码可运行**：所有示例都是完整可编译/可执行的
- **难度分级项目**：入门 → 进阶 → 高级 → 专家
- **响应式布局**：桌面端侧边栏 + 移动端汉堡菜单
- **独立可用**：每本教材既是 Hub 的一部分，也可以单独打开使用

## 技术栈

纯静态 HTML + CSS + Vanilla JavaScript，零依赖、零构建步骤、离线可用。

## License

MIT
