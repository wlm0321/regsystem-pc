<template>
  <div class="participatingGroup">
    <el-row class="mt20">
      <el-form ref="participatingGroupForm" label-width="100px" :model="participatingGroupForm">
        <el-col :span="6">
          <el-form-item label="参建班组" prop="username">
            <el-input v-model="participatingGroupForm.username" placeholder="请输入参建班组" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="所属参建单位" prop="platform">
            <el-select v-model="participatingGroupForm.labourIds" placeholder="请选择参建单位">
              <el-option v-for="(labI,k) in labourList" :key="k+'labourList'" :label="labI.corpName" :value="labI.labourId" />
            </el-select>
          </el-form-item>
        </el-col>

        <el-form-item class="el-col el-col-8">
          <el-button type="primary" size="small" @click="search">查询</el-button>
          <el-button size="small" @click="reset('participatingGroupForm')">重置</el-button>
        </el-form-item>
      </el-form>
    </el-row>
    <el-row class="text-r">
      <el-button type="primary" size="small" @click="addAarticipating">
        添加
      </el-button>
      <el-button type="primary" size="small" @click="dataAppear">
        数据上报
      </el-button>
    </el-row>
    <table-list ref="table" class="mt20" api="/api/home/user/team/list" :search-param="participatingGroupForm" :keep-alive="true">
      <el-table-column type="selection" width="55" :selectable="checkboxSelect" />
      <el-table-column :label="'班组名称'">
        <template slot-scope="scope">
          {{ scope.row.name }}
        </template>
      </el-table-column>
      <el-table-column :label="'班组长'">
        <template slot-scope="scope">
          {{ scope.row.address }}
        </template>
      </el-table-column>
      <el-table-column :label="'手机号'">
        <template slot-scope="scope">
          {{ scope.row.builderLicenseCode }}
        </template>
      </el-table-column>
      <el-table-column :label="'所属参建单位'">
        <template slot-scope="scope">
          {{ scope.row.status }}
        </template>
      </el-table-column>
      <el-table-column :label="'操作'" width="100">
        <template slot-scope="scope">
          <el-button type="text" size="small" class="line-but" :disabled="scope.row.dataStatus===102" @click="edit(scope.row)">编辑</el-button>
          <el-button type="text" class="line-but" size="small" :disabled="scope.row.dataStatus===102" @click="pigeonhole(scope.row)">归档</el-button>
        </template>
      </el-table-column>
    </table-list>
    <el-dialog width="40%" :title="projectGrounpTitle" :close-on-click-modal="true" :visible.sync="projectGrounpAddFormShow">
      <el-form ref="projectGrounpAddForm" :model="projectGrounpAddForm" :rules="projectGrounpAddFormRules">
        <form-row :label="'所属参建单位:'" :alt="'labourId'" :need="projectGrounpTitle !== '班组详情'? true:false">
          <div slot="con">
            <el-select v-if="projectGrounpTitle !== '项目详情'" v-model="participatingGroupForm.labourId" placeholder="请选择参建单位">
              <el-option v-for="(labTI,k) in labourList" :key="k+'labourListTwo'" :label="labTI.corpName" :value="labTI.labourId" />
            </el-select>
          </div>
        </form-row>
        <form-row :label="'班组名称:'" :alt="'name'" :need="projectGrounpTitle !== '班组详情'? true:false">
          <div slot="con">
            <el-input v-if="projectGrounpTitle !== '项目详情'" v-model="participatingGroupForm.name" placeholder="请输入班组名称" />
            <span v-else>{{ participatingGroupForm.name | isExist }}</span>
          </div>
        </form-row>
        <form-row :label="'班组长名称:'" :alt="'username'" :need="projectGrounpTitle !== '班组详情'? true:false">
          <div slot="con">
            <el-input v-if="projectGrounpTitle !== '项目详情'" v-model="participatingGroupForm.username" placeholder="请输入班组长名称" />
            <span v-else>{{ participatingGroupForm.username | isExist }}</span>
          </div>
        </form-row>
      </el-form>
      <span v-if="projectGrounpTitle !== '项目详情'" slot="footer" class="dialog-footer">
        <el-button size="small" @click="projectGrounpAddFormShow=false">取消</el-button>
        <el-button type="primary" size="small" :loading="butDis" @click="saveAddProjectGroup">保存</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
import { commonLabours } from '@/api/config'
export default {
  data() {
    return {
      participatingGroupForm: {
        username: '',
        labourId: ''
      },
      labourList: [], // 参建单位下拉
      projectGrounpAddForm: {
        labourId: '',
        name: '',
        username: ''
      },
      projectGrounpAddFormRules: {
        labourId: {
          required: true,
          trigger: 'change',
          message: '请选择参建单位'
        },
        name: {
          required: true,
          trigger: 'blur',
          message: '请输入班组名称'
        },
        username: {
          required: true,
          trigger: 'blur',
          message: '请输入班组长名称'
        }
      },
      butDis: false,
      projectGrounpTitle: '添加参建班组',
      projectGrounpAddFormShow: false

    }
  },
  mounted() {
    this._commonLabours()
  },
  methods: {
    checkboxSelect(row, rowIndex) {
      if (row.dataStatus === 102) {
        return false // 不禁用
      } else {
        return true // 禁用
      }
    },
    saveAddProjectGroup() {

    },
    dataAppear() {

    },
    addAarticipating() {
      this.projectGrounpTitle = '添加参建单位'
      this.projectGrounpAddFormShow = true
      this.$nextTick(() => {
        this.$refs.projectGrounpAddForm.resetFields()
      })
    },
    edit(row) {

    },
    pigeonhole(row) {

    },
    async _commonLabours() { // 参见单位列表
      const data = await commonLabours()
      this.labourList = data.data.array
    },
    search() {
      this.$refs.table.pageNum = 1
      this.$refs.table.fetchData()
    },
    pageReset() {
      this.$refs.table.fetchData()
    },
    reset(formName) {
      this.$refs[formName].resetFields()
      this.search()
    }
  }
}
</script>
<style lang="scss" scoped>
.participatingGroup {
  .line-but {
    min-width: auto;
    padding: 0;
    border: 0;
  }
}
</style>
