const { DataTypes } = require('sequelize')
const { sequelize } = require('../config/db')
const User = require('./User')

// 定义任务模型
const Task = sequelize.define('Task', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  title: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: {
      notEmpty: true,
      len: [2, 255]
    }
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  creator_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: User,
      key: 'id'
    }
  },
  assignee_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: User,
      key: 'id'
    }
  },
  requester_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: User,
      key: 'id'
    }
  },
  tester_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: User,
      key: 'id'
    }
  },
  approver_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: User,
      key: 'id'
    }
  },
  status: {
    type: DataTypes.STRING(20),
    defaultValue: 'not_started',
    validate: {
      isIn: [['not_started', 'in_progress', 'testing', 'completed', 'rejected']]
    }
  },
  priority: {
    type: DataTypes.STRING(20),
    defaultValue: 'medium',
    validate: {
      isIn: [['low', 'medium', 'high', 'urgent']]
    }
  },
  planned_start_time: {
    type: DataTypes.DATE,
    allowNull: true
  },
  planned_test_time: {
    type: DataTypes.DATE,
    allowNull: true
  },
  planned_approval_time: {
    type: DataTypes.DATE,
    allowNull: true
  },
  planned_completion_time: {
    type: DataTypes.DATE,
    allowNull: true
  },
  actual_start_time: {
    type: DataTypes.DATE,
    allowNull: true
  },
  actual_test_time: {
    type: DataTypes.DATE,
    allowNull: true
  },
  actual_approval_time: {
    type: DataTypes.DATE,
    allowNull: true
  },
  actual_completion_time: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  tableName: 'tasks',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',

})

// 定义关联关系
Task.belongsTo(User, { as: 'creator', foreignKey: 'creator_id' })
Task.belongsTo(User, { as: 'assignee', foreignKey: 'assignee_id' })
Task.belongsTo(User, { as: 'requester', foreignKey: 'requester_id' })
Task.belongsTo(User, { as: 'tester', foreignKey: 'tester_id' })
Task.belongsTo(User, { as: 'approver', foreignKey: 'approver_id' })

module.exports = Task