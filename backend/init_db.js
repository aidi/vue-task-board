const mysql = require('mysql2/promise');
require('dotenv').config();

// 数据库连接配置
const config = {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT
};

// SQL建表语句
const sqlStatements = `
-- 创建数据库
CREATE DATABASE IF NOT EXISTS vue_task_board DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE vue_task_board;

-- 用户表
CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(100) NOT NULL,
  avatar VARCHAR(255) DEFAULT NULL,
  role ENUM('member', 'admin') DEFAULT 'member',
  status ENUM('active', 'inactive') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 任务表
CREATE TABLE IF NOT EXISTS tasks (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  creator_id INT NOT NULL,
  assignee_id INT DEFAULT NULL,
  requester_id INT DEFAULT NULL,
  tester_id INT DEFAULT NULL,
  approver_id INT DEFAULT NULL,
  status ENUM('not_started', 'in_progress', 'testing', 'completed', 'rejected') DEFAULT 'not_started',
  priority ENUM('low', 'medium', 'high', 'urgent') DEFAULT 'medium',
  planned_start_time DATETIME DEFAULT NULL,
  planned_test_time DATETIME DEFAULT NULL,
  planned_approval_time DATETIME DEFAULT NULL,
  planned_completion_time DATETIME DEFAULT NULL,
  actual_start_time DATETIME DEFAULT NULL,
  actual_test_time DATETIME DEFAULT NULL,
  actual_approval_time DATETIME DEFAULT NULL,
  actual_completion_time DATETIME DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (creator_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (assignee_id) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (requester_id) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (tester_id) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (approver_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 任务评论表
CREATE TABLE IF NOT EXISTS task_comments (
  id INT PRIMARY KEY AUTO_INCREMENT,
  task_id INT NOT NULL,
  user_id INT NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 任务附件表
CREATE TABLE IF NOT EXISTS task_attachments (
  id INT PRIMARY KEY AUTO_INCREMENT,
  task_id INT NOT NULL,
  user_id INT NOT NULL,
  file_name VARCHAR(255) NOT NULL,
  file_path VARCHAR(255) NOT NULL,
  file_size INT NOT NULL,
  file_type VARCHAR(100) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 任务历史记录表
CREATE TABLE IF NOT EXISTS task_history (
  id INT PRIMARY KEY AUTO_INCREMENT,
  task_id INT NOT NULL,
  user_id INT NOT NULL,
  action_type VARCHAR(50) NOT NULL,
  old_value TEXT DEFAULT NULL,
  new_value TEXT DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 创建索引
CREATE INDEX idx_tasks_status ON tasks(status);
CREATE INDEX idx_tasks_creator ON tasks(creator_id);
CREATE INDEX idx_tasks_assignee ON tasks(assignee_id);
CREATE INDEX idx_tasks_priority ON tasks(priority);
CREATE INDEX idx_tasks_dates ON tasks(planned_start_time, planned_completion_time);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_status ON users(status);
CREATE INDEX idx_comments_task ON task_comments(task_id);
CREATE INDEX idx_attachments_task ON task_attachments(task_id);
CREATE INDEX idx_history_task ON task_history(task_id);

-- 创建管理员用户
INSERT INTO users (email, password, name, role) VALUES (
  'admin@example.com',
  '$2a$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW',
  '系统管理员',
  'admin'
) ON DUPLICATE KEY UPDATE 
  password = '$2a$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW',
  name = '系统管理员',
  role = 'admin';
`;

// 执行初始化
async function initDatabase() {
  let connection;
  try {
    console.log('开始初始化数据库...');
    
    // 首先连接到MySQL服务器（不指定数据库）
    connection = await mysql.createConnection({
      ...config,
      multipleStatements: true
    });
    
    console.log('连接到MySQL服务器成功');
    
    // 执行所有SQL语句
    await connection.query(sqlStatements);
    
    console.log('数据库初始化成功！');
    console.log(`数据库 ${process.env.DB_NAME} 已创建/更新`);
    console.log('所有表结构已创建/更新');
    console.log('管理员用户已创建/更新');
    console.log('密码: admin123');
    
  } catch (error) {
    console.error('数据库初始化失败:', error.message);
    console.error('错误详情:', error);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
      console.log('数据库连接已关闭');
    }
  }
}

// 运行初始化脚本
initDatabase();