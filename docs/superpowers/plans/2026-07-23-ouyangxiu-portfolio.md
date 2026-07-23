# 欧阳修个人主页实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 构建一个以欧阳修为示例身份、现代科技风、响应式且可直接运行的独立创作者个人主页。

**Architecture:** 使用 React + Vite + TypeScript 构建单页应用，页面内容集中存放于类型安全的数据模块，区块组件只负责展示与局部交互。全局 CSS 变量定义设计系统，各区块样式按职责拆分，Vitest 与 Testing Library 覆盖核心交互。

**Tech Stack:** React 18、TypeScript 5、Vite 5、Vitest、Testing Library、原生 CSS、Lucide React

## Global Constraints

- 必须包含标题、自我介绍、作品展示和联系方式四个区块。
- 页面以深墨蓝、冷白和电光青绿色构成“数字文人工作室”视觉系统。
- 不使用后端、CMS、真实联系表单、多语言、博客、登录或部署服务。
- 可见内容必须从 `src/content/portfolio.ts` 集中读取。
- 支持约 320px 起的窄屏，交互目标不小于 44px，不产生横向溢出。
- 所有交互支持键盘、可见焦点和 `prefers-reduced-motion`。
- 联系方式必须明确标注为演示信息。

## File Map

- `package.json`：开发、构建、测试脚本和依赖。
- `vite.config.ts`、`tsconfig*.json`：Vite、TypeScript 与 Vitest 配置。
- `index.html`、`src/main.tsx`：应用入口与页面元信息。
- `src/content/portfolio.ts`：身份、导航、能力、作品和联系数据及其类型。
- `src/components/layout/Header.tsx`：桌面导航、移动菜单和当前区块状态。
- `src/components/layout/Footer.tsx`：示例声明与品牌落款。
- `src/components/ui/SectionHeading.tsx`：统一的区块编号与标题。
- `src/components/sections/HeroSection.tsx`：首屏标题与锚点行动按钮。
- `src/components/sections/AboutSection.tsx`：简介与能力轨道。
- `src/components/sections/WorksSection.tsx`：作品面板与展开状态。
- `src/components/sections/ContactSection.tsx`：联系信息与复制反馈。
- `src/hooks/useActiveSection.ts`：IntersectionObserver 导航状态。
- `src/hooks/useReveal.ts`：区块进入视口显现状态。
- `src/App.tsx`：页面组合。
- `src/styles/*.css`：令牌、基础、布局、区块与响应式样式。
- `src/test/*.test.tsx`：导航、作品和联系交互测试。

---

### Task 1: 初始化可测试的 React 项目与内容模型

**Files:**
- Create: `package.json`, `index.html`, `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`
- Create: `src/main.tsx`, `src/vite-env.d.ts`, `src/content/portfolio.ts`
- Create: `src/test/setup.ts`, `src/test/content.test.ts`

**Interfaces:**
- Produces: `PortfolioContent`, `Work`, `Capability`, `SocialLink` 类型和 `portfolioContent: PortfolioContent` 常量。

- [ ] **Step 1: 写内容模型失败测试**

```ts
import { describe, expect, it } from 'vitest'
import { portfolioContent } from '../content/portfolio'

describe('portfolio content', () => {
  it('contains every required page section and three works', () => {
    expect(portfolioContent.navigation.map((item) => item.target)).toEqual(['about', 'works', 'contact'])
    expect(portfolioContent.works).toHaveLength(3)
    expect(portfolioContent.contact.isDemo).toBe(true)
  })
})
```

- [ ] **Step 2: 运行测试并确认因模块不存在而失败**

Run: `npm install && npm test -- --run src/test/content.test.ts`
Expected: FAIL，提示无法解析 `../content/portfolio`。

- [ ] **Step 3: 创建配置、脚本和类型安全内容数据**

`package.json` scripts 必须包含 `dev: vite`、`build: tsc -b && vite build`、`test: vitest`。在 `portfolio.ts` 中定义上述四个导出类型，写入已批准的身份宣言、四项能力、三件作品和演示联系方式；作品 ID 使用 `zuiwengtingji`、`qiushengfu`、`xinwudaishi`。

- [ ] **Step 4: 运行内容测试与构建**

Run: `npm test -- --run src/test/content.test.ts && npm run build`
Expected: 1 个测试通过，生产构建成功。

- [ ] **Step 5: 提交项目骨架**

```bash
git add package.json package-lock.json index.html vite.config.ts tsconfig*.json src/main.tsx src/vite-env.d.ts src/content src/test
git commit -m "chore: initialize portfolio application"
```

### Task 2: 建立设计系统与静态页面结构

**Files:**
- Create: `src/App.tsx`
- Create: `src/components/ui/SectionHeading.tsx`
- Create: `src/components/layout/Footer.tsx`
- Create: `src/components/sections/HeroSection.tsx`, `AboutSection.tsx`
- Create: `src/styles/tokens.css`, `base.css`, `layout.css`, `sections.css`, `responsive.css`
- Modify: `src/main.tsx`
- Test: `src/test/app.test.tsx`

**Interfaces:**
- Consumes: `portfolioContent`。
- Produces: `SectionHeading({ index, title, description? })`、`HeroSection`、`AboutSection`、`Footer`。

- [ ] **Step 1: 写必需区块与主文案失败测试**

```tsx
render(<App />)
expect(screen.getByRole('heading', { level: 1, name: '欧阳修' })).toBeInTheDocument()
expect(screen.getByRole('region', { name: '关于' })).toBeInTheDocument()
expect(screen.getByText('文学创作')).toBeInTheDocument()
expect(screen.getByText('示例个人主页')).toBeInTheDocument()
```

- [ ] **Step 2: 运行测试并确认组件尚未实现**

Run: `npm test -- --run src/test/app.test.tsx`
Expected: FAIL，提示无法解析 `../App`。

- [ ] **Step 3: 实现页面骨架与视觉令牌**

令牌必须包含 `--color-bg: #07111f`、`--color-surface: #0d1a2b`、`--color-text: #eef7f8`、`--color-muted: #8ea5ad`、`--color-accent: #53f5c7`、`--max-width: 1240px`。Hero 使用唯一 `h1`，About 使用双栏和四项纵向能力轨道；装饰字符阵列设置 `aria-hidden="true"`。

- [ ] **Step 4: 运行测试和构建**

Run: `npm test -- --run src/test/app.test.tsx && npm run build`
Expected: 测试通过且构建成功。

- [ ] **Step 5: 提交静态结构**

```bash
git add src/App.tsx src/components src/styles src/main.tsx src/test/app.test.tsx
git commit -m "feat: add portfolio hero and creator profile"
```

### Task 3: 实现导航、移动菜单与区块显现

**Files:**
- Create: `src/components/layout/Header.tsx`
- Create: `src/hooks/useActiveSection.ts`, `src/hooks/useReveal.ts`
- Modify: `src/App.tsx`, `src/styles/layout.css`, `src/styles/responsive.css`
- Test: `src/test/navigation.test.tsx`

**Interfaces:**
- Produces: `useActiveSection(sectionIds: string[]): string` 和 `useReveal<T extends HTMLElement>(): { ref: RefObject<T>; isVisible: boolean }`。

- [ ] **Step 1: 写移动菜单失败测试**

```tsx
render(<Header />)
const toggle = screen.getByRole('button', { name: '打开导航菜单' })
await user.click(toggle)
expect(toggle).toHaveAttribute('aria-expanded', 'true')
await user.click(screen.getByRole('link', { name: '作品' }))
expect(toggle).toHaveAttribute('aria-expanded', 'false')
```

- [ ] **Step 2: 运行测试并确认 Header 不存在**

Run: `npm test -- --run src/test/navigation.test.tsx`
Expected: FAIL，提示无法解析 Header。

- [ ] **Step 3: 实现 Header 与观察器 hooks**

Header 使用 `portfolioContent.navigation`，按钮在打开和关闭状态分别使用“打开导航菜单”“关闭导航菜单”；当前链接设置 `aria-current="page"`。IntersectionObserver 不可用时默认返回第一个 section ID；显现 hook 不可用时立即显示内容。

- [ ] **Step 4: 运行导航测试**

Run: `npm test -- --run src/test/navigation.test.tsx`
Expected: 菜单打开、选择与关闭测试全部通过。

- [ ] **Step 5: 提交导航功能**

```bash
git add src/components/layout/Header.tsx src/hooks src/App.tsx src/styles src/test/navigation.test.tsx
git commit -m "feat: add responsive portfolio navigation"
```

### Task 4: 实现可展开的作品展示

**Files:**
- Create: `src/components/sections/WorksSection.tsx`
- Modify: `src/App.tsx`, `src/styles/sections.css`, `src/styles/responsive.css`
- Test: `src/test/works.test.tsx`

**Interfaces:**
- Consumes: `portfolioContent.works: Work[]`。
- Produces: 每个作品一个带 `aria-expanded` 与 `aria-controls` 的详情按钮。

- [ ] **Step 1: 写作品展开失败测试**

```tsx
render(<WorksSection />)
const button = screen.getByRole('button', { name: '了解《醉翁亭记》' })
expect(button).toHaveAttribute('aria-expanded', 'false')
await user.click(button)
expect(button).toHaveAttribute('aria-expanded', 'true')
expect(screen.getByText(/山水并非背景/)).toBeVisible()
```

- [ ] **Step 2: 运行测试并确认组件不存在**

Run: `npm test -- --run src/test/works.test.tsx`
Expected: FAIL，提示无法解析 WorksSection。

- [ ] **Step 3: 实现错落作品面板和单项展开状态**

按钮再次点击可收起；详情容器 ID 使用 `work-details-${work.id}`。桌面端第二个面板右移，第三个面板恢复左对齐；窄屏全部单列且宽度不超过视口。

- [ ] **Step 4: 运行测试和构建**

Run: `npm test -- --run src/test/works.test.tsx && npm run build`
Expected: 展开/收起测试通过，构建成功。

- [ ] **Step 5: 提交作品模块**

```bash
git add src/components/sections/WorksSection.tsx src/App.tsx src/styles src/test/works.test.tsx
git commit -m "feat: showcase selected literary works"
```

### Task 5: 实现联系区与复制后备交互

**Files:**
- Create: `src/components/sections/ContactSection.tsx`
- Modify: `src/App.tsx`, `src/styles/sections.css`, `src/styles/responsive.css`
- Test: `src/test/contact.test.tsx`

**Interfaces:**
- Consumes: `portfolioContent.contact`。
- Produces: `copyEmail(): Promise<void>` 组件内处理器；可见状态为“复制邮箱”“邮箱已复制”或“请手动复制邮箱”。

- [ ] **Step 1: 写复制成功与失败测试**

```tsx
render(<ContactSection />)
await user.click(screen.getByRole('button', { name: '复制邮箱' }))
expect(navigator.clipboard.writeText).toHaveBeenCalledWith('hello@ouyangxiu.example')
expect(screen.getByText('邮箱已复制')).toBeInTheDocument()
```

另一个测试令 `writeText` reject，断言出现“请手动复制邮箱”。

- [ ] **Step 2: 运行测试并确认组件不存在**

Run: `npm test -- --run src/test/contact.test.tsx`
Expected: FAIL，提示无法解析 ContactSection。

- [ ] **Step 3: 实现联系内容、复制反馈和演示声明**

使用 `aria-live="polite"` 宣告反馈；社交链接为可替换示例链接；按钮失败时选中或清晰展示邮箱文本，不吞掉错误。

- [ ] **Step 4: 运行完整测试与构建**

Run: `npm test -- --run && npm run build`
Expected: 所有测试通过，生产构建成功。

- [ ] **Step 5: 提交联系模块**

```bash
git add src/components/sections/ContactSection.tsx src/App.tsx src/styles src/test/contact.test.tsx
git commit -m "feat: add creator contact experience"
```

### Task 6: 浏览器视觉与响应式验收

**Files:**
- Modify as needed: `src/styles/*.css`, `src/components/**/*.tsx`
- Create: `README.md`

**Interfaces:**
- Produces: 经桌面和移动端验证的最终页面，以及包含 `npm install`、`npm run dev`、`npm test`、`npm run build` 的 README。

- [ ] **Step 1: 启动开发服务器并检查桌面首屏**

Run: `npm run dev -- --host 127.0.0.1`
Expected: 页面在本地地址加载；首屏包含 OYX、欧阳修、身份宣言和两个行动入口，并露出下一节视觉提示。

- [ ] **Step 2: 验证桌面交互**

依次点击关于、作品、联系导航，展开每个作品，复制邮箱；确认焦点可见、当前导航更新、页面无控制台错误。

- [ ] **Step 3: 验证 390×844 与 320×700 视口**

确认移动菜单正常、标题不裁切、按钮目标至少 44px、作品为单列、联系方式不溢出、页面无横向滚动。

- [ ] **Step 4: 检查减少动态效果和设计一致性**

启用 `prefers-reduced-motion: reduce`，确认无强制滚动与进入动画。对照设计概念检查文案、布局、排版、色彩、间距、装饰资产和组件结构，修复全部可见偏差。

- [ ] **Step 5: 完成 README 并执行最终验证**

Run: `npm test -- --run && npm run build && git status --short`
Expected: 测试和构建成功；状态仅包含本任务预期文件。

- [ ] **Step 6: 提交最终验收修正**

```bash
git add README.md src
git commit -m "docs: finalize portfolio setup and verification"
```
