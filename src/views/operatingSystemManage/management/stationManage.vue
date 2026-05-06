<template>
  <div class="stationManage padd15">
    <el-row>
      <el-form ref="stationManageForm" label-width="100px" :model="stationManageForm">
        <el-col :span="6">
          <el-form-item label="岗位名称" prop="name">
            <el-input v-model="stationManageForm.name" class="w200" placeholder="请输入岗位名称" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-button type="primary" size="small" class=" but-search but" @click="search">
            <svg-icon icon-class="sousuo" class="mr5 " font-size="16px" />查询
          </el-button>
          <el-button size="small" class=" but-reset but" @click="reset('stationManageForm')">
            <svg-icon icon-class="reset" class="mr5" font-size="16px" />重置
          </el-button>
        </el-col>
      </el-form>
    </el-row>
    <!-- <el-row>
      <div class="dis-flex-bet">
        <div class="text-l" />
        <div class="text-r">
          <el-button type="primary" size="small" class=" but-search but" @click="search">
            <svg-icon icon-class="sousuo" class="mr5 " font-size="16px" />查询
          </el-button>
          <el-button size="small" class=" but-reset but" @click="reset('stationManageForm')">
            <svg-icon icon-class="reset" class="mr5" font-size="16px" />重置
          </el-button>
        </div>
      </div>
    </el-row> -->
    <table-list ref="table" class="mt20" api="/api/home/userJobRecord/list" :search-param="stationManageForm" :keep-alive="true">
      <el-table-column :label="'岗位名称'">
        <template slot-scope="scope">
          {{ scope.row.name }}
        </template>
      </el-table-column>
      <el-table-column :label="'角色'">
        <template slot-scope="scope">
          <span v-for="(item,index) in scope.row.roleTypeList" :key="index+'roleTypeList'">{{ item.intro }}{{ (scope.row.roleTypeList.length>1 && index+1!==scope.row.roleTypeList.length)?',':'' }}</span>

        </template>
      </el-table-column>
      <el-table-column :label="'操作'" width="200">
        <template slot-scope="scope">
          <div class="just_warp">
            <span class="opr-btn btn-edit" :class="{poiNone:scope.row.status==0?true:false}" @click="edit(scope.row,'edit')">编辑</span>
          </div>

        </template>
      </el-table-column>
    </table-list>
    <el-dialog v-if="stationManageShow" width="40%" :title="stationManageTitle" :close-on-click-modal="true" :visible.sync="stationManageShow">
      <el-form ref="stationManageAddForm" :rules="stationManageAddFormRules" :model="stationManageAddForm">
        <form-row :label="'角色:'" :alt="'roleType'" :need=" true">
          <div slot="con">
            <el-select v-model="stationManageAddForm.roleType" multiple placeholder="请选择角色名称">
              <el-option v-for="(rolI,k) in roleTypeList" :key="k+'roleType'" :label="rolI.intro" :value="rolI.code" />
            </el-select>
          </div>
        </form-row>
      </el-form>
      <div slot="footer" class="cancel">
        <el-button class="cancel" @click="stationManageShow = false">取消</el-button>
        <el-button type="primary" :loading="butDis" @click="saveRole">保存</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { userJobRecordEdit } from '@/api/stationManage'
export default {
  data() {
    return {
      stationManageForm: {
        name: ''
      },
      stationManageAddForm: { // 编辑表单
        roleType: []
      },
      stationManageAddFormRules: {
        roleType: {
          required: true,
          trigger: 'change',
          message: '请选择角色'
        }
      },
      butDis: false,
      roleTypeList: [],
      editRow: {}, // 编辑那条数据
      stationManageShow: false,
      stationManageTitle: '编辑角色'
    }
  },
  mounted() {
    this.selectStartGet()
  },
  methods: {
    async saveRole() {
      this.$refs.stationManageAddForm.validate(async(valid) => {
        if (valid) {
          this.butDis = false
          const postData = {
            userJobRecordId: this.editRow.userJobRecordId,
            roleType: this.stationManageAddForm.roleType
          }
          const data = await userJobRecordEdit(postData)
          if (data.code === 20000) {
            this.$message.success('编辑成功')
            this.butDis = false
            this.stationManageShow = false
            this.pageReset()
          }
        } else {
          this.butDis = false
          this.$fn.messageHint()
          return
        }
      })
    },
    edit(row) {
      this.editRow = row
      this.stationManageAddForm.roleType = row.roleType
      this.stationManageShow = true
    },
    reset(formName) {
      this.$refs[formName].resetFields()
      this.search()
    },
    pageReset() {
      this.$refs.table.fetchData()
    },
    search() {
      this.$refs.table.pageNum = 1
      this.$refs.table.fetchData()
    },
    selectStartGet() {
      const dataList = [132] // 132 角色名称
      Object.keys(dataList).forEach(async(item) => {
        const data = await this.$fn._commonEnums(dataList[item])
        if (dataList[item] === 132) {
          this.roleTypeList = data
        }
      })
    }
  }
}
</script>
