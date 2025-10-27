const express = require('express')
const { body } = require('express-validator')
const taskController = require('../controllers/taskController')
const { verifyToken } = require('../middlewares/auth')

const router = express.Router()

// 验证规则
const taskValidation = [
  body('title')
    .isLength({ min: 2, max: 255 })
    .withMessage('任务标题长度必须在2-255个字符之间'),
  body('description').notEmpty().withMessage('请输入任务描述'),
  body('requester_id').notEmpty().withMessage('请选择需求方'),
  body('assignee_id').notEmpty().withMessage('请选择负责人'),
  body('tester_id').notEmpty().withMessage('请选择测试方'),
  body('approver_id').notEmpty().withMessage('请选择验收方'),
  body('priority')
    .isIn(['low', 'medium', 'high', 'urgent'])
    .withMessage('优先级必须是以下之一: low, medium, high, urgent'),
  body('status')
    .optional()
    .isIn(['not_started', 'in_progress', 'testing', 'completed', 'rejected'])
    .withMessage('状态必须是以下之一: not_started, in_progress, testing, completed, rejected')
]

// 路由定义
router.get('/', verifyToken, taskController.getTasks)
router.get('/:id', verifyToken, taskController.getTaskById)
router.post('/', verifyToken, taskValidation, taskController.createTask)
router.put('/:id', verifyToken, taskValidation, taskController.updateTask)
router.delete('/:id', verifyToken, taskController.deleteTask)
router.get('/stats/summary', verifyToken, taskController.getTaskStats)

module.exports = router