const app = require('./app')
const { sequelize, testConnection } = require('./config/db')
const User = require('./models/User')
const Task = require('./models/Task')
require('dotenv').config()

const PORT = process.env.PORT || 3000

// 初始化数据库
const initDatabase = async () => {
  try {
    // 测试数据库连接
    await testConnection()
    
    // 自动同步模型到数据库（开发环境）
    if (process.env.NODE_ENV === 'development') {
      await sequelize.sync({ alter: true })
      console.log('数据库模型同步完成')
    }
    
    // 检查是否需要创建管理员账户
    await createAdminUser()
    
    return true
  } catch (error) {
    console.error('数据库初始化失败:', error.message)
    // 不再直接退出，而是返回失败状态
    return false
  }
}

// 创建管理员账户
const createAdminUser = async () => {
  try {
    const adminEmail = 'admin@example.com'
    const adminExists = await User.findOne({ where: { email: adminEmail } })
    
    if (!adminExists) {
      // 注意：这里在实际生产环境中应该使用更安全的密码生成方式
      const bcrypt = require('bcryptjs')
      const hashedPassword = await bcrypt.hash('admin123', 10)
      
      await User.create({
        email: adminEmail,
        password: hashedPassword,
        name: '系统管理员',
        role: 'admin',
        status: 'active'
      })
      
      console.log('管理员账户已创建: admin@example.com / admin123')
    }
  } catch (error) {
    console.error('创建管理员账户失败:', error.message)
  }
}

// 启动服务器
const startServer = async () => {
  try {
    // 初始化数据库，但即使失败也继续启动服务器
    const dbInitialized = await initDatabase()
    
    // 启动HTTP服务器
    app.listen(PORT, () => {
      console.log(`服务器运行在 http://localhost:${PORT}`)
      console.log(`API文档地址: http://localhost:${PORT}/api`)
      console.log(`健康检查地址: http://localhost:${PORT}/health`)
      if (!dbInitialized) {
        console.log('警告: 数据库连接失败，部分功能可能不可用')
      }
    })
  } catch (error) {
    console.error('服务器启动失败:', error.message)
    // 移除进程退出，让服务器尝试继续启动
    console.error('服务器尝试在错误状态下继续启动...')
    
    // 尝试直接启动服务器
    try {
      const app = require('./app')
      const PORT = process.env.PORT || 3000
      app.listen(PORT, () => {
        console.log(`服务器运行在 http://localhost:${PORT} (在错误状态下)`)
        console.log(`API文档地址: http://localhost:${PORT}/api`)
        console.log(`健康检查地址: http://localhost:${PORT}/health`)
      })
    } catch (startError) {
      console.error('无法启动服务器:', startError)
    }
  }
}

// 启动应用
startServer()