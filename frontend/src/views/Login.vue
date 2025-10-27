<template>
  <div class="login-container">
    <el-card class="login-card">
      <div slot="header" class="login-header">
        <h2>任务看板系统</h2>
        <p>请登录您的账号</p>
      </div>
      <el-form :model="loginForm" :rules="rules" ref="loginForm" label-width="80px">
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="loginForm.email" placeholder="请输入邮箱" prefix-icon="el-icon-message" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="loginForm.password" placeholder="请输入密码" prefix-icon="el-icon-lock" type="password" show-password />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" class="login-btn" @click="handleLogin" :loading="$store.state.loading">
            登录
          </el-button>
          <el-button class="register-btn" @click="goToRegister">注册账号</el-button>
        </el-form-item>
      </el-form>
      <div v-if="$store.state.error" class="error-message">
        {{ $store.state.error }}
      </div>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'Login',
  data() {
    return {
      loginForm: {
        email: '',
        password: ''
      },
      rules: {
        email: [
          { required: true, message: '请输入邮箱地址', trigger: 'blur' },
          { type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' }
        ],
        password: [
          { required: true, message: '请输入密码', trigger: 'blur' },
          { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }
        ]
      }
    }
  },
  created() {
    // 检查是否已登录
    const token = localStorage.getItem('token')
    if (token) {
      this.$router.push('/')
    }
  },
  methods: {
    handleLogin() {
      this.$refs.loginForm.validate(async (valid) => {
        if (valid) {
          try {
            await this.$store.dispatch('login', this.loginForm)
            this.$message.success('登录成功')
            this.$router.push('/')
          } catch (error) {
            this.$message.error('登录失败，请检查邮箱和密码')
          }
        }
      })
    },
    goToRegister() {
      this.$router.push('/register')
    }
  }
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.login-card {
  width: 400px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  border-radius: 10px;
  overflow: hidden;
}

.login-header {
  text-align: center;
  padding-bottom: 20px;
}

.login-header h2 {
  color: #1890ff;
  margin-bottom: 10px;
}

.login-header p {
  color: #606266;
  font-size: 14px;
}

.login-btn {
  width: 100%;
  margin-bottom: 10px;
}

.register-btn {
  width: 100%;
}

.error-message {
  margin-top: 15px;
  color: #ff4d4f;
  font-size: 14px;
  text-align: center;
  background-color: #fff1f0;
  padding: 10px;
  border-radius: 4px;
  border: 1px solid #ffccc7;
}
</style>