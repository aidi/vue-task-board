<template>
  <el-container class="main-container">
    <!-- 顶部导航 -->
    <el-header class="header">
      <div class="logo">任务看板系统</div>
      <div class="user-info">
        <el-dropdown>
          <span class="el-dropdown-link">
            <el-avatar :size="36" :src="userAvatar">
              {{ userInitial }}
            </el-avatar>
            <span class="user-name">{{ user && user.name ? user.name : "未登录" }}</span>
            <i class="el-icon-arrow-down el-icon--right"></i>
          </span>
          <el-dropdown-menu slot="dropdown">
            <el-dropdown-item @click="goToProfile">
              <i class="el-icon-user"></i> 个人资料
            </el-dropdown-item>
            <el-dropdown-item @click="handleLogout">
              <i class="el-icon-switch-button"></i> 退出登录
            </el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
      </div>
    </el-header>
    
    <el-container>
      <!-- 侧边栏 -->
      <el-aside class="sidebar" width="220px">
        <el-menu 
          :default-active="activeMenu"
          class="el-menu-vertical-demo"
          @select="handleMenuSelect"
          background-color="#001529"
          text-color="#fff"
          active-text-color="#409EFF"
        >
          <el-menu-item index="/">
            <i class="el-icon-menu"></i>
            <span slot="title">首页看板</span>
          </el-menu-item>
          <el-menu-item index="/tasks">
            <i class="el-icon-document"></i>
            <span slot="title">任务列表</span>
          </el-menu-item>
          <el-menu-item index="/tasks/create">
            <i class="el-icon-plus"></i>
            <span slot="title">创建任务</span>
          </el-menu-item>
          <!-- 管理员菜单 -->
          <el-menu-item v-if="isAdmin" index="/users">
            <i class="el-icon-user-solid"></i>
            <span slot="title">用户管理</span>
          </el-menu-item>
        </el-menu>
      </el-aside>
      
      <!-- 主内容区 -->
      <el-main class="main-content">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script>
export default {
  name: 'Layout',
  computed: {
    user() {
      return this.$store.state.user
    },
    userAvatar() {
      return this.$store.state.user && this.$store.state.user.avatar ? this.$store.state.user.avatar : '';
    },
    userInitial() {
      return this.$store.state.user && this.$store.state.user.name && this.$store.state.user.name.charAt(0) ? this.$store.state.user.name.charAt(0).toUpperCase() : 'U';
    },
    isAdmin() {
      return this.$store.getters.isAdmin
    },
    activeMenu() {
      return this.$route.path
    }
  },
  created() {
    // 初始化认证状态
    this.$store.dispatch('initAuth')
  },
  methods: {
    handleMenuSelect(key) {
      this.$router.push(key)
    },
    goToProfile() {
      this.$router.push('/profile')
    },
    handleLogout() {
      this.$confirm('确定要退出登录吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$store.dispatch('logout')
        this.$router.push('/login')
        this.$message.success('已成功退出登录')
      }).catch(() => {
        // 用户取消操作
      })
    }
  }
}
</script>

<style scoped>
.main-container {
  height: 100vh;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #fff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 0 20px;
}

.logo {
  font-size: 20px;
  font-weight: bold;
  color: #1890ff;
}

.user-info {
  display: flex;
  align-items: center;
}

.el-dropdown-link {
  display: flex;
  align-items: center;
  cursor: pointer;
}

.user-name {
  margin: 0 10px;
  font-size: 14px;
  color: #606266;
}

.sidebar {
  background-color: #001529;
  box-shadow: 2px 0 4px rgba(0, 0, 0, 0.1);
}

.el-menu-vertical-demo:not(.el-menu--collapse) {
  width: 220px;
}

.main-content {
  background-color: #f0f2f5;
  padding: 20px;
  overflow-y: auto;
}

/* 自定义滚动条 */
.main-content::-webkit-scrollbar {
  width: 8px;
}

.main-content::-webkit-scrollbar-track {
  background: #f1f1f1;
}

.main-content::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 4px;
}

.main-content::-webkit-scrollbar-thumb:hover {
  background: #555;
}
</style>