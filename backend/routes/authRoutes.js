const express = require('express')
const { body } = require('express-validator')
const authController = require('../controllers/authController')
const { verifyToken } = require('../middlewares/auth')

const router = express.Router()

// 验证规则
const registerValidation = [
  body('name').isLength({ min: 2, max: 100 }).withMessage('用户名长度必须在2-100个字符之间'),
  body('email').isEmail().withMessage('请输入有效的邮箱地址'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('密码长度必须至少为6个字符')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{6,}$/)
    .withMessage('密码必须包含大小写字母和数字')
]

const loginValidation = [
  body('email').isEmail().withMessage('请输入有效的邮箱地址'),
  body('password').notEmpty().withMessage('请输入密码')
]

const changePasswordValidation = [
  body('oldPassword').notEmpty().withMessage('请输入原密码'),
  body('newPassword')
    .isLength({ min: 6 })
    .withMessage('新密码长度必须至少为6个字符')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{6,}$/)
    .withMessage('新密码必须包含大小写字母和数字')
]

// 路由定义
router.post('/register', registerValidation, authController.register)
router.post('/login', loginValidation, authController.login)
router.get('/me', verifyToken, authController.getCurrentUser)
router.put('/profile', verifyToken, authController.updateProfile)
router.put('/change-password', verifyToken, changePasswordValidation, authController.changePassword)

module.exports = router