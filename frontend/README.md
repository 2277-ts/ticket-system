# 工单管理系统 · 前端

Vue 3 + TypeScript + Vite + Pinia + Vue Router + Element Plus 编写的工单系统前端。

## 技术栈

| 技术 | 用途 |
|------|------|
| Vue 3 | 视图框架（组合式 API `<script setup>`） |
| TypeScript | 类型安全（写错字段名立刻报错） |
| Vite | 开发服务器 + 打包工具 |
| Pinia | 全局状态（登录态、字典缓存） |
| Vue Router | 路由 + 登录守卫 |
| Element Plus | UI 组件库（表格/表单/弹窗/消息） |
| Axios | HTTP 请求（统一封装在 `src/api/request.ts`） |

## 如何运行

**第一步：启动后端**（端口 8080，需要 MySQL 已启动）

```bash
cd F:/TS/ticket-system
mvn spring-boot:run
```
或者在 IntelliJ IDEA 里直接运行 `TicketSystemApplication`。

**第二步：启动前端**（端口 5173）

```bash
cd F:/TS/ticket-system-frontend/frontend
npm install   # 第一次需要，之后不用
npm run dev
```

浏览器打开 `http://localhost:5173`

**第三步：登录**

测试账号：
- 管理员：`admin` / `123456`
- 普通用户：`zhangwei` / `123456`、`lili` / `123456`

## 接口怎么连通的

前端所有请求都以 `/api` 开头，由 Vite 开发代理转发到后端 8080：

```
浏览器 → http://localhost:5173/api/user/login
            ↓（vite.config.ts 里的 proxy）
        http://localhost:8080/user/login
```

好处：前后端同源，没有任何跨域问题，后端不用加 CORS 配置。

## 目录结构

```
src/
├── main.ts              # 入口：注册 Vue/Pinia/Router/Element Plus
├── App.vue              # 根组件，只放 <router-view>
├── style.css            # 全局样式
├── types/               # TS 类型定义（User/Ticket/Comment...）
├── constants/           # 字典：工单状态/角色/启用禁用的数字→文字映射
├── utils/format.ts      # 时间格式化工具
├── api/                 # 接口层，每个后端 Controller 对应一个文件
│   ├── request.ts       # axios 实例 + 统一拦截器
│   └── auth/user/ticket/comment/evaluation/department/priority/ticketType.ts
├── stores/              # Pinia 全局状态
│   ├── auth.ts          # 登录态（当前登录用户）
│   └── dict.ts          # 字典缓存（部门/优先级/类型/用户，按 id 查名字）
├── router/index.ts      # 路由 + 登录守卫
├── layouts/MainLayout.vue  # 主框架（侧边栏+顶栏）
├── components/StatusTag.vue # 工单状态彩色标签
└── views/               # 页面
    ├── LoginView / RegisterView      # 登录 / 注册
    ├── DashboardView                 # 工作台（统计卡片）
    ├── TicketListView                # 工单列表（搜索/筛选/分页）
    ├── TicketFormView                # 新建/编辑工单
    ├── TicketDetailView              # 工单详情（状态流转+评论+评价）
    ├── UserView / DepartmentView / TicketTypeView / PriorityView  # 系统管理
    └── ProfileView                   # 个人中心（改密码）
```

## 生产构建

```bash
npm run build    # 产物在 dist/
```
