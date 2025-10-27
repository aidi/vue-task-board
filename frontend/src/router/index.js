import Vue from 'vue'
import VueRouter from 'vue-router'

// 懒加载组件
const Login = () => import('../views/Login.vue')
const Register = () => import('../views/Register.vue')
const Layout = () => import('../components/Layout.vue')
const Dashboard = () => import('../views/Dashboard.vue')
const TaskCreate = () => import('../views/TaskCreate.vue')

Vue.use(VueRouter)

// 路由配置
const routes = [
  {
    path: '/login',
    name: 'Login',
    components: {
      login: Login
    },
    meta: { requiresAuth: false }
  },
  {
    path: '/register',
    name: 'Register',
    components: {
      login: Register
    },
    meta: { requiresAuth: false }
  },
  {
    path: '/',
    component: Layout,
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'Dashboard',
        component: Dashboard,
        meta: { requiresAuth: true, title: '首页看板' }
      },
      {
        path: 'tasks/create',
        name: 'TaskCreate',
        component: TaskCreate,
        meta: { requiresAuth: true, title: '创建任务' }
      }
    ]
  },
  // 404页面
  {
    path: '*',
    redirect: '/'
  }
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

// 路由守卫
router.beforeEach((to, from, next) => {
  // 设置页面标题
  document.title = to.meta.title ? `${to.meta.title} - 任务看板` : '任务看板'
  
  const token = localStorage.getItem('token')
  const user = JSON.parse(localStorage.getItem('user'))
  
  // 需要登录的页面
  if (to.meta.requiresAuth) {
    if (!token) {
      return next({ path: '/login' })
    }
    
    // 需要管理员权限的页面
    if (to.meta.requiresAdmin && user && user.role !== 'admin') {
      return next({ path: '/' })
    }
    
    next()
  } else {
    // 不需要登录的页面，如果已登录则跳转到首页
    if (token && to.name === 'Login') {
      return next({ path: '/' })
    }
    next()
  }
})

export default router