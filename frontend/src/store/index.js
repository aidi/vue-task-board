import Vue from 'vue'
import Vuex from 'vuex'
import axios from 'axios'

// 设置axios基础URL
axios.defaults.baseURL = process.env.VUE_APP_API_BASE_URL || 'http://localhost:3000/api'

Vue.use(Vuex)

// 模拟数据
const mockTasks = [
  {
    id: 1,
    title: '首页设计优化',
    description: '优化首页加载速度和用户体验',
    creator_id: 1,
    assignee_id: 2,
    status: 'in_progress',
    priority: 'high',
    planned_start_time: '2024-01-01T09:00:00',
    planned_completion_time: '2024-01-05T18:00:00',
    actual_start_time: '2024-01-01T09:30:00',
    created_at: '2023-12-28T10:00:00'
  },
  {
    id: 2,
    title: '用户认证功能开发',
    description: '实现用户注册、登录和权限管理',
    creator_id: 1,
    assignee_id: 1,
    status: 'testing',
    priority: 'medium',
    planned_start_time: '2024-01-02T10:00:00',
    planned_completion_time: '2024-01-08T18:00:00',
    actual_start_time: '2024-01-02T10:00:00',
    actual_test_time: '2024-01-06T14:00:00',
    created_at: '2023-12-29T11:00:00'
  },
  {
    id: 3,
    title: '数据库性能优化',
    description: '优化查询语句和添加索引',
    creator_id: 2,
    assignee_id: 3,
    status: 'not_started',
    priority: 'medium',
    planned_start_time: '2024-01-06T09:00:00',
    planned_completion_time: '2024-01-10T18:00:00',
    created_at: '2024-01-01T09:00:00'
  },
  {
    id: 4,
    title: '移动端适配',
    description: '确保应用在移动设备上正常显示',
    creator_id: 1,
    assignee_id: 2,
    status: 'completed',
    priority: 'high',
    planned_start_time: '2023-12-25T09:00:00',
    planned_completion_time: '2023-12-30T18:00:00',
    actual_start_time: '2023-12-25T09:00:00',
    actual_completion_time: '2023-12-28T16:00:00',
    created_at: '2023-12-20T10:00:00'
  },
  {
    id: 5,
    title: '任务管理功能测试',
    description: '测试新增任务、修改状态等功能',
    creator_id: 3,
    assignee_id: 4,
    status: 'testing',
    priority: 'urgent',
    planned_start_time: '2024-01-03T10:00:00',
    planned_completion_time: '2024-01-05T18:00:00',
    actual_start_time: '2024-01-03T10:00:00',
    actual_test_time: '2024-01-04T14:00:00',
    created_at: '2024-01-02T09:00:00'
  }
]

const mockUsers = {
  1: { id: 1, name: '系统管理员', email: 'admin@example.com', role: 'admin' },
  2: { id: 2, name: '张三', email: 'zhangsan@example.com', role: 'member' },
  3: { id: 3, name: '李四', email: 'lisi@example.com', role: 'member' },
  4: { id: 4, name: '王五', email: 'wangwu@example.com', role: 'member' }
}

export default new Vuex.Store({
  state: {
    user: mockUsers[1], // 默认登录管理员
    tasks: mockTasks,
    loading: false,
    error: null,
    users: mockUsers
  },
  mutations: {
    SET_USER(state, user) {
      state.user = user
    },
    SET_TASKS(state, tasks) {
      state.tasks = tasks
    },
    ADD_TASK(state, task) {
      state.tasks.push(task)
    },
    UPDATE_TASK(state, updatedTask) {
      const index = state.tasks.findIndex(task => task.id === updatedTask.id)
      if (index !== -1) {
        Vue.set(state.tasks, index, updatedTask)
      }
    },
    DELETE_TASK(state, taskId) {
      state.tasks = state.tasks.filter(task => task.id !== taskId)
    },
    SET_LOADING(state, loading) {
      state.loading = loading
    },
    SET_ERROR(state, error) {
      state.error = error
    },
    LOGOUT(state) {
      state.user = null
    }
  },
    actions: {
      // 登录用户
      login({ commit }) {
        commit('SET_LOADING', true)
        return new Promise((resolve, reject) => {
          setTimeout(() => {
            try {
              // 模拟登录成功
              const user = mockUsers[1]
              const token = 'mock-jwt-token-' + Date.now()
              localStorage.setItem('token', token)
              commit('SET_USER', user)
              commit('SET_ERROR', null)
              resolve({ user, token })
            } catch (error) {
              commit('SET_ERROR', '登录失败，请稍后重试')
              reject(error)
            } finally {
              commit('SET_LOADING', false)
            }
          }, 500)
        })
      },
      
      // 注册用户
      register({ commit }, userData) {
        commit('SET_LOADING', true)
        return new Promise((resolve, reject) => {
          // 调用后端API进行注册
          fetch('http://localhost:3000/api/auth/register', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
          })
            .then(response => {
              if (!response.ok) {
                throw response
              }
              return response.json()
            })
            .then(data => {
              // 注册成功，保存token和用户信息
              const { token, user } = data
              localStorage.setItem('token', token)
              localStorage.setItem('user', JSON.stringify(user))
              commit('SET_USER', user)
              commit('SET_ERROR', null)
              resolve({ user, token })
            })
            .catch(error => {
              // 处理错误响应
              if (error.json) {
                error.json().then(errorData => {
                  // 替换可选链操作符
                  const errorMessage = errorData && errorData.message ? errorData.message : '注册失败，请稍后重试'
                  commit('SET_ERROR', errorMessage)
                  reject(new Error(errorMessage))
                }).catch(() => {
                  commit('SET_ERROR', '注册失败，请稍后重试')
                  reject(new Error('注册失败，请稍后重试'))
                })
              } else {
                commit('SET_ERROR', '网络错误，请检查连接')
                reject(new Error('网络错误，请检查连接'))
              }
            })
            .finally(() => {
              commit('SET_LOADING', false)
            })
        })
      },
      
      // 登出
      logout({ commit }) {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        commit('LOGOUT')
      },
      
      // 从本地存储恢复状态
      initAuth({ commit }) {
        const token = localStorage.getItem('token')
        const userStr = localStorage.getItem('user')
        
        if (token && userStr) {
          commit('SET_USER', JSON.parse(userStr))
        }
      },
      
      // 获取任务列表
      fetchTasks({ commit, state }) {
        commit('SET_LOADING', true)
        return new Promise((resolve) => {
          setTimeout(() => {
            // 使用模拟数据
            commit('SET_TASKS', state.tasks)
            commit('SET_LOADING', false)
            resolve(state.tasks)
          }, 300)
        })
      },
      
      // 创建任务
      createTask({ commit, state }, taskData) {
        commit('SET_LOADING', true)
        return new Promise((resolve) => {
          setTimeout(() => {
            const newTask = {
              id: Math.max(...state.tasks.map(t => t.id)) + 1,
              ...taskData,
              creator_id: state.user.id,
              status: taskData.status || 'not_started',
              priority: taskData.priority || 'medium',
              created_at: new Date().toISOString()
            }
            commit('ADD_TASK', newTask)
            commit('SET_ERROR', null)
            commit('SET_LOADING', false)
            resolve(newTask)
          }, 500)
        })
      },
      
      // 更新任务
      updateTask({ commit }, { id, taskData }) {
        commit('SET_LOADING', true)
        return new Promise((resolve) => {
          setTimeout(() => {
            const updatedTask = {
              ...taskData,
              id: id
            }
            commit('UPDATE_TASK', updatedTask)
            commit('SET_ERROR', null)
            commit('SET_LOADING', false)
            resolve(updatedTask)
          }, 500)
        })
      },
      
      // 删除任务
      deleteTask({ commit }, taskId) {
        commit('SET_LOADING', true)
        return new Promise((resolve) => {
          setTimeout(() => {
            commit('DELETE_TASK', taskId)
            commit('SET_ERROR', null)
            commit('SET_LOADING', false)
            resolve()
          }, 300)
        })
      },
      
      // 获取任务详情
      fetchTaskDetail({ commit, state }, taskId) {
        commit('SET_LOADING', true)
        return new Promise((resolve, reject) => {
          setTimeout(() => {
            try {
              const task = state.tasks.find(t => t.id === taskId)
              if (!task) {
                throw new Error('任务不存在')
              }
              commit('SET_LOADING', false)
              resolve(task)
            } catch (error) {
              commit('SET_ERROR', '获取任务详情失败')
              commit('SET_LOADING', false)
              reject(error)
            }
          }, 200)
        })
      }
  },
  getters: {
    // 获取不同状态的任务
    tasksByStatus: (state) => (status) => {
      return state.tasks.filter(task => task.status === status)
    },
    
    // 获取延期任务
    overdueTasks: (state) => {
      const now = new Date()
      return state.tasks.filter(task => {
        if (task.status === 'completed') return false
        if (task.planned_completion_time) {
          return new Date(task.planned_completion_time) < now
        }
        return false
      })
    },
    
    // 是否为管理员
    isAdmin: (state) => {
      return state.user && state.user.role === 'admin'
    },
    
    // 是否已登录
    isAuthenticated: (state) => {
      return !!state.token
    }
  }
})