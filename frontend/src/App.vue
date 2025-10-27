<template>
  <div id="app">
    <router-view v-if="isAuthenticated" />
    <router-view v-else name="login" />
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      isAuthenticated: false
    }
  },
  created() {
    this.checkAuthStatus()
  },
  watch: {
    // 监听路由变化，检查认证状态
    $route() {
      this.checkAuthStatus()
    }
  },
  methods: {
    checkAuthStatus() {
      const token = localStorage.getItem('token')
      this.isAuthenticated = !!token
    }
  }
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Helvetica Neue', Helvetica, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', '微软雅黑', Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
}

#app {
  min-height: 100vh;
  background-color: #f0f2f5;
}

/* 全局样式 */
.el-main {
  padding: 20px;
  background-color: #ffffff;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

/* 任务状态样式 */
.status-badge {
  display: inline-block;
  padding: 4px 8px;
  border-radius: 10px;
  font-size: 12px;
  font-weight: 500;
}

.status-not_started {
  background-color: #f5f5f5;
  color: #909399;
}

.status-in_progress {
  background-color: #e6f7ff;
  color: #1890ff;
}

.status-testing {
  background-color: #fff7e6;
  color: #fa8c16;
}

.status-completed {
  background-color: #f0f9eb;
  color: #52c41a;
}

.status-rejected {
  background-color: #fff1f0;
  color: #ff4d4f;
}

/* 延期任务样式 */
.task-overdue {
  background-color: #fff1f0 !important;
  border-left: 4px solid #ff4d4f !important;
}
</style>