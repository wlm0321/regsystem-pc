<template>
  <div class="operatingSystemManage padd15">
    <el-row>
      <el-form ref="operatingSystemForm" :inline="true" :model="operatingSystemForm">
        <el-form-item label="姓名" prop="name">
          <el-input v-model="operatingSystemForm.name" class="w200" placeholder="请输入姓名" />
        </el-form-item>
        <el-form-item label="账号" prop="username">
          <el-input v-model="operatingSystemForm.username" class="w200" placeholder="请输入账号" />
        </el-form-item>
        <el-button type="primary" size="small" class=" but-search but" @click="search">
          <svg-icon icon-class="sousuo" class="mr5 " font-size="16px" />查询
        </el-button>
        <el-button size="small" class=" but-reset but" @click="reset('operatingSystemForm')">
          <svg-icon icon-class="reset" class="mr5" font-size="16px" />重置
        </el-button>
      </el-form>
    </el-row>
    <el-row>
      <div class="dis-flex-bet">
        <div class="text-l">
          <el-button type="primary" size="small" class=" but-search but mr5" @click="addSystem">
            <svg-icon icon-class="tianjia1 " class="mr5" font-size="16px" />
            新增
          </el-button>
        </div>
        <div class="text-r">
          <!-- <el-button type="primary" size="small" class=" but-search but" @click="search">
            <svg-icon icon-class="sousuo" class="mr5 " font-size="16px" />查询
          </el-button>
          <el-button size="small" class=" but-reset but" @click="reset('operatingSystemForm')">
            <svg-icon icon-class="reset" class="mr5" font-size="16px" />重置
          </el-button> -->
        </div>
      </div>
    </el-row>
    <table-list ref="table" class="mt10" api="/api/home/user/user/list" :search-param="operatingSystemForm" :keep-alive="true">
      <el-table-column :label="'姓名'">
        <template slot-scope="scope">
          {{ scope.row.name }}
        </template>
      </el-table-column>
      <el-table-column :label="'账号'">
        <template slot-scope="scope">
          {{ scope.row.username }}
        </template>
      </el-table-column>
      <el-table-column :label="'用户来源'">
        <template slot-scope="scope">
          {{ scope.row.UserSourceIntro }}
        </template>
      </el-table-column>
      <el-table-column :label="'操作'" width="260">
        <template slot-scope="scope">
          <div class="just_warp">
            <span class="opr-btn btn-edit mb8" @click="details(scope.row,'details')">详情</span>
            <span class="opr-btn btn-edit mb8" :class="{poiNone : scope.row.status == 0 || scope.row.source === 102 ? true : false}" @click="details(scope.row,'edit')">编辑</span>
            <span class="opr-btn btn-delete mb8" type="text" size="small" :class="{ poiNone : scope.row.source === 102 ? true :false}" @click="forbidden(scope.row)">{{ scope.row.status === 1 ?'禁用':'启用' }}</span>
            <span class="opr-btn btn-leave" :class="{poiNone : scope.row.status == 0 || scope.row.source === 102 ? true :false}" @click="resetPassword(scope.row)">重置密码</span>
          </div>

        </template>
      </el-table-column>
    </table-list>
    <el-dialog v-if="operatingSystemShow" width="40%" :title="operatingSystemTitle" :close-on-click-modal="true" :visible.sync="operatingSystemShow">
      <el-form ref="operatingSystemAddForm" :rules="operatingSystemAddFormRules" :model="operatingSystemAddForm">
        <form-row :label="'姓名:'" :alt="'name'" :need="operatingSystemTitle !== '账号详情'? true:false">
          <div slot="con">
            <el-input v-if="operatingSystemTitle !== '账号详情'" v-model="operatingSystemAddForm.name" v-trim placeholder="请输入姓名" />
            <span v-else>{{ operatingSystemAddForm.name | isExist }}</span>
          </div>
        </form-row>
        <form-row :label="'手机号:'" :alt="'phone'" :need="operatingSystemTitle !== '账号详情'? true:false">
          <div slot="con">
            <el-input v-if="operatingSystemTitle !== '账号详情'" v-model="operatingSystemAddForm.phone" v-trim placeholder="请输入11位手机号" />
            <span v-else>{{ operatingSystemAddForm.phone | isExist }}</span>
          </div>
        </form-row>
        <form-row :label="'人员角色:'" :alt="'roleType'" :need="operatingSystemTitle !== '账号详情'? true:false">
          <div slot="con">
            <el-select v-if="operatingSystemTitle !== '账号详情'" v-model="operatingSystemAddForm.roleType" placeholder="请选择角色名称">
              <el-option v-for="(rolTI,k) in roleTypeList" :key="k+'roleTypeListTwo'" :label="rolTI.intro" :value="rolTI.code" />
            </el-select>
            <span v-else>{{ operatingSystemAddForm.RoleTypeIntro | isExist }}</span>
          </div>
        </form-row>
        <form-row :label="'分配项目:'" :alt="'projectIds'" :need="operatingSystemTitle !== '账号详情'? true:false">
          <div slot="con">
            <el-select v-if="operatingSystemTitle !== '账号详情'" v-model="operatingSystemAddForm.projectIds" multiple placeholder="请选择分配项目">
              <el-option v-for="(proI,k) in projectIdList" :key="k+'projectIdList'" :label="proI.name" :value="proI.projectId" />
            </el-select>
            <span v-else>{{ operatingSystemAddForm.projectNames.join(',') | isExist }}</span>
          </div>
        </form-row>
      </el-form>
      <div v-if="operatingSystemTitle !== '账号详情'" slot="footer" class="cancel">
        <el-button class="cancel" @click="operatingSystemShow = false">取消</el-button>
        <el-button type="primary" :loading="butDis" @click="saveSystem">保存</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { userAdd, userEdit, userEditStatus, userResetPassword } from '@/api/operatingSystem'
import {
  isvalidatePhone
} from '@/utils/validate'
import { commonProjects } from '@/api/config'
export default {
  data() {
    const validatePhone = (rule, value, callback) => {
      if (!isvalidatePhone(this.operatingSystemAddForm.phone)) {
        callback(new Error('请输入正确的手机号'))
      } else {
        callback()
      }
    }
    return {
      operatingSystemForm: {
        // roleType: '',
        name: '',
        username: ''
      },
      butDis: false,
      roleTypeList: [],
      operatingSystemShow: false,
      operatingSystemTitle: '添加账号',
      operatingSystemAddForm: {
        name: '',
        phone: '',
        roleType: '',
        projectIds: []
      },
      projectIdList: [],
      operatingSystemAddFormRules: {
        name: {
          required: true,
          trigger: 'blur',
          message: '请输入姓名'
        },
        phone: {
          required: true,
          trigger: 'blur',
          validator: validatePhone
        },
        roleType: {
          required: true,
          trigger: 'change',
          message: '请选择角色名称'
        },
        projectIds: {
          required: true,
          trigger: 'change',
          message: '请选择分配项目'
        }
      }

    }
  },
  mounted() {
    this.selectStartGet()
    // this._commonProjects()
  },
  methods: {
    resetPassword(row) {
      this.$confirm('确认重置该账号密码吗', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消'
      }).then(async() => {
        const postData = {
          userId: row.userId
        }
        const data = await userResetPassword(postData)
        if (data.code === 20000) {
          this.successMess('操作成功')
        }
      }).catch(() => { return })
    },
    forbidden(row) {
      let title
      let status
      if (row.status === 1) {
        title = '确定禁用改账号吗'
        status = 0
      }
      if (row.status === 0) {
        title = '确定启用改账号吗'
        status = 1
      }
      this.$confirm(title, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消'
      }).then(async() => {
        const postData = {
          status: status,
          userId: row.userId
        }
        const data = await userEditStatus(postData)
        if (data.code === 20000) {
          this.successMess('操作成功')
        }
      }).catch(() => { return })
    },
    selectStartGet() {
      const dataList = [132] // 132 角色名称
      Object.keys(dataList).forEach(async(item) => {
        const data = await this.$fn._commonEnums(dataList[item])
        if (dataList[item] === 132) {
          this.roleTypeList = data
        }
      })
    },
    async _commonProjects() { // 项目列表
      const data = await commonProjects()
      if (data.code === 20000) {
        this.projectIdList = data.data.array
      }
    },
    async details(row, val) {
      const system = val
      this.$router.push({
        path: '/operatingSystemManage/management/add',
        query: {
          userId: row.userId,
          system: system
        }
      })
      // const postData = {
      //   userId: row.userId
      // }
      // const data = await userInfo(postData)
      // if (data.code === 20000) {
      //   if (val === 'edit') {
      //     this.operatingSystemTitle = '编辑账号'
      //     this.$fn.setVal(this.operatingSystemAddForm, data.data)
      //     this.operatingSystemAddForm.userId = data.data.userId
      //   }
      //   if (val === 'details') {
      //     this.operatingSystemTitle = '账号详情'
      //     this.operatingSystemAddForm = data.data
      //   }
      //   this.operatingSystemShow = true
      // }
    },
    saveSystem() {
      this.$refs.operatingSystemAddForm.validate(async(valid) => {
        if (valid) {
          this.butDis = true
          let data
          let title
          const postData = this.$fn.deepClone(this.operatingSystemAddForm)
          if (this.operatingSystemTitle === '添加账号') {
            data = await userAdd(postData)
            title = '添加成功'
          }
          if (this.operatingSystemTitle === '编辑账号') {
            data = await userEdit(postData)
            title = '编辑成功'
          }
          if (data && data.code === 20000) {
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
      this.operatingSystemShow = false
      if (val === '添加成功') {
        this.search()
      } else {
        this.pageReset()
      }
    },
    addSystem() {
      // this.$fn.resetVal(this.operatingSystemForm)
      // this.operatingSystemTitle = '添加账号'
      // this.operatingSystemShow = true
      this.$router.push({
        path: '/operatingSystemManage/management/add'
      })
    },
    reset(formName) {
      this.$refs[formName].resetFields()
      this.search()
    },
    search() {
      this.$refs.table.pageNum = 1
      this.$refs.table.fetchData()
    },
    pageReset() {
      this.$refs.table.fetchData()
    }
  }
}
</script>
<style lang="scss" scoped>
.line-but {
  min-width: auto;
  padding: 0;
  border: 0;
}
</style>
