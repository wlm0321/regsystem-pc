<template>
  <div class="reportTeam">
    <el-row>
      <el-form ref="reportTeamForm" label-width="100px" :model="reportTeamForm">
        <el-col :span="6">
          <el-form-item label="参建班组名称" prop="teamName">
            <el-input v-model="reportTeamForm.teamName" placeholder="请输入班组名称" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="所属参建单位" prop="labourId">
            <el-select v-model="reportTeamForm.labourId" placeholder="请选择参建单位">
              <el-option v-for="(labI,k) in labourList" :key="k+'labourList'" :label="labI.corpName" :value="labI.labourId" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="上报状态" prop="status">
            <el-select v-model="reportTeamForm.status" placeholder="请选择上报状态">
              <el-option v-for="(appI,k) in appearStatus" :key="k+'workerType'" :label="appI.intro" :value="appI.code" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item class="el-col ">
            <el-button type="primary" size="small" @click="search">查询</el-button>
            <el-button size="small" @click="reset('reportTeamForm')">重置</el-button>
          </el-form-item>
        </el-col>
      </el-form>
    </el-row>
    <table-list ref="table" class="mt20" api="/api/home/user/team/list" :search-param="reportTeamForm" :keep-alive="true">
      <el-table-column :label="'参建班组名称'">
        <template slot-scope="scope">
          {{ scope.row.teamName }}
        </template>
      </el-table-column>
      <el-table-column :label="'班组长'">
        <template slot-scope="scope">
          {{ scope.row.teamLeaderName }}
        </template>
      </el-table-column>
      <el-table-column :label="'手机号'">
        <template slot-scope="scope">
          {{ scope.row.teamLeaderPhone }}
        </template>
      </el-table-column>
      <el-table-column :label="'所属项目'">
        <template slot-scope="scope">
          {{ scope.row.projectName }}
        </template>
      </el-table-column>
      <el-table-column :label="'所属参建单位'">
        <template slot-scope="scope">
          {{ scope.row.labourCropName }}
        </template>
      </el-table-column>
      <el-table-column :label="'实名制上报状态'">
        <template slot-scope="scope">
          {{ scope.row.ReportRecordStatusIntro }}
        </template>
      </el-table-column>
      <el-table-column :label="'操作'" width="140">
        <template slot-scope="scope">
          <el-button type="text" size="small" class="line-but" :disabled=" scope.row.status===104" @click="editReport(scope.row)">编辑</el-button>
          <el-button type="text" size="small" class="line-but" :disabled="scope.row.status===102 || scope.row.status===104" @click="dataAppear (scope.row)">数据上报</el-button>
        </template>
      </el-table-column>
    </table-list>
    <el-dialog v-if="teamReportShow" width="43%" :title="teamReportTitle" :close-on-click-modal="true" :visible.sync="teamReportShow">
      <el-form ref="teamReportAddForm" :model="teamReportAddForm" :rules="teamReportAddFormRules">
        <form-row :label="'班组长:'" :alt="'name'" :need="teamReportTitle !== '培训详情'? true:false">
          <div slot="con">
            <el-select v-model="teamReportAddForm.teamLeaderId" filterable placeholder="请选择班组长">
              <el-option v-for="(staI,k) in staffList" :key="k+'staffList'" :label="staI.name" :value="staI.staffId" />
            </el-select>
          </div>
        </form-row>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button size="small" @click="teamReportShow=false">取消</el-button>
        <el-button type="primary" size="small" :loading="butDis" @click="saveAddTeamReport">保存</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
import { commonStaffs, commonLabours } from '@/api/config'
import { teamDataReport, teamRelationEdit } from '@/api/participatingGroup'
export default {
  data() {
    return {
      reportTeamForm: {
        teamName: '',
        status: '',
        labourId: ''
      },
      teamReportShow: false,
      teamReportTitle: '班组长编辑',
      teamGroupType: [],
      appearStatus: [],
      labourList: [],
      staffList: [],
      butDis: false,
      teamReportAddForm: {
        teamLeaderId: '',
        projectTeamRelationId: ''
      },
      teamReportAddFormRules: {
        teamLeaderId: {
          required: true,
          trigger: 'change',
          message: '请选择班组长'
        }
      }
    }
  },
  mounted() {
    this.selectStartGet()
    this._commonLabours()
  },
  methods: {
    async _commonLabours() { // 参见单位列表
      const data = await commonLabours()
      this.labourList = data.data.array
    },
    async _commonStaffs(row) {
      const postData = {
        projectId: row.projectId
      }
      const data = await commonStaffs(postData)
      if (data.code === 20000) {
        this.staffList = data.data.array
      }
    },
    saveAddTeamReport() {
      this.$refs.teamReportAddForm.validate(async(valid) => {
        if (valid) {
          this.butDis = true
          const postData = {
            projectTeamRelationId: this.teamReportAddForm.projectTeamRelationId,
            teamLeaderId: this.teamReportAddForm.teamLeaderId
          }
          const data = await teamRelationEdit(postData)
          if (data.code === 20000) {
            this.$message.success('编辑成功')
            this.teamReportShow = false
            this.pageReset()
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
    dataAppear(row) {
      this.$confirm('确定要上报吗', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消'
      }).then(async() => {
        const postData = {
          teamId: row.projectTeamRelationId
        }
        const data = await teamDataReport(postData)
        if (data.code === 20000) {
          this.$message.success('上报成功')
          this.pageReset()
        }
      }).catch(() => { return })
    },
    selectStartGet() {
      const dataList = [111] // 111 上传状态
      Object.keys(dataList).forEach(async(item) => {
        const data = await this.$fn._commonEnums(dataList[item])
        if (dataList[item] === 111) {
          this.appearStatus = data
        }
        // if (dataList[item] === 129) {
        //   this.teamGroupType = data
        // }
      })
    },
    editReport(row) {
      this._commonStaffs(row)
      this.teamReportAddForm.teamLeaderId = ''
      this.teamReportAddForm.projectTeamRelationId = row.projectTeamRelationId
      this.teamReportShow = true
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
.<style lang="scss" scoped>
  .reportTeam{
    padding: 10px;
  }

</style>
