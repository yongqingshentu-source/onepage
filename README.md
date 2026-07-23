# 欧阳修 · 独立创作者个人主页

一个以欧阳修为示例身份的现代科技风个人主页，使用 React、Vite 与 TypeScript 构建。页面包含标题、自我介绍、作品展示和联系方式区块，并适配桌面与移动设备。

## 本地运行

```bash
pnpm install
pnpm dev
```

打开终端输出的本地地址即可预览。

## 测试与构建

```bash
pnpm test -- --run
pnpm build
```

## 替换内容

身份、简介、能力、作品与联系方式都集中在 `src/content/portfolio.ts`，替换该文件中的示例数据即可复用页面。当前社交账号和邮箱均为演示信息。

## 项目结构

```text
src/
  components/
    layout/       导航与页脚
    sections/     页面区块
    ui/           复用界面元素
  content/        页面资料
  hooks/          导航观察与显现逻辑
  styles/         设计系统与响应式样式
  test/           组件和交互测试
```
