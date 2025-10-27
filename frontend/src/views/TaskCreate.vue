<template>
  <div class="task-create">
    <el-card>
      <div slot="header" class="card-header">
        <span>创建新任务</span>
      </div>
      <el-form :model="taskForm" :rules="rules" ref="taskForm" label-width="120px">
        <el-form-item label="任务标题" prop="title">
          <el-input v-model="taskForm.title" placeholder="请输入任务标题" maxlength="200" show-word-limit />
        </el-form-item>
        
        <el-form-item label="任务描述" prop="description">
          <el-input v-model="taskForm.description" type="textarea" :rows="4" placeholder="请输入任务描述" />
        </el-form-item>
        
        <el-form-item label="需求方" prop="requester_id">
          <el-select v-model="taskForm.requester_id" placeholder="请选择需求方">
            <el-option 
              v-for="user in users" 
              :key="user.id" 
              :label="user.name" 
              :value="user.id" 
            />
          </el-select>
        </el-form-item>
        
        <el-form-item label="负责人" prop="assignee_id">
          <el-select v-model="taskForm.assignee_id" placeholder="请选择负责人">
            <el-option 
              v-for="user in users" 
              :key="user.id" 
              :label="user.name" 
              :value="user.id" 
            />
          </el-select>
        </el-form-item>
        
        <el-form-item label="测试方" prop="tester_id">
          <el-select v-model="taskForm.tester_id" placeholder="请选择测试方">
            <el-option 
              v-for="user in users" 
              :key="user.id" 
              :label="user.name" 
              :value="user.id" 
            />
          </el-select>
        </el-form-item>
        
        <el-form-item label="验收方" prop="approver_id">
          <el-select v-model="taskForm.approver_id" placeholder="请选择验收方">
            <el-option 
              v-for="user in users" 
              :key="user.id" 
              :label="user.name" 
              :value="user.id" 
            />
          </el-select>
        </el-form-item>
        
        <el-form-item label="优先级" prop="priority">
          <el-radio-group v-model="taskForm.priority">
            <el-radio label="low">低</el-radio>
            <el-radio label="medium">中</el-radio>
            <el-radio label="high">高</el-radio>
            <el-radio label="urgent">紧急</el-radio>
          </el-radio-group>
        </el-form-item>
        
        <el-divider>时间计划</el-divider>
        
        <el-form-item label="计划开始时间" prop="planned_start_time">
          <el-date-picker
            v-model="taskForm.planned_start_time"
            type="datetime"
            placeholder="选择日期时间"
            style="width: 100%"
          />
        </el-form-item>
        
        <el-form-item label="计划测试时间" prop="planned_test_time">
          <el-date-picker
            v-model="taskForm.planned_test_time"
            type="datetime"
            placeholder="选择日期时间"
            style="width: 100%"
          />
        </el-form-item>
        
        <el-form-item label="计划验收时间" prop="planned_approval_time">
          <el-date-picker
            v-model="taskForm.planned_approval_time"
            type="datetime"
            placeholder="选择日期时间"
            style="width: 100%"
          />
        </el-form-item>
        
        <el-form-item label="计划完成时间" prop="planned_completion_time">
          <el-date-picker
            v-model="taskForm.planned_completion_time"
            type="datetime"
            placeholder="选择日期时间"
            style="width: 100%"
          />
        </el-form-item>
        
        <el-form-item>
          <el-button type="primary" @click="handleSubmit" :loading="$store.state.loading">
            提交
          </el-button>
          <el-button @click="handleCancel">取消</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'TaskCreate',
  data() {
    return {
      taskForm: {
        title: '',
        description: '',
        requester_id: '',
        assignee_id: '',
        tester_id: '',
        approver_id: '',
        priority: 'medium',
        status: 'not_started',
        planned_start_time: '',
        planned_test_time: '',
        planned_approval_time: '',
        planned_completion_time: ''
      },
      rules: {
        title: [
          { required: true, message: '请输入任务标题', trigger: 'blur' },
          { min: 2, max: 200, message: '标题长度在 2 到 200 个字符', trigger: 'blur' }
        ],
        description: [
          { required: true, message: '请输入任务描述', trigger: 'blur' }
        ],
        requester_id: [
          { required: true, message: '请选择需求方', trigger: 'change' }
        ],
        assignee_id: [
          { required: true, message: '请选择负责人', trigger: 'change' }
        ],
        tester_id: [
          { required: true, message: '请选择测试方', trigger: 'change' }
        ],
        approver_id: [
          { required: true, message: '请选择验收方', trigger: 'change' }
        ],
        planned_start_time: [
          { required: true, message: '请选择计划开始时间', trigger: 'change' }
        ],
        planned_completion_time: [
          { required: true, message: '请选择计划完成时间', trigger: 'change' }
        ]
      },
      users: [] // 这里应该从API获取所有用户列表
    }
  },
  created() {
    this.fetchUsers()
    // 默认设置当前用户为创建者
    if (this.$store.state.user) {
      this.taskForm.requester_id = this.$store.state.user.id
    }
  },
  methods: {
    async fetchUsers() {
      try {
        // 这里应该调用获取用户列表的API
        // const response = await this.$axios.get('/users')
        // this.users = response.data
        
        // 暂时使用模拟数据
        this.users = [
          { id: 1, name: '系统管理员' },
          { id: 2, name: '张三' },
          { id: 3, name: '李四' },
          { id: 4, name: '王五' }
        ]
      } catch (error) {
        this.$message.error('获取用户列表失败')
      }
    },
    
    handleSubmit() {
      this.$refs.taskForm.validate(async (valid) => {
        if (valid) {
          try {
            await this.$store.dispatch('createTask', this.taskForm)
            this.$message.success('任务创建成功')
            this.$router.push('/tasks')
          } catch (error) {
            this.$message.error('任务创建失败')
          }
        }
      })
    },
    
    handleCancel() {
      this.$confirm('确定要取消创建吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$router.push('/tasks')
      }).catch(() => {
        // 用户取消操作
      })
    }
  }
}
</script>

<style scoped>
.task-create {
  max-width: 800px;
  margin: 0 auto;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.el-divider {
  margin: 20px 0;
}
</style>