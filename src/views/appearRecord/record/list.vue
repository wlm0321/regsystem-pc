<template>
  <div class="appearRecord padd15">
    <el-row>
      <el-form ref="appearRecordForm" :inline="true" :model="appearRecordForm">
        <el-form-item label="上报记录类别" prop="category">
          <el-select v-model="appearRecordForm.category" class="w200" placeholder="请选择上报记录类别">
            <el-option v-for="(recI,k) in recordCategory" :key="k+'recordCategory'" :label="recI.intro" :value="recI.code" />
          </el-select>
        </el-form-item>
        <el-form-item label="上报平台" prop="platform">
          <el-select v-model="appearRecordForm.platform" class="w200" placeholder="请选择上报平台">
            <el-option v-for="(plaI,k) in platformList" :key="k+'platformList'" :label="plaI.intro" :value="plaI.code" />
          </el-select>
        </el-form-item>
        <el-form-item label="数据同步类型" prop="syncType">
          <el-select v-model="appearRecordForm.syncType" class="w200" placeholder="请选择数据同步类型">
            <el-option v-for="(synI,k) in syncTypeList" :key="k+'syncTypeList'" :label="synI.intro" :value="synI.code" />
          </el-select>
        </el-form-item>
        <el-form-item label="上报项目" prop="projectId">
          <el-select v-model="appearRecordForm.projectId" class="w200" placeholder="请选择上报项目">
            <el-option v-for="(proI,k) in projectIdList" :key="k+'projectIdList'" :label="proI.name" :value="proI.projectId" />
          </el-select>
        </el-form-item>
        <el-form-item label="上报状态" prop="status">
          <el-select v-model="appearRecordForm.status" placeholder="请选择上报状态" class="w200">
            <el-option v-for="(appI,k) in appearStatus" :key="k+'appearStatus'" :label="appI.intro" :value="appI.code" />
          </el-select>
        </el-form-item>
        <el-button type="primary" size="small" class=" but-search but" @click="search">
          <svg-icon icon-class="sousuo" class="mr5 " font-size="16px" />查询
        </el-button>
        <el-button size="small" class=" but-reset but" @click="reset('appearRecordForm')">
          <svg-icon icon-class="reset" class="mr5" font-size="16px" />重置
        </el-button>
      </el-form>
    </el-row>
    <!-- <el-row>
      <div class="dis-flex-bet">
        <div class="text-l" />
        <div class="text-r" />
      </div>
    </el-row> -->
    <table-list ref="table" class="mt20" api="/api/home/user/reportRecord/list" :search-param="appearRecordForm" :keep-alive="true">
      <el-table-column :label="'上报项目'">
        <template slot-scope="scope">
          {{ scope.row.projectName }}
        </template>
      </el-table-column>
      <el-table-column :label="'上报记录类别'">
        <template slot-scope="scope">
          {{ scope.row.ReportRecordCategoryIntro }}
        </template>
      </el-table-column>
      <el-table-column :label="'上报时间'">
        <template slot-scope="scope">
          {{ scope.row.createTime | parseTime('{y}-{m}-{d}') }}
        </template>
      </el-table-column>
      <el-table-column :label="'上报平台'">
        <template slot-scope="scope">
          {{ scope.row.RealNamePlatformIntro }}
        </template>
      </el-table-column>
      <el-table-column :label="'数据同步类型'">
        <template slot-scope="scope">
          {{ scope.row.ReportRecordSyncTypeIntro }}
        </template>
      </el-table-column>
      <el-table-column :label="'上报状态'">
        <template slot-scope="scope">
          {{ scope.row.ReportRecordStatusIntro }}
        </template>
      </el-table-column>
      <el-table-column :label="'备注'">
        <template slot-scope="scope">
          {{ scope.row.remark }}
        </template>
      </el-table-column>
      <el-table-column :label="'操作'">
        <template slot-scope="scope">
          <div class="just_warp">
            <span class="opr-btn btn-edit" @click="details(scope.row)">详情</span>
            <span :class="{poiNone:scope.row.status!==103?true:false}" type="text" class="opr-btn btn-edit" size="small" @click="anewAppear(scope.row)">重新上报</span>
          </div>
        </template>
      </el-table-column>
    </table-list>
    <el-dialog width="40%" :title="appearRecordTitle" :close-on-click-modal="true" :visible.sync="appearRecordShow">
      <el-form ref="appearRecordAddForm" :model="appearRecordAddForm">
        <form-row :label="'上报项目:'" :alt="'ReportRecordCategoryIntro'">
          <div slot="con">
            <span>{{ appearRecordAddForm.projectName | isExist }}</span>
          </div>
        </form-row>
        <form-row :label="'上报记录类别:'" :alt="'ReportRecordCategoryIntro'">
          <div slot="con">
            <span>{{ appearRecordAddForm.ReportRecordCategoryIntro | isExist }}</span>
          </div>
        </form-row>
        <form-row :label="'上报时间:'" :alt="'createTime'">
          <div slot="con">
            <span>{{ appearRecordAddForm.createTime |parseTime('{y}-{m}-{d}') }}</span>
          </div>
        </form-row>
        <form-row :label="'上报平台:'" :alt="'createTime'">
          <div slot="con">
            <span>{{ appearRecordAddForm.RealNamePlatformIntro | isExist }}</span>
          </div>
        </form-row>
        <form-row :label="'上报状态:'" :alt="'createTime'">
          <div slot="con">
            <span>{{ appearRecordAddForm.ReportRecordStatusIntro | isExist }}</span>
          </div>
        </form-row>
        <form-row :label="'数据同步类型:'" :alt="'createTime'">
          <div slot="con">
            <span>{{ appearRecordAddForm.ReportRecordSyncTypeIntro | isExist }}</span>
          </div>
        </form-row>
        <form-row :label="'失败原因:'" :alt="'createTime'">
          <div slot="con">
            <span>{{ appearRecordAddForm.message | isExist }}</span>
          </div>
        </form-row>
        <form-row :label="'备注:'" :alt="'createTime'">
          <div slot="con">
            <span>{{ appearRecordAddForm.remark | isExist }}</span>
          </div>
        </form-row>
      </el-form>
    </el-dialog>
  </div>
</template>
<script>
import { commonProjects } from '@/api/config'
import { reportRecordInfo, reportRecordAgainReport } from '@/api/appearRecord'
export default {
  data() {
    return {
      appearRecordForm: {
        category: '',
        platform: '',
        syncType: '',
        projectId: '',
        status: ''
      },
      appearRecordAddForm: {},
      appearRecordTitle: '上报记录详情',
      appearRecordShow: false,
      recordCategory: [], // 上报记录下拉
      platformList: [],
      syncTypeList: [],
      appearStatus: [],
      projectIdList: [],
      butDis: false
    }
  },
  mounted() {
    this.selectStartGet()
    this._commonProjects()
  },
  methods: {
    async _commonProjects() { // 项目列表
      const data = await commonProjects()
      if (data.code === 20000) {
        this.projectIdList = data.data.array
      }
    },
    anewAppear(row) {
      this.$confirm('确定要重新上报吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消'
      }).then(async() => {
        const postData = {
          reportRecordId: row.reportRecordId
        }
        const data = await reportRecordAgainReport(postData)
        if (data.code === 20000) {
          this.$message.success('上报成功')
          this.search()
        }
      }).catch(() => { return })
    },
    async details(row) {
      const postData = {
        reportRecordId: row.reportRecordId
      }
      const data = await reportRecordInfo(postData)
      if (data.code === 20000) {
        this.appearRecordShow = true
        this.appearRecordAddForm = data.data
      }
    },
    selectStartGet() {
      const dataList = [110, 109, 119, 111] // 110 上报记录 109上报平台 119数据同步类型
      Object.keys(dataList).forEach(async(item) => {
        const data = await this.$fn._commonEnums(dataList[item])
        if (dataList[item] === 110) {
          this.recordCategory = data
        }
        if (dataList[item] === 109) {
          this.platformList = data
        }
        if (dataList[item] === 119) {
          this.syncTypeList = data
        }
        if (dataList[item] === 111) {
          this.appearStatus = data
        }
      })
    },
    search() {
      this.$refs.table.pageNum = 1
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
.appearRecord {
}
</style>
