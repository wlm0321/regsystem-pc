<template>
  <div class="report">
    <el-row>
      <el-form ref="reportForm" label-width="100px" :model="reportForm">
        <el-col :span="6">
          <el-form-item label="参建单位名称" prop="labourCropName">
            <el-input v-model="reportForm.labourCropName" placeholder="请输入参建单位名称" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="上报状态" prop="status">
            <el-select v-model="reportForm.status" placeholder="请选择上报状态">
              <el-option v-for="(appI,k) in appearStatus" :key="k+'workerType'" :label="appI.intro" :value="appI.code" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-form-item class="el-col el-col-8">
          <el-button type="primary" size="small" @click="search">查询</el-button>
          <el-button size="small" @click="reset('reportForm')">重置</el-button>
        </el-form-item>
      </el-form>
    </el-row>
    <table-list ref="table" class="mt20" api="/api/home/user/labour/list" :search-param="reportForm" :keep-alive="true">
      <el-table-column :label="'参建单位名称'">
        <template slot-scope="scope">
          {{ scope.row.labourCropName }}
        </template>
      </el-table-column>
      <el-table-column :label="'所属项目'">
        <template slot-scope="scope">
          {{ scope.row.projectName }}
        </template>
      </el-table-column>
      <el-table-column :label="'实名制上报状态'">
        <template slot-scope="scope">
          {{ scope.row.ReportRecordStatusIntro }}
        </template>
      </el-table-column>
      <el-table-column :label="'操作'" width="100">
        <template slot-scope="scope">
          <el-button type="text" size="small" :disabled="scope.row.status===102 || scope.row.status===104" class="opr-btn" @click="dataAppear (scope.row)">数据上报</el-button>
        </template>
      </el-table-column>
    </table-list>
  </div>
</template>
<script>
import { labourReport } from '@/api/participating'
export default {
  data() {
    return {
      reportForm: {
        labourCropName: '',
        status: ''
      },
      appearStatus: []
    }
  },
  mounted() {
    this.selectStartGet()
  },
  methods: {
    dataAppear(row) {
      this.$confirm('确定要上报吗', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消'
      }).then(async() => {
        const postData = {
          labourId: row.projectLabourRelationId
        }
        const data = await labourReport(postData)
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
