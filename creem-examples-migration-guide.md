# Creem Examples 迁移指引（根目录子项目版）

## 1. 项目背景

当前开源仓库已命名为：

```txt
creem-examples
```

子项目结构为：

```txt
nextjs-creem
nuxt-creem
tanstack-creem
```

本仓库的目标不是开源完整 SaaS 商业模板，而是从现有商业模板中提取 **Creem 支付集成相关的最小可运行示例**，用于展示不同框架下如何接入 Creem 支付。

原对应的商业SaaS模版的仓库位置:

```txt
~/project/soar-next
~/project/soar-nuxt
~/project/soar-tanstack
```

本次迁移重点是：

> 尽量最小范围迁移，只提取 Creem 相关页面、API、Webhook 回调和必要配置。

---

## 2. 总体迁移目标

将现有模板中与 Creem 支付相关的代码提取出来，整理成三个独立示例项目：

```txt
nextjs-creem
nuxt-creem
tanstack-creem
```

每个示例项目只保留：

1. Creem Checkout 创建逻辑；
2. Creem Webhook 回调处理；
3. 支付成功页面；
4. 支付取消 / 返回页面；
5. 最小环境变量配置；
6. 最小 UI 示例；
7. README 使用说明。

不要迁移完整模板中的认证系统、数据库系统、后台管理系统、营销页面、完整布局、完整组件库、商业业务逻辑。

---

## 3. 需要迁移的内容

### 3.1 Creem 配置相关



如果不同框架有自己的环境变量规范，需要按框架处理。

例如 Nuxt 可使用 `runtimeConfig`：

```ts
export default defineNuxtConfig({
  runtimeConfig: {
    creemApiKey: process.env.CREEM_API_KEY,
    creemWebhookSecret: process.env.CREEM_WEBHOOK_SECRET,
    creemProductId: process.env.CREEM_PRODUCT_ID,
    public: {
      appUrl: process.env.APP_URL,
    },
  },
});
```

---

### 3.2 Creem Checkout 创建 API

迁移现有模板中用于创建 Creem checkout session 的 API 路由。

目标流程：

```txt
前端点击按钮
  ↓
调用本地 API
  ↓
本地 API 请求 Creem 创建 checkout
  ↓
返回 checkout_url
  ↓
前端跳转到 Creem 支付页面
```

需要提取：

- 请求 Creem API 的函数；
- 创建 checkout session 的 API route；
- 错误处理；
- 返回 checkout URL 的逻辑。

不需要迁移：

- 用户权限校验；
- 完整会员系统；
- 完整订单系统；
- 完整数据库写入逻辑；
- 模板内部的业务封装。

---

### 3.3 Creem Webhook 回调 API

迁移现有模板中接收 Creem webhook 的 API 路由。

目标流程：

```txt
Creem webhook
  ↓
本地 webhook endpoint
  ↓
校验 webhook signature / secret
  ↓
解析事件类型
  ↓
console.log 事件结果
  ↓
返回 200 OK
```

需要保留的内容：

- webhook 原始 body 获取；
- signature / secret 校验逻辑；
- 事件类型判断；
- 支付成功事件处理示例；
- 订阅事件处理示例，如果原模板已有；
- 最小日志输出。

不要迁移：

- 实际用户升级会员逻辑；
- 数据库订单更新；
- 邮件发送；
- 复杂业务回调；
- 私有业务字段。

原模板中的业务逻辑位置可以改成 TODO：

```ts
// TODO: Update your database here.
// TODO: Grant access to the purchased product here.
```

---

### 3.4 支付页面 / Demo 页面

每个示例项目保留一个最小页面，用来演示 Creem 支付。

建议页面路径：

```txt
/
```

或：

```txt
/checkout
```

页面只需要包含：

- 项目标题；
- 简短说明；
- 一个 “Buy Now” 或 “Start Checkout” 按钮；
- 点击按钮后调用本地 checkout API；
- loading 状态；
- error 状态；
- 成功跳转到 Creem checkout。

示例页面文案：

```txt
Creem Payment Example
A minimal example showing how to integrate Creem checkout and webhooks.
```

按钮文案：

```txt
Start Checkout
```

---

### 3.5 支付成功页面

需要迁移或新建：

```txt
/success
```

页面内容保持简单：

```txt
Payment successful
Thank you for your purchase.
```

可以展示 URL query 中的参数，但不要依赖复杂业务逻辑。

---

### 3.6 支付取消页面

需要迁移或新建：

```txt
/cancel
```

页面内容保持简单：

```txt
Payment canceled
You can try again anytime.
```

---

## 4. 不迁移范围

本次不要迁移以下内容。

### 4.1 不迁移完整认证系统

不要迁移：

```txt
Better Auth
自定义登录注册系统
完整用户表
Session 管理
权限中间件
```

如果原 Creem checkout 依赖用户信息，可以改成示例中的静态测试数据：

```ts
const customer = {
  email: "test@example.com",
  name: "Test User",
};
```

---

### 4.2 不迁移完整数据库逻辑

不要迁移：

```txt
Drizzle
Supabase DB
完整订单表
会员表
用户表
迁移文件
后台管理查询
```

Webhook 中原来写数据库的地方，改成注释：

```ts
// TODO: Save payment status to your database.
```

---

### 4.3 不迁移完整 UI 系统

不要迁移：

```txt
完整 shadcn/ui 组件库,迁移相关组件即可
完整主题系统
完整营销页
完整导航栏
完整 dashboard
完整 layout
```

只保留最小UI。保留原来的价格区域的支付卡片

---

### 4.4 不迁移商业模板核心能力

不要迁移：

```txt
模板内部封装
商业组件
完整 dashboard
计费页面完整设计
产品配置系统
多语言系统
SEO 页面
用户中心
后台管理
License 相关逻辑
```

---

## 5. 每个子项目建议结构

### 5.1 Next.js 示例

目标路径：

```txt
nextjs-creem
```

建议结构：

```txt
nextjs-creem/
├─ app/
│  ├─ page.tsx
│  ├─ success/
│  │  └─ page.tsx
│  ├─ cancel/
│  │  └─ page.tsx
│  └─ api/
│     ├─ creem/
│     │  └─ checkout/
│     │     └─ route.ts
│     └─ webhooks/
│        └─ creem/
│           └─ route.ts
├─ lib/
│  └─ creem.ts
├─ .env.example
├─ package.json
└─ README.md
```

重点迁移：

```txt
app/api/creem/checkout/route.ts
app/api/webhooks/creem/route.ts
lib/creem.ts
```

---

### 5.2 Nuxt 示例

目标路径：

```txt
nuxt-creem
```

建议结构：

```txt
nuxt-creem/
├─ pages/
│  ├─ index.vue
│  ├─ success.vue
│  └─ cancel.vue
├─ server/
│  ├─ api/
│  │  └─ creem/
│  │     └─ checkout.post.ts
│  ├─ routes/
│  │  └─ webhooks/
│  │     └─ creem.post.ts
│  └─ utils/
│     └─ creem.ts
├─ nuxt.config.ts
├─ .env.example
├─ package.json
└─ README.md
```

重点迁移：

```txt
server/api/creem/checkout.post.ts
server/routes/webhooks/creem.post.ts
server/utils/creem.ts
```

Nuxt 环境变量建议使用 `runtimeConfig`：

```ts
export default defineNuxtConfig({
  runtimeConfig: {
    creemApiKey: process.env.CREEM_API_KEY,
    creemWebhookSecret: process.env.CREEM_WEBHOOK_SECRET,
    creemProductId: process.env.CREEM_PRODUCT_ID,
    public: {
      appUrl: process.env.APP_URL,
    },
  },
});
```

---

### 5.3 TanStack Start 示例

目标路径：

```txt
tanstack-creem
```

建议结构：

```txt
tanstack-creem/
├─ src/
│  ├─ routes/
│  │  ├─ index.tsx
│  │  ├─ success.tsx
│  │  ├─ cancel.tsx
│  │  └─ api/
│  │     ├─ creem/
│  │     │  └─ checkout.ts
│  │     └─ webhooks/
│  │        └─ creem.ts
│  └─ lib/
│     └─ creem.ts
├─ .env.example
├─ package.json
└─ README.md
```

重点迁移：

```txt
src/routes/api/creem/checkout.ts
src/routes/api/webhooks/creem.ts
src/lib/creem.ts
```

---

## 6. 代码迁移原则

### 原则 1：最小可运行

每个示例项目启动后，应能完成：

```txt
打开首页
  ↓
点击支付按钮
  ↓
创建 Creem checkout
  ↓
跳转 Creem 支付页面
  ↓
支付后返回 success 页面
  ↓
Creem webhook 能接收事件
```

---

### 原则 2：不引入多余依赖

只安装必要依赖。

不要为了迁移少量代码，引入完整模板的：

```txt
UI 框架
认证库
数据库 ORM
邮件服务
后台系统
状态管理
国际化
```

---

### 原则 3：敏感信息全部环境变量化

不得提交真实：

```txt
API Key
Webhook Secret
Store ID
Product ID
Checkout URL
真实用户邮箱
真实订单数据
```

全部放到：

```txt
.env.example
```

---

### 原则 4：业务逻辑改成 TODO

原模板中的私有业务逻辑不要迁移。

例如原代码：

```ts
await db.user.update({
  where: { id: userId },
  data: { plan: "pro" },
});
```

迁移后改成：

```ts
// TODO: Update your user's plan in your database.
console.log("Payment completed:", event);
```

---

### 原则 5：每个示例项目独立可运行

每个子项目都应该有自己的：

```txt
package.json
.env.example
README.md
```

不要依赖主仓库里的商业模板代码。

---

## 7. 每个子项目 README 目标内容

每个子项目 README 至少包含：

```md
# Next.js Creem Example

A minimal Creem payment integration example for Next.js.

## Features

- Create Creem checkout session
- Redirect user to Creem checkout
- Handle Creem webhook events
- Success and cancel pages
- Environment variable example

## Getting Started

1. Install dependencies
2. Copy `.env.example` to `.env.local`
3. Fill in your Creem API key and product ID
4. Start the dev server
5. Test checkout
6. Configure webhook endpoint in Creem dashboard

## Environment Variables

CREEM_API_KEY=
CREEM_WEBHOOK_SECRET=
CREEM_PRODUCT_ID=
APP_URL=http://localhost:3000

## Webhook Endpoint

/api/webhooks/creem

## Disclaimer

This is a minimal example. You should add database persistence, authentication, and production-level error handling in a real application.
```

Nuxt 和 TanStack 示例按对应框架调整标题、启动命令和 webhook endpoint。

---

## 8. 根目录 README 建议内容

根目录 README 可写成：

```md
# Creem Examples

Open-source Creem payment integration examples for modern SaaS builders.

This repository includes minimal examples for integrating Creem with popular web frameworks.

## Examples

| Example | Framework | Features |
|---|---|---|
| nextjs-creem | Next.js | Checkout, Webhooks, Success Page |
| nuxt-creem | Nuxt | Checkout, Webhooks, Success Page |
| tanstack-creem | TanStack Start | Checkout, Webhooks, Success Page |

## What is included

- Minimal checkout flow
- Webhook handling
- Success and cancel pages
- Environment variable examples
- Framework-specific implementation notes

## What is not included

- Authentication
- Database persistence
- User dashboard
- Full SaaS template
- Production billing system

## Built by SoarStarter

These examples are built by SoarStarter, a collection of SaaS starter templates for modern web frameworks.
```

---

## 9. 一句话总结

> 只抽取 Creem 支付相关最小闭环：checkout 创建、webhook 回调、success/cancel 页面、环境变量和 README；其余 SaaS 模板能力全部不迁移。
