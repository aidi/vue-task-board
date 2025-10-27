const { Sequelize } = require('sequelize')

// 创建SQLite数据库连接实例
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite',
  logging: console.log,
  define: {
    timestamps: true,
    charset: 'utf8mb4',
    collate: 'utf8mb4_unicode_ci'
  }
})

// 测试数据库连接
const testConnection = async () => {
  try {
    await sequelize.authenticate()
    console.log('数据库连接成功')
  } catch (error) {
    console.error('数据库连接失败:')
    console.error('错误名称:', error.name)
    console.error('错误消息:', error.message)
    console.error('错误详情:', error)
    process.exit(1)
  }
}

module.exports = {
  sequelize,
  testConnection
}