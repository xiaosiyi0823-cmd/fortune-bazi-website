# 玄览阁

玄览阁是一个基于 Next.js 的传统命理文化参考报告 MVP。网站以八字、五行、生肖、节气等传统民俗元素为内容线索，生成个性化的文化解读报告。

内容仅供传统文化、娱乐和自我参考，不构成医疗诊断、法律意见、投资建议、心理诊断建议或任何确定性预测。

## 当前功能

- 首页：产品定位、免费测算入口、完整报告卖点、适用人群、FAQ、免责声明。
- 免费测算页：收集昵称、性别、出生日期、出生时间、出生地和关注问题。
- 免费结果页：展示基础命盘摘要、五行倾向、性格特质、关注问题建议和解锁引导。
- 完整报告页：展示八字结构、五行强弱、性格、事业、感情、财富习惯、年度趋势和行动建议。
- 模拟付费区：展示 9.9、19.9、49、99 元套餐，使用 mock 解锁逻辑展示付费路径。
- 报告操作：支持浏览器打印保存、复制文本、系统分享。

## 技术栈

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- lucide-react
- 本地 TypeScript 函数模拟报告生成

## 本地启动

```bash
npm install
npm run dev
```

默认访问：

```text
http://localhost:3000
```

## 构建检查

部署前请在本地执行：

```bash
npm run build
```

当前项目的 `package.json` 已包含 Vercel/Next.js 常用脚本：

```json
{
  "dev": "next dev",
  "build": "next build",
  "start": "next start"
}
```

## Vercel 部署说明

1. 将代码提交到 GitHub、GitLab 或 Bitbucket。
2. 登录 Vercel，点击 `Add New Project`。
3. 选择当前仓库。
4. Framework Preset 选择 `Next.js`。
5. Build Command 使用默认值：

```bash
npm run build
```

6. Output Directory 保持默认，不需要填写。
7. 在 Environment Variables 中按需添加 `.env.example` 中的变量。
8. 点击 Deploy。

部署完成后，建议把 Vercel 分配的域名填入：

```text
NEXT_PUBLIC_SITE_URL
```

## 环境变量

请复制 `.env.example` 为本地 `.env.local`，并按环境填写：

```bash
cp .env.example .env.local
```

不要把真实密钥提交到 Git。

当前预留变量：

- `NEXT_PUBLIC_SITE_URL`
- `PAYMENT_PROVIDER`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `DATABASE_URL`

## Mock 功能说明

以下功能目前是 mock，不会产生真实订单、扣款或数据库记录：

- 报告生成：`lib/fortune.ts` 使用本地函数生成。
- 支付套餐与解锁：`components/PaymentPlans.tsx` 使用 `MOCK_PAYMENT` 注释标记，点击按钮后只写入浏览器 `localStorage`。
- 用户输入：`app/measure/page.tsx` 暂存到浏览器 `localStorage`。
- 报告解锁状态：`app/report/page.tsx` 从浏览器 `localStorage` 读取。

这些代码都在客户端组件中使用 `localStorage`、`window`、`navigator` 和 `clipboard`，不会在服务端组件顶层执行。

## 后续接入真实支付需要修改的文件

- `components/PaymentPlans.tsx`：把 mock 解锁改为创建真实订单、跳转支付页或发起 checkout。
- `app/report/page.tsx`：把 `localStorage` 解锁判断改为查询服务端订单或会员权益。
- `app/measure/page.tsx`：如需保存报告历史，把本地保存改为提交到 API 或 Server Action。
- `lib/fortune.ts`：如需接入大模型或真实排盘算法，应迁移到服务端调用，避免在客户端暴露密钥。
- `app/api/*`：后续新增创建订单、支付回调、订单查询等 API 路由。

## 合规边界

全站内容应保持以下边界：

- 仅供传统文化、娱乐和自我参考。
- 不提供医疗、法律、投资、心理诊断建议。
- 不做绝对化预测。
- 不使用恐吓性表达。
- 不诱导过度消费。
- 健康相关内容只提供生活习惯建议。
- 财富相关内容只提供消费习惯、职业倾向和风险意识建议。
