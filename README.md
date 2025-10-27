# Vue团队工作任务看板系统

## 项目简介
这是一个基于Vue.js前端、Node.js后端和MySQL数据库的团队工作任务看板系统。系统支持团队成员管理任务、跟踪进度、管理工作流程等功能。

## 项目结构

```
├── frontend/                # Vue前端项目
│   ├── public/              # 静态资源
│   ├── src/                 # 源代码
│   │   ├── assets/          # 资源文件
│   │   ├── components/      # Vue组件
│   │   ├── router/          # 路由配置
│   │   ├── store/           # Vuex状态管理
│   │   ├── views/           # 页面视图
│   │   ├── api/             # API请求
│   │   ├── utils/           # 工具函数
│   │   ├── App.vue          # 根组件
│   │   └── main.js          # 入口文件
│   ├── .env                 # 环境变量
│   ├── package.json         # 项目依赖
│   └── vue.config.js        # Vue配置文件
│
├── backend/                 # Node.js后端项目
│   ├── config/              # 配置文件
│   ├── controllers/         # 控制器
│   ├── middlewares/         # 中间件
│   ├── models/              # 数据模型
│   ├── routes/              # 路由配置
│   ├── services/            # 业务逻辑
│   ├── utils/               # 工具函数
│   ├── app.js               # 应用入口
│   ├── package.json         # 项目依赖
│   └── start.js             # 启动脚本
│
├── .gitignore               # Git忽略文件
├── LICENSE                  # 许可证
├── README.md                # 项目说明
└── sql.md                   # 数据库建表说明
```

## 功能特性

1. **用户管理**
   - 邮箱注册和登录
   - 用户信息管理

2. **任务管理**
   - 新建、编辑、删除任务
   - 任务详情展示
   - 任务状态跟踪

3. **看板功能**
   - 任务按状态分类展示
   - 延期任务颜色标注
   - 任务进度可视化

## 技术栈

- **前端**：Vue.js, Vuex, Vue Router, Axios
- **后端**：Node.js, Express.js
- **数据库**：MySQL
- **认证**：JWT (JSON Web Tokens)

## 安装与运行

### 前端
```bash
cd frontend
npm install
npm run serve
```

### 后端
```bash
cd backend
npm install
node start.js
```

### 数据库
1. 创建MySQL数据库
2. 执行sql.md中的SQL语句创建表结构
3. 配置backend/config/db.js中的数据库连接信息

## 开发说明

详细的API文档和开发指南将在项目开发过程中逐步完善。
