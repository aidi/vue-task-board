const { validationResult } = require('express-validator')
const { Op } = require('sequelize')
const Task = require('../models/Task')
const User = require('../models/User')

// 获取任务列表
exports.getTasks = async (req, res) => {
  try {
    const { status, priority, assignee_id, startDate, endDate } = req.query
    
    // 构建查询条件
    const where = {}
    if (status) where.status = status
    if (priority) where.priority = priority
    if (assignee_id) where.assignee_id = assignee_id
    if (startDate && endDate) {
      where.planned_start_time = {
        [Op.between]: [new Date(startDate), new Date(endDate)]
      }
    }

    // 查询任务，包含用户信息
    const tasks = await Task.findAll({
      where,
      include: [
        { model: User, as: 'creator', attributes: ['id', 'name', 'email'] },
        { model: User, as: 'assignee', attributes: ['id', 'name', 'email'] },
        { model: User, as: 'requester', attributes: ['id', 'name', 'email'] },
        { model: User, as: 'tester', attributes: ['id', 'name', 'email'] },
        { model: User, as: 'approver', attributes: ['id', 'name', 'email'] }
      ],
      order: [['created_at', 'DESC']]
    })

    res.status(200).json({
      success: true,
      data: tasks
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取任务列表失败',
      error: error.message
    })
  }
}

// 获取任务详情
exports.getTaskById = async (req, res) => {
  try {
    const task = await Task.findByPk(req.params.id, {
      include: [
        { model: User, as: 'creator', attributes: ['id', 'name', 'email'] },
        { model: User, as: 'assignee', attributes: ['id', 'name', 'email'] },
        { model: User, as: 'requester', attributes: ['id', 'name', 'email'] },
        { model: User, as: 'tester', attributes: ['id', 'name', 'email'] },
        { model: User, as: 'approver', attributes: ['id', 'name', 'email'] }
      ]
    })

    if (!task) {
      return res.status(404).json({
        success: false,
        message: '任务不存在'
      })
    }

    res.status(200).json({
      success: true,
      data: task
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取任务详情失败',
      error: error.message
    })
  }
}

// 创建任务
exports.createTask = async (req, res) => {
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

    const taskData = {
      ...req.body,
      creator_id: req.user.id // 创建者为当前登录用户
    }

    // 创建任务
    const task = await Task.create(taskData)

    // 查询完整的任务信息
    const createdTask = await Task.findByPk(task.id, {
      include: [
        { model: User, as: 'creator', attributes: ['id', 'name', 'email'] },
        { model: User, as: 'assignee', attributes: ['id', 'name', 'email'] },
        { model: User, as: 'requester', attributes: ['id', 'name', 'email'] },
        { model: User, as: 'tester', attributes: ['id', 'name', 'email'] },
        { model: User, as: 'approver', attributes: ['id', 'name', 'email'] }
      ]
    })

    res.status(201).json({
      success: true,
      message: '任务创建成功',
      data: createdTask
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '创建任务失败',
      error: error.message
    })
  }
}

// 更新任务
exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params
    
    // 验证请求数据
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: '验证失败',
        errors: errors.array()
      })
    }

    // 查找任务
    const task = await Task.findByPk(id)
    if (!task) {
      return res.status(404).json({
        success: false,
        message: '任务不存在'
      })
    }

    // 更新任务状态时，同时更新相应的实际时间
    const updateData = { ...req.body }
    if (updateData.status) {
      const now = new Date()
      switch (updateData.status) {
        case 'in_progress':
          updateData.actual_start_time = now
          break
        case 'testing':
          updateData.actual_test_time = now
          break
        case 'completed':
          updateData.actual_approval_time = now
          updateData.actual_completion_time = now
          break
      }
    }

    // 更新任务
    await task.update(updateData)

    // 查询更新后的任务信息
    const updatedTask = await Task.findByPk(id, {
      include: [
        { model: User, as: 'creator', attributes: ['id', 'name', 'email'] },
        { model: User, as: 'assignee', attributes: ['id', 'name', 'email'] },
        { model: User, as: 'requester', attributes: ['id', 'name', 'email'] },
        { model: User, as: 'tester', attributes: ['id', 'name', 'email'] },
        { model: User, as: 'approver', attributes: ['id', 'name', 'email'] }
      ]
    })

    res.status(200).json({
      success: true,
      message: '任务更新成功',
      data: updatedTask
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '更新任务失败',
      error: error.message
    })
  }
}

// 删除任务
exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params

    // 查找任务
    const task = await Task.findByPk(id)
    if (!task) {
      return res.status(404).json({
        success: false,
        message: '任务不存在'
      })
    }

    // 检查权限（只有创建者或管理员可以删除）
    if (task.creator_id !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: '没有权限删除此任务'
      })
    }

    // 删除任务
    await task.destroy()

    res.status(200).json({
      success: true,
      message: '任务删除成功'
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '删除任务失败',
      error: error.message
    })
  }
}

// 获取任务统计信息
exports.getTaskStats = async (req, res) => {
  try {
    const { count, rows } = await Task.findAndCountAll()
    
    // 按状态统计
    const statusStats = {}
    const statuses = ['not_started', 'in_progress', 'testing', 'completed', 'rejected']
    
    for (const status of statuses) {
      const statusCount = await Task.count({ where: { status } })
      statusStats[status] = statusCount
    }

    // 计算延期任务数量
    const now = new Date()
    const overdueCount = await Task.count({
      where: {
        status: { [Op.not]: 'completed' },
        planned_completion_time: { [Op.lt]: now }
      }
    })

    res.status(200).json({
      success: true,
      data: {
        total: count,
        statusStats,
        overdue: overdueCount
      }
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取统计信息失败',
      error: error.message
    })
  }
}