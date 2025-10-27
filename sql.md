# 数据库建表说明

## 数据库创建

```sql
CREATE DATABASE IF NOT EXISTS vue_task_board DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE vue_task_board;
```

## 用户表 (users)

```sql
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
```

## 任务表 (tasks)

```sql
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
```

## 任务评论表 (task_comments)

```sql
CREATE TABLE IF NOT EXISTS task_comments (
  id INT PRIMARY KEY AUTO_INCREMENT,
  task_id INT NOT NULL,
  user_id INT NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

## 任务附件表 (task_attachments)

```sql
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
```

## 任务历史记录表 (task_history)

```sql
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
```

## 索引优化

```sql
-- 为任务表添加索引以提高查询性能
CREATE INDEX idx_tasks_status ON tasks(status);
CREATE INDEX idx_tasks_creator ON tasks(creator_id);
CREATE INDEX idx_tasks_assignee ON tasks(assignee_id);
CREATE INDEX idx_tasks_priority ON tasks(priority);
CREATE INDEX idx_tasks_dates ON tasks(planned_start_time, planned_completion_time);

-- 为用户表添加索引
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_status ON users(status);

-- 为评论和附件添加索引
CREATE INDEX idx_comments_task ON task_comments(task_id);
CREATE INDEX idx_attachments_task ON task_attachments(task_id);
CREATE INDEX idx_history_task ON task_history(task_id);
```

## 初始化数据

### 创建管理员用户

```sql
-- 密码为 'admin123' (经过bcrypt加密)
INSERT INTO users (email, password, name, role) VALUES (
  'admin@example.com',
  '$2a$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW',
  '系统管理员',
  'admin'
);
```

### 创建示例任务状态

```sql
-- 任务状态数据通过ENUM类型已经定义，这里仅作为参考
-- 任务状态：not_started (待开始), in_progress (进行中), testing (测试中), completed (已完成), rejected (已拒绝)
```