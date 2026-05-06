<template>
  <div class="AttendanceStatistics">
    <el-row class="mt20">
      <el-form ref="statisticsForm" label-width="100px" :model="statisticsForm" :class="{'transitFont':transitPlatform}">
        <!-- <el-col :span="6">
          <el-form-item label="项目名称" prop="projectId">
            <el-select v-model="statisticsForm.projectId" placeholder="请选择所属项目">
              <el-option v-for="(proI,k) in projectIdList" :key="k+'projectIdList'" :label="proI.name" :value="proI.projectId" />
            </el-select>
          </el-form-item>
        </el-col> -->
        <el-col :span="6">
          <!-- <el-form-item label="考勤时间" prop="time">
            <el-date-picker v-model="statisticsForm.time" type="date" placeholder="请选择考勤时间" value-format="timestamp" />
          </el-form-item> -->
          <el-form-item label="考勤时间" prop="time">
            <el-date-picker
              v-model="statisticsForm.time"
              type="date"
              :clearable="false"
              placeholder="请选择考勤时间"
              value-format="timestamp"
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label-width="40px">
            <el-button type="primary" size="small" @click="search">查询</el-button>
            <el-button size="small" @click="reset('statisticsForm')">重置</el-button>
          </el-form-item>
        </el-col>
      </el-form>
    </el-row>
    <el-row class="text-r">
      <el-button type="primary" size="small" :loading="exportLoading" @click="resultExport">结果导出</el-button>
    </el-row>
    <table-list ref="table" class="mt20" api="/api/home/user/attendance/record/project/report/list" :project-id="true" :search-param="statisticsForm" :keep-alive="true">
      <el-table-column :label="'序号'">
        <template slot-scope="scope">
          {{ scope.row.sequence }}
        </template>
      </el-table-column>
      <!-- <el-table-column :label="'项目名称'" width="200">
        <template slot-scope="scope">
          {{ scope.row.projectName }}
        </template>
      </el-table-column> -->
      <el-table-column :label="'施工许可证编号'">
        <template slot-scope="scope">
          {{ scope.row.builderLicenseCode }}
        </template>
      </el-table-column>
      <el-table-column :label="'在场人数'">
        <template slot-scope="scope">
          {{ scope.row.total }}
        </template>
      </el-table-column>
      <el-table-column :label="'应考勤人数'">
        <template slot-scope="scope">
          {{ scope.row.amount }}
        </template>
      </el-table-column>
      <el-table-column :label="'实际考勤人数'">
        <template slot-scope="scope">
          {{ scope.row.actual }}
        </template>
      </el-table-column>
      <el-table-column :label="'当日考勤率'">
        <template slot-scope="scope">
          {{ $fn.calculateNum(scope.row.currentDayRate/100) }}%
        </template>
      </el-table-column>
      <el-table-column :label="'上周考勤率'">
        <template slot-scope="scope">
          {{ $fn.calculateNum(scope.row.lastWeekRate/100) }}%
        </template>
      </el-table-column>
      <el-table-column :label="'上月考勤率'">
        <template slot-scope="scope">
          {{ $fn.calculateNum(scope.row.lastWeekRate/100) }}%
        </template>
      </el-table-column>
      <el-table-column :label="'开工日期'">
        <template slot-scope="scope">
          {{ scope.row.startTime | parseTime('{y}-{m}-{d}') }}
        </template>
      </el-table-column>
      <el-table-column :label="'竣工日期'">
        <template slot-scope="scope">
          {{ scope.row.endTime | parseTime('{y}-{m}-{d}') }}
        </template>
      </el-table-column>
    </table-list>
  </div>
</template>
<script>
import { commonProjects, reportExporting } from '@/api/config'

export default {
  data() {
    return {
      statisticsForm: {
        projectId: '',
        // fromTime: '',
        // toTime: ''
        time: new Date().getTime()
      },
      exportLoading: false,
      projectIdList: []
    }
  },
  mounted() {
    this._commonProjects()
  },
  methods: {
    // timeChoose(data) {
    //   this.statisticsForm.fromTime = data[0]
    //   this.statisticsForm.toTime = data[1]
    //   // this.recordForm.toTime = this.fromTimedefault - time.toTime
    // },
    resultExport() {
      this.exportLoading = true
      const _this = this
      this.exportNotify = this.$notify({
        title: '提示',
        type: 'warning',
        dangerouslyUseHTMLString: true,
        duration: 0,
        message:
          '<div class="mb20">项目考勤数据正在处理中，请稍后...<i class="el-icon-loading"></i></span></span></div></span></span><button id="exportBtn" type="button" class="el-button el-button--primary"><span>取消导出</span></button>',
        onClose() {
          _this.exportLoading = false
          clearInterval(_this.exportTimer)
        }
      })
      this.exportTimer = setInterval(async() => {
        const data = await reportExporting(this.statisticsForm)
        if (data.code === 901060) {
          this.exportLoading = false
          this.exportNotify.close()
          this.$message.error('项目考勤数据导出失败，请稍后重试或联系系统管理员')
        } else {
          if (data.data.value) {
            window.location.href = data.data.value
            this.exportLoading = false
            this.exportNotify.close()
            clearInterval(this.exportTimer)
          }
        }
      }, 1000)
      this.$nextTick(() => {
        document.getElementById('exportBtn').addEventListener('click', () => {
          this.exportLoading = false
          clearInterval(this.exportTimer)
          this.exportNotify.close()
        })
      })
    },
    async _commonProjects() { // 项目列表
      const data = await commonProjects()
      if (data.code === 20000) {
        this.projectIdList = data.data.array
      }
    },
    search() {
      this.$refs.table.pageNum = 1
      this.$refs.table.fetchData()
    },
    reset(formName) {
      this.$refs[formName].resetFields()
      this.search()
    },
    pageReset() {
      this.$refs.table.fetchData()
    }
  }
}
</script>
<style lang="scss" scoped>
  .AttendanceStatistics{
  }
</style>
