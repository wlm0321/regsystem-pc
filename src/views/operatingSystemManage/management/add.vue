<template>
  <div class="system_add padd15">
    <el-row>
      <el-form ref="system_addForm" :rules="addFormRules" label-width="100px" :model="system_addForm">
        <el-col :span="24">
          <el-form-item label="姓名" prop="name">
            <el-input v-model="system_addForm.name" class="w200" placeholder="请输入姓名" :disabled="!systemShow" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="账号" prop="username">
            <el-input v-model="system_addForm.username" :disabled="!systemShow" class="w200" placeholder="请输入账号" />
          </el-form-item>
        </el-col>
        <el-col v-if="systemShow" :span="24">
          <el-form-item label="所属项目和岗位" label-width="110px">
            <el-button type="primary" size="small" @click="addProject">添加</el-button>
          </el-form-item>
        </el-col>
      </el-form>
    </el-row>
    <el-table :data="addTable" style="width: 100%" class="addTable" :cell-style="{textAlign:'center'}" :header-cell-style="{textAlign: 'center'}">
      <el-table-column type="index" width="100" label="序号" />
      <el-table-column prop="projectId" label="项目">
        <template slot-scope="scope">
          <el-select v-model="addTable[scope.$index].projectId" class="w200" filterable placeholder="请选择项目" :disabled="!systemShow">
            <el-option v-for="(proI,k) in projectIdList" :key="k+scope.$index" :label="proI.name" :value="proI.projectId" />
          </el-select>
        </template>
      </el-table-column>
      <el-table-column prop="jobs" label="岗位">
        <template slot-scope="scope">
          <el-select v-model="addTable[scope.$index].jobs" class="w200" :disabled="!systemShow" multiple filterable placeholder="请选择岗位">
            <el-option v-for="(useI,k) in userStation" :key="k+scope.$index" :label="useI.intro" :value="useI.code" />
          </el-select>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="200px">
        <template slot-scope="scope">
          <div class="just_warp">
            <span class="opr-btn btn-delete" :class="{poiNone:!systemShow}" @click="deleteData(scope.$index)">删除</span>
          </div>
        </template>
      </el-table-column>
    </el-table>
    <div v-if="systemShow" class="system_add_Footer">
      <el-button @click="returnGO">
        取消
      </el-button>
      <el-button type="primary" :loading="butDis" @click="addAccount">
        保存
      </el-button>
    </div>
  </div>
</template>
<script>
import { userAdd, userInfo, userEdit } from '@/api/operatingSystem'
import { commonProjects } from '@/api/config'
export default {
  data() {
    return {
      system_addForm: {
        name: '',
        username: '',
        projects: []
      },
      butDis: false,
      systemShow: true, // 是否可编辑
      projectIdList: [],
      userStation: [],
      addTable: [{ projectId: '', jobs: [] }],
      addFormRules: {
        name: { required: true, message: '请输入名字', trigger: 'blur' },
        username: { required: true, message: '请输入账号', trigger: 'blur' }
      }
    }
  },
  mounted() {
    if (this.$route.query.system === 'details') { // 详情进来 不可编辑
      this.systemShow = false
    } else { // 新增 | 编辑
      this.systemShow = true
    }
    if (this.$route.query.userId) {
      this._userInfo()
    }
    this.selectStartGet()
    this._commonProjects()
  },
  methods: {
    deleteData(i) {
      this.addTable.splice(i, 1)
    },
    returnGO() {
      this.$router.go(-1)
    },
    addProject() {
      this.addTable.push({ projectId: '', jobs: [] })
    },
    async  _userInfo() {
      const postData = {
        userId: this.$route.query.userId
      }
      const data = await userInfo(postData)
      if (data.code === 20000) {
        this.addTable = data.data.projects
        this.system_addForm.userId = data.data.userId
        this.$fn.setVal(this.system_addForm, data.data)
      }
    },
    addAccount() {
      this.$refs.system_addForm.validate(async(valid) => {
        if (valid) {
          this.butDis = true
          if (!this.addTable.length) {
            this.$message.warning('请添加至少一条数据')
          } else { // 有数据时
            try {
              this.addTable.map((item) => {
                if (!item.projectId || !item.jobs.length) {
                  this.$message.warning('还有未选择的项目或岗位')
                  throw new Error() // 主动去抛出一个错误
                }
              })
            } catch (e) {
              this.butDis = false
              return false
            }
          }
          const postData = {
            ...this.system_addForm, projects: this.addTable
          }
          let data
          let title
          if (this.$route.query.userId) { // 编辑
            data = await userEdit(postData)
            title = '编辑成功'
          } else {
            data = await userAdd(postData)
            title = '添加成功'
          }
          if (data.code === 20000) {
            this.successMess(title)
          } else {
            this.butDis = false
          }
        } else {
          this.butDis = false
          this.$fn.messageHint()
          return false
        }
      })
    },
    successMess(val) {
      this.$message.success(val)
      this.butDis = false
      this.$router.go(-1)
    },
    async _commonProjects() { // 项目列表
      const data = await commonProjects()
      if (data.code === 20000) {
        this.projectIdList = data.data.array
      }
    },
    selectStartGet() {
      const dataList = [133] // 133 用户岗位
      Object.keys(dataList).forEach(async(item) => {
        const data = await this.$fn._commonEnums(dataList[item])
        if (dataList[item] === 133) {
          this.userStation = data
        }
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.system_add {
  width: 100%;
  .addTable {
    margin-bottom: 60px;
  }
  .system_add_Footer {
    z-index: 10000 !important;
    height: 60px;
    line-height: 60px;
    position: absolute;
    bottom: 0;
    background: #fff;
    border-top: 1px solid #ccc;
    width: 100%;
    margin-left: -30px;
    text-align: center;
  }
}
</style>

