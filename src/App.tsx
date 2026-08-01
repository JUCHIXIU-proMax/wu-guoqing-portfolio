import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Database,
  Github,
  Layers3,
  Mail,
  MapPin,
  Moon,
  Network,
  ShieldCheck,
  Sun,
} from "lucide-react";

const navItems = [
  { label: "About", href: "#profile" },
  { label: "Work", href: "#projects" },
  { label: "Strengths", href: "#strengths" },
  { label: "Contact", href: "#contact" },
];

const contents = [
  { label: "About.", text: "个人经历 / 联系方式", href: "#profile" },
  { label: "AI Work.", text: "精选项目 / AI Agent 项目经历", href: "#projects" },
  { label: "Skillset.", text: "个人优势 / 技术能力", href: "#strengths" },
  { label: "Thanks.", text: "联系我 / 后续沟通", href: "#contact" },
];

const projects = [
  {
    title: "供应链关联风险调查 Agent",
    nameEn: "Supply Chain Risk Agent",
    category: "AI Agent / 供应链风控闭环",
    client: "采购风控分析员 / Procurement Risk Analyst",
    role: "Agent 工作流开发 + 人工复核闭环 / Agent workflow + Human review",
    image: "/project-supply-chain.png",
    href: "https://github.com/JUCHIXIU-proMax/supply-chain-risk-agent",
    tags: ["CSV 导入", "Agent 规划", "证据核验", "人工复核"],
    proof: ["49 项后端测试", "4/4 评测通过", "action_executed=false"],
    lead:
      "面向采购风控分析员，构建四类 CSV 导入、Agent 调查、证据核验、人工复核的闭环系统。",
    details: [
      "实现供应商、交易、股权、名单 CSV 预览确认与来源行追踪。",
      "使用 LLM 生成 1-5 步受控调查计划，并限制在注册工具内执行。",
      "结合 SQL 统计和 NetworkX 路径分析生成可追溯证据，人工复核前保持 action_executed=false。",
    ],
  },
  {
    title: "Agent 运行时控制面",
    nameEn: "Agent Harness Control Plane",
    category: "Runtime Control / Agent 工程化验证",
    client: "Agent 工程化验证 / Agent Runtime Verification",
    role: "运行时控制面 + 工具边界 + Trace Viewer / Runtime control + Tool boundary",
    image: "/project-harness.png",
    href: "https://github.com/JUCHIXIU-proMax/agent-harness-control-plane",
    tags: ["状态机", "工具边界", "Trace Viewer", "Eval 报告"],
    proof: ["47 项 Harness 测试", "3/3 eval 通过", "npm audit 0 漏洞"],
    lead:
      "用于观察 Agent 计划、工具调用、重试、审批、Trace 与 eval 结果的最小可复现运行时控制面。",
    details: [
      "实现 Agent Loop 状态机与 SQLite/SQLAlchemy 任务仓储，记录 trace id 和运行次数。",
      "设计 Tool Registry 与最小 MCP JSON-RPC tools/resources 接口，用 JSON Schema 校验参数。",
      "构建 Context Compressor、Layered Memory、JSONL Trace 与 React Trace Viewer。",
    ],
  },
];

const strengths = [
  {
    icon: Layers3,
    title: "业务拆解",
    text: "把需求拆成输入、计划、执行、校验和反馈，先完成可验证的最小业务闭环。",
  },
  {
    icon: Database,
    title: "后端工程",
    text: "使用 FastAPI、SQLAlchemy、PostgreSQL、Alembic 和 pytest 建立分层服务。",
  },
  {
    icon: Network,
    title: "Agent 可观测",
    text: "记录计划步骤、工具调用、Trace、评测结果和失败路径，方便复盘与定位。",
  },
  {
    icon: ShieldCheck,
    title: "安全边界",
    text: "对高风险动作设置审批和权限边界，用状态冲突处理避免重复副作用。",
  },
];

const techStack = [
  {
    group: "编程与后端",
    items: ["Python", "FastAPI", "SQLAlchemy", "Pydantic", "pytest"],
  },
  {
    group: "数据与存储",
    items: ["PostgreSQL", "Alembic"],
  },
  {
    group: "AI 应用工程",
    items: ["OpenAI-compatible Chat Completions", "JSON Schema"],
  },
  {
    group: "工程化",
    items: ["Docker Compose", "Git"],
  },
  {
    group: "英语能力",
    items: ["CET-4", "具备英文技术文档阅读能力"],
  },
];

function App() {
  const [navHidden, setNavHidden] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    if (typeof window === "undefined") {
      return "dark";
    }
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      return savedTheme;
    }
    return "dark";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    let previousY = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      if (currentY < 24) {
        setNavHidden(false);
      } else if (currentY > previousY + 8) {
        setNavHidden(true);
      } else if (currentY < previousY - 8) {
        setNavHidden(false);
      }
      previousY = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main>
      <section className="hero" id="home" aria-label="首页">
        <nav className={`nav shell${navHidden ? " nav-hidden" : ""}`} aria-label="主导航">
          <a className="mark" href="#home" aria-label="返回首页">
            wgq
          </a>
          <div className="nav-right">
            <div className="nav-links">
              {navItems.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
            </div>
            <button
              className="theme-toggle"
              type="button"
              aria-label={theme === "dark" ? "切换到白天模式" : "切换到黑夜模式"}
              aria-pressed={theme === "light"}
              onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
            >
              <Sun className="theme-icon theme-icon-sun" size={17} aria-hidden="true" />
              <Moon className="theme-icon theme-icon-moon" size={17} aria-hidden="true" />
            </button>
          </div>
        </nav>

        <div className="hero-content shell">
          <div className="hero-title">
            <p>Portfolio / 2026</p>
            <h1>
              Hello,
              <br />
              I'm Wu Guoqing
            </h1>
            <span className="hero-name-cn">吴国庆</span>
          </div>

          <aside className="hero-intro">
            <span>Python 后端 / AI Agent 应用开发</span>
            <p>
              我把 AI Agent 做成可运行、可追踪、可验证的业务系统，关注工具边界、
              任务状态、证据核验和人工复核。
            </p>
            <a href="#profile">
              <ArrowDown size={18} />
              Continue
            </a>
          </aside>
        </div>
      </section>

      <section className="profile section" id="profile">
        <div className="shell profile-layout">
          <div className="profile-portrait">
            <div className="portrait-disc">
              <img src="/profile-photo.jpeg" alt="吴国庆个人照片" />
            </div>
            <div className="profile-contact">
              <span>
                <MapPin size={17} />
                浙江杭州
              </span>
              <span>
                <Mail size={17} />
                3074027202@qq.com
              </span>
              <span>
                <Github size={17} />
                JUCHIXIU-proMax
              </span>
            </div>
          </div>

          <div className="profile-main">
            <p className="small-label">About.</p>
            <h2>我是一名面向 AI Agent 应用落地的开发者。</h2>
            <p className="profile-statement">
              <span>毕业于浙江农林大学数据科学与大数据技术本科。</span>
              <span>
                我的项目不是简单套一层大模型，而是把数据导入、规划、工具执行、
                结果校验、人工审批和审计记录连成完整的流程。
              </span>
            </p>
          </div>

          <div className="contents-block">
            <h3>Contents.</h3>
            <div className="contents-line" aria-hidden="true">
              <ArrowDown size={18} />
              <ArrowDown size={18} />
              <ArrowDown size={18} />
            </div>
            <div className="contents-list">
              {contents.map((item) => (
                <a className="contents-item" key={item.label} href={item.href}>
                  <strong>{item.label}</strong>
                  <span>{item.text}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="projects section" id="projects">
        <div className="shell projects-layout">
          <div className="projects-intro">
            <p className="section-title-en">PROJECTS</p>
            <div className="section-kicker">
              <span>02</span>
              <strong>精选项目</strong>
            </div>
            <h2>把 AI Agent 放进真实流程里，而不是只展示一段回答。</h2>
          </div>

          <div className="project-stack">
            {projects.map((project, index) => (
              <article className="project-card" key={project.title}>
                <div className="project-copy">
                  <p className="project-category">{project.category}</p>
                  <h3>{project.title}</h3>
                  <span className="project-name-en">{project.nameEn}</span>
                  <p className="project-lead">{project.lead}</p>

                  <div className="project-meta-list">
                    <div>
                      <span>对象</span>
                      <strong>{project.client}</strong>
                    </div>
                    <div>
                      <span>我的角色</span>
                      <strong>{project.role}</strong>
                    </div>
                  </div>

                  <div className="project-tags" aria-label={`${project.title} 核心标签`}>
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <a className="project-link" href={project.href}>
                    查看 GitHub
                    <ArrowUpRight size={18} />
                  </a>
                </div>

                <div className="project-visual" aria-label={`${project.title} 项目视觉`}>
                  <img className="project-main-image" src={project.image} alt={`${project.title} 作品封面`} />
                  <div className="project-gallery">
                    {project.proof.map((item) => (
                      <div className="project-proof-tile" key={item}>
                        <span>验证事实</span>
                        <strong>{item}</strong>
                      </div>
                    ))}
                  </div>
                  <div className="project-index">{String(index + 1).padStart(2, "0")}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="strengths section" id="strengths">
        <div className="shell strengths-layout">
          <div className="strengths-intro">
            <p className="strengths-title-en">STRENGTHS</p>
            <div className="section-kicker">
              <span>03</span>
              <strong>个人优势</strong>
            </div>
            <p className="small-label">Skillset & Software / 技能工具.</p>
            <h2>个人优势</h2>
            <p>
              围绕可运行的 Agent 项目，我把能力集中在业务拆解、工程落地、过程可观测和安全边界上。
            </p>
          </div>
          <div className="strength-grid" aria-label="个人优势">
            {strengths.map(({ icon: Icon, title, text }) => (
              <article className="strength-card" key={title}>
                <div className="strength-icon">
                  <Icon size={23} />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <h3 className="stack-title">技术栈</h3>
          <div className="stack-list" aria-label="技术栈">
            {techStack.map((stack) => (
              <div className="stack-row" key={stack.group}>
                <strong>{stack.group}</strong>
                <div>
                  {stack.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact section" id="contact">
        <div className="shell contact-layout">
          <p className="small-label">Thanks / 联系我.</p>
          <h2>期待把可验证的 Agent 项目继续做深。</h2>
          <p>
            如果岗位需要 Python 后端、AI Agent 应用开发、LLM 工具调用、测试评测或工程化落地经验，
            可以通过邮箱或 GitHub 联系我。
          </p>
          <div className="contact-actions">
            <a className="primary-action" href="mailto:3074027202@qq.com">
              <Mail size={18} />
              发送邮件
            </a>
            <a className="secondary-action" href="https://github.com/JUCHIXIU-proMax">
              <Github size={18} />
              GitHub
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
