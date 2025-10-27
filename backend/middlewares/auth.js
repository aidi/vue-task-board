const jwt = require('jsonwebtoken')
const User = require('../models/User')
require('dotenv').config()

// JWT验证中间件
exports.verifyToken = async (req, res, next) => {
  try {
    // 从请求头获取token
    const token = req.headers.authorization?.split(' ')[1]
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: '缺少认证token'
      })
    }
    
    // 验证token
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    
    // 查找用户
    const user = await User.findByPk(decoded.id)
    
    if (!user || user.status !== 'active') {
      return res.status(401).json({
        success: false,
        message: '用户不存在或已被禁用'
      })
    }
    
    // 将用户信息存储在请求对象中
    req.user = user
    next()
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'token已过期'
      })
    }
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        message: '无效的token'
      })
    }
    res.status(500).json({
      success: false,
      message: '认证失败',
      error: error.message
    })
  }
}

// 管理员权限中间件
exports.isAdmin = async (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next()
  } else {
    res.status(403).json({
      success: false,
      message: '需要管理员权限'
    })
  }
}