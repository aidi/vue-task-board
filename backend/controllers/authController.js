const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { validationResult } = require('express-validator')
const User = require('../models/User')
require('dotenv').config()

// 生成JWT token
const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  )
}

// 用户注册
exports.register = async (req, res) => {
  try {
    // 为了测试注册失败，直接返回错误
    return res.status(400).json({
      success: false,
      message: '测试注册失败，这是一个模拟错误'
    })
  } catch (error) {
    console.error('注册失败:', error)
    return res.status(500).json({
      success: false,
      message: '服务器错误，注册失败'
    })
  }
}

// 用户登录
exports.login = async (req, res) => {
  try {
    // 验证请求数据
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: '验证失败',
        errors: errors.array()
      })
    }

    const { email, password } = req.body

    // 查找用户
    const user = await User.findOne({ where: { email } })
    if (!user) {
      return res.status(401).json({
        success: false,
        message: '邮箱或密码错误'
      })
    }

    // 检查用户状态
    if (user.status !== 'active') {
      return res.status(401).json({
        success: false,
        message: '账号已被禁用'
      })
    }

    // 验证密码
    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: '邮箱或密码错误'
      })
    }

    // 生成token
    const token = generateToken(user.id)

    // 不返回密码
    const userData = user.toJSON()
    delete userData.password

    res.status(200).json({
      success: true,
      message: '登录成功',
      token,
      user: userData
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '登录失败',
      error: error.message
    })
  }
}

// 获取当前用户信息
exports.getCurrentUser = async (req, res) => {
  try {
    // req.user 已经在auth中间件中设置
    const userData = req.user.toJSON()
    delete userData.password

    res.status(200).json({
      success: true,
      user: userData
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取用户信息失败',
      error: error.message
    })
  }
}

// 更新用户信息
exports.updateProfile = async (req, res) => {
  try {
    const { name, avatar } = req.body
    const user = req.user

    // 更新用户信息
    await user.update({
      name: name || user.name,
      avatar: avatar || user.avatar
    })

    const userData = user.toJSON()
    delete userData.password

    res.status(200).json({
      success: true,
      message: '更新成功',
      user: userData
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '更新失败',
      error: error.message
    })
  }
}

// 修改密码
exports.changePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body
    const user = req.user

    // 验证旧密码
    const isPasswordValid = await bcrypt.compare(oldPassword, user.password)
    if (!isPasswordValid) {
      return res.status(400).json({
        success: false,
        message: '原密码错误'
      })
    }

    // 加密新密码
    const salt = await bcrypt.genSalt(parseInt(process.env.BCRYPT_SALT_ROUNDS))
    const hashedPassword = await bcrypt.hash(newPassword, salt)

    // 更新密码
    await user.update({ password: hashedPassword })

    res.status(200).json({
      success: true,
      message: '密码修改成功'
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '密码修改失败',
      error: error.message
    })
  }
}