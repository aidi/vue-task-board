<template>
  <div class="dashboard">
    <!-- 统计卡片 -->
    <div class="stats-cards">
      <el-card class="stat-card">
        <div class="stat-content">
          <div class="stat-icon">
            <i class="el-icon-todo-list"></i>
          </div>
          <div class="stat-info">
            <div class="stat-number">{{ taskStats.total }}</div>
            <div class="stat-label">总任务数</div>
          </div>
        </div>
      </el-card>
      <el-card class="stat-card">
        <div class="stat-content">
          <div class="stat-icon in-progress">
            <i class="el-icon-loading"></i>
          </div>
          <div class="stat-info">
            <div class="stat-number">{{ taskStats.inProgress }}</div>
            <div class="stat-label">进行中</div>
          </div>
        </div>
      </el-card>
      <el-card class="stat-card">
        <div class="stat-content">
          <div class="stat-icon completed">
            <i class="el-icon-circle-check"></i>
          </div>
          <div class="stat-info">
            <div class="stat-number">{{ taskStats.completed }}</div>
            <div class="stat-label">已完成</div>
          </div>
        </div>
      </el-card>
      <el-card class="stat-card">
        <div class="stat-content">
          <div class="stat-icon overdue">
            <i class="el-icon-warning"></i>
          </div>
          <div class="stat-info">
            <div class="stat-number">{{ taskStats.overdue }}</div>
            <div class="stat-label">已延期</div>
          </div>
        </div>
      </el-card>
    </div>

    <!-- 任务看板 -->
    <div class="kanban-container">
      <el-card class="kanban-card">
        <div slot="header" class="card-header">
          <span>任务看板</span>
          <el-button type="primary" size="small" @click="refreshTasks">
            <i class="el-icon-refresh"></i> 刷新
          </el-button>
        </div>
        
        <div class="kanban-board">
          <!-- 待开始任务 -->
          <div class="kanban-column">
            <div class="column-header">
              <div class="column-title">
                <i class="el-icon-time"></i> 待开始
              </div>
              <span class="task-count">{{ tasksByStatus('not_started').length }}</span>
            </div>
            <div class="column-content">
              <el-card 
                v-for="task in tasksByStatus('not_started')" 
                :key="task.id" 
                class="task-card"
                :class="{ 'task-overdue': isOverdue(task) }"
                @click="goToTaskDetail(task.id)"
              >
                <div class="task-card-header">
                  <h3 class="task-title">{{ task.title }}</h3>
                  <div class="task-status status-not_started status-badge">待开始</div>
                </div>
                <div class="task-meta">
                  <span class="task-requester">需求方: {{ getUserName(task.requester_id) }}</span>
                </div>
                <div class="task-time">
                  <i class="el-icon-date"></i> {{ formatDate(task.planned_start_time) }}
                </div>
              </el-card>
            </div>
          </div>

          <!-- 进行中任务 -->
          <div class="kanban-column">
            <div class="column-header">
              <div class="column-title">
                <i class="el-icon-loading"></i> 进行中
              </div>
              <span class="task-count">{{ tasksByStatus('in_progress').length }}</span>
            </div>
            <div class="column-content">
              <el-card 
                v-for="task in tasksByStatus('in_progress')" 
                :key="task.id" 
                class="task-card"
                :class="{ 'task-overdue': isOverdue(task) }"
                @click="goToTaskDetail(task.id)"
              >
                <div class="task-card-header">
                  <h3 class="task-title">{{ task.title }}</h3>
                  <div class="task-status status-in_progress status-badge">进行中</div>
                </div>
                <div class="task-meta">
                  <span class="task-assignee">负责人: {{ getUserName(task.assignee_id) }}</span>
                </div>
                <div class="task-time">
                  <i class="el-icon-date"></i> {{ formatDate(task.planned_test_time) }}
                </div>
              </el-card>
            </div>
          </div>

          <!-- 测试中任务 -->
          <div class="kanban-column">
            <div class="column-header">
              <div class="column-title">
                <i class="el-icon-s-operation"></i> 测试中
              </div>
              <span class="task-count">{{ tasksByStatus('testing').length }}</span>
            </div>
            <div class="column-content">
              <el-card 
                v-for="task in tasksByStatus('testing')" 
                :key="task.id" 
                class="task-card"
                :class="{ 'task-overdue': isOverdue(task) }"
                @click="goToTaskDetail(task.id)"
              >
                <div class="task-card-header">
                  <h3 class="task-title">{{ task.title }}</h3>
                  <div class="task-status status-testing status-badge">测试中</div>
                </div>
                <div class="task-meta">
                  <span class="task-tester">测试方: {{ getUserName(task.tester_id) }}</span>
                </div>
                <div class="task-time">
                  <i class="el-icon-date"></i> {{ formatDate(task.planned_approval_time) }}
                </div>
              </el-card>
            </div>
          </div>

          <!-- 已完成任务 -->
          <div class="kanban-column">
            <div class="column-header">
              <div class="column-title">
                <i class="el-icon-circle-check"></i> 已完成
              </div>
              <span class="task-count">{{ tasksByStatus('completed').length }}</span>
            </div>
            <div class="column-content">
              <el-card 
                v-for="task in tasksByStatus('completed')" 
                :key="task.id" 
                class="task-card"
                @click="goToTaskDetail(task.id)"
              >
                <div class="task-card-header">
                  <h3 class="task-title">{{ task.title }}</h3>
                  <div class="task-status status-completed status-badge">已完成</div>
                </div>
                <div class="task-meta">
                  <span class="task-approver">验收方: {{ getUserName(task.approver_id) }}</span>
                </div>
                <div class="task-time">
                  <i class="el-icon-date"></i> {{ formatDate(task.actual_completion_time) }}
                </div>
              </el-card>
            </div>
          </div>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Dashboard',
  data() {
    return {
      allUsers: []
    }
  },
  computed: {
    taskStats() {
      const tasks = this.$store.state.tasks
      return {
        total: tasks.length,
        inProgress: tasks.filter(t => t.status === 'in_progress').length,
        completed: tasks.filter(t => t.status === 'completed').length,
        overdue: this.$store.getters.overdueTasks.length
      }
    }
  },
  created() {
    this.refreshTasks()
    this.fetchUsers()
  },
  methods: {
    async refreshTasks() {
      try {
        await this.$store.dispatch('fetchTasks')
      } catch (error) {
        this.$message.error('获取任务失败')
      }
    },
    
    async fetchUsers() {
      try {
        // 这里应该调用获取用户列表的API
        // const response = await this.$axios.get('/users')
        // this.allUsers = response.data
      } catch (error) {
        console.error('获取用户列表失败', error)
      }
    },
    
    tasksByStatus(status) {
      return this.$store.getters.tasksByStatus(status)
    },
    
    isOverdue(task) {
      if (task.status === 'completed') return false
      if (task.planned_completion_time) {
        return new Date(task.planned_completion_time) < new Date()
      }
      return false
    },
    
    formatDate(dateString) {
      if (!dateString) return '未设置'
      const date = new Date(dateString)
      return date.toLocaleDateString('zh-CN')
    },
    
    getUserName(userId) {
      if (!userId) return '未指定'
      // 这里应该从用户列表中查找，暂时返回ID
      return userId
    },
    
    goToTaskDetail(taskId) {
      this.$router.push(`/tasks/${taskId}`)
    }
  }
}
</script>

<style scoped>
.dashboard {
  height: 100%;
}

.stats-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
}

.stat-card {
  transition: transform 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-5px);
}

.stat-content {
  display: flex;
  align-items: center;
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background-color: #e6f7ff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: #1890ff;
  margin-right: 20px;
}

.stat-icon.in-progress {
  background-color: #e6f7ff;
  color: #1890ff;
}

.stat-icon.completed {
  background-color: #f0f9eb;
  color: #52c41a;
}

.stat-icon.overdue {
  background-color: #fff1f0;
  color: #ff4d4f;
}

.stat-number {
  font-size: 32px;
  font-weight: bold;
  color: #303133;
  line-height: 1;
}

.stat-label {
  font-size: 14px;
  color: #606266;
  margin-top: 8px;
}

.kanban-container {
  height: calc(100% - 140px);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.kanban-board {
  display: flex;
  gap: 20px;
  height: calc(100% - 60px);
  overflow-x: auto;
  padding: 10px 0;
}

.kanban-column {
  flex: 0 0 300px;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.column-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  background-color: #f5f7fa;
  border-radius: 4px 4px 0 0;
  border-bottom: 1px solid #ebeef5;
}

.column-title {
  display: flex;
  align-items: center;
  font-weight: 500;
  color: #303133;
}

.column-title i {
  margin-right: 5px;
}

.task-count {
  background-color: #dcdfe6;
  color: #606266;
  border-radius: 10px;
  padding: 2px 8px;
  font-size: 12px;
}

.column-content {
  flex: 1;
  background-color: #f5f7fa;
  overflow-y: auto;
  padding: 10px;
  border-radius: 0 0 4px 4px;
}

.task-card {
  margin-bottom: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
  border-left: 4px solid transparent;
}

.task-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.task-card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 10px;
}

.task-title {
  font-size: 14px;
  font-weight: 500;
  color: #303133;
  margin: 0;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-right: 10px;
}

.task-meta {
  font-size: 12px;
  color: #606266;
  margin-bottom: 8px;
}

.task-time {
  font-size: 12px;
  color: #909399;
  display: flex;
  align-items: center;
}

.task-time i {
  margin-right: 5px;
}

/* 自定义滚动条 */
.kanban-board::-webkit-scrollbar,
.column-content::-webkit-scrollbar {
  height: 8px;
  width: 8px;
}

.kanban-board::-webkit-scrollbar-track,
.column-content::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 4px;
}

.kanban-board::-webkit-scrollbar-thumb,
.column-content::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 4px;
}

.kanban-board::-webkit-scrollbar-thumb:hover,
.column-content::-webkit-scrollbar-thumb:hover {
  background: #555;
}
</style>