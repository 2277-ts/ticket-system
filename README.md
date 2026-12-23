# 工单管理系统

一个前后端分离的工单管理系统：工单流转、部门 / 类型 / 优先级管理、评论与评价、数据看板，后端 Spring Boot 3 + MyBatis-Plus，前端 Vue 3 + Ant Design Vue。

## 功能

- **用户**：注册、登录、修改密码、忘记密码、个人中心
- **工单**：新建、分配、状态流转、关闭、我的工单、工单详情
- **管理维度**：部门、工单类型、优先级
- **协作**：评论、评价
- **看板**：按状态 / 部门 / 优先级统计、个人统计
- **接口文档**：Knife4j（`/doc.html`）

## 技术栈

| 层 | 选型 |
| --- | --- |
| 后端 | Spring Boot 3.5、Java 17、MyBatis-Plus 3.5.9 |
| 数据库 | MySQL（库名 `xgdb_db`） |
| 接口文档 | Knife4j 4.4 + springdoc 2.8 |
| 前端 | Vue 3 + TypeScript + Vite + Pinia |
| 组件库 | Ant Design Vue 4.2 |

## 目录

```
src/                Spring Boot 后端源码（根目录即后端工程）
frontend/           Vue 3 前端
db/init.sql         MySQL 初始化脚本（表结构 + 演示数据）
pom.xml             Maven 配置
```

## 本地运行

```bash
# 1. 初始化数据库（MySQL 8）
mysql -uroot -p < db/init.sql

# 2. 启动后端（默认连 localhost:3306/xgdb_db，root/1234）
./mvnw spring-boot:run

# 3. 启动前端
cd frontend
npm install
npm run dev      # http://localhost:5173，/api 代理到 8080
```

数据库连接可通过环境变量覆盖：`DB_URL`、`DB_USER`、`DB_PASSWORD`，端口通过 `PORT` 覆盖。

演示账号：`admin / 123456`（管理员）、`zhangwei / 123456`（普通用户）

## 已知不足（准备改进）

- 登录态只保存在前端 localStorage，后端没有 token / 拦截器校验，接口可被直接调用
- 密码使用 MD5 存储，应改为 BCrypt 加盐
- 忘记密码只校验用户名，没有验证码 / 邮箱校验
- 评论查询目前为全量拉取再前端过滤
