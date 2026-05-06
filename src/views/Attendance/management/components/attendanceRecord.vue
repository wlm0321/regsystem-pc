<template>
  <div class="attendanceRecord">
    <el-row>
      <el-form ref="recordForm" :inline="true" :model="recordForm" :class="{'transitFont':transitPlatform}">
        <el-form-item label="姓名" prop="staffName">
          <el-input v-model="recordForm.staffName" class="w170" placeholder="请输入姓名" />
        </el-form-item>
        <el-form-item label="打卡方式" prop="recordType">
          <el-select v-model="recordForm.recordType" class="w170" placeholder="请选择打卡方式">
            <el-option v-for="(proI,k) in punchCard" :key="k+'projectIdList'" :label="proI.intro" :value="proI.code" />
          </el-select>
        </el-form-item>
        <el-form-item label="考勤日期" prop="time">
          <el-date-picker v-model="recordForm.time" class="w200" type="date" :clearable="false" placeholder="请选择考勤时间" value-format="timestamp" />
        </el-form-item>
        <el-form-item label="考勤设备编号" prop="code">
          <el-input v-model="recordForm.code" class="w170" placeholder="请输入设备编号" />
        </el-form-item>
        <el-form-item label="班组" prop="teamId">
          <el-cascader v-model="teamId" placeholder="请选择班组" :options="tempAddGrounp" :props="tempAddProps" @change="chooseWorkerType('labourId')" />
        </el-form-item>
        <el-form-item label="工人类型" prop="workRole">
          <el-select v-model="recordForm.workRole" placeholder="请选择工人类型">
            <el-option v-for="(worI,j) in workRole" :key="j+'workRole'" :label="worI.intro" :value="worI.code" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" size="small" class=" but-search but" @click="search('recordForm')">
            <svg-icon icon-class="sousuo" class="mr5 " font-size="16px" />查询
          </el-button>
          <el-button size="small" class=" but-reset but" @click="reset('recordForm')">
            <svg-icon icon-class="reset" class="mr5" font-size="16px" />重置
          </el-button>
        </el-form-item>
      </el-form>
    </el-row>
    <el-row>
      <div class="dis-flex-bet">
        <div class="text-l">
          <el-button type="primary" size="small" class=" but-search but" @click="exportDayAttendance('day')">
            <svg-icon icon-class="daoru" class="mr5 " font-size="16px" />导出日考勤
          </el-button>
          <el-button type="primary" size="small" class=" but-search but" @click="exportDayAttendance('detail')">
            <svg-icon icon-class="daoru" class="mr5" font-size="16px" />导出考勤明细
          </el-button>
          <el-button type="primary" size="small" class=" but-search but" @click="recordAttendance">
            <svg-icon icon-class="daoru1" class="mr5" font-size="16px" />导入考勤数据
          </el-button>
          <el-button v-if="platformConfigInfo.attendanceImportSupport" type="primary" size="small" class=" but-search but" @click="constructionImport">
            <svg-icon icon-class="daoru1" class="mr5" font-size="16px" />按建委考勤导入
          </el-button>
          <el-button v-if="platformConfigInfo.attendanceImportSupport" type="primary" size="small" class=" but-search but" @click="recordLook">
            <svg-icon icon-class="chakan" class="mr5" font-size="16px" />
            导入考勤查看
          </el-button>
        </div>
      </div>
    </el-row>
    <table-list ref="recordFormTable" class="mt10" :page-size="20" api="/api/home/user/attendance/record/realTime/list" :project-id="true" :search-param="recordForm" :keep-alive="true">
      <el-table-column :label="'姓名'">
        <template slot-scope="scope">
          {{ scope.row.staffName }}
        </template>
      </el-table-column>
      <el-table-column :label="'手机号'" width="120">
        <template slot-scope="scope">
          {{ scope.row.staffPhone || '' }}
        </template>
      </el-table-column>
      <el-table-column :label="'日期'">
        <template slot-scope="scope">
          {{ scope.row.time | parseTime('{y}-{m}-{d}') }}
        </template>
      </el-table-column>
      <el-table-column :label="'考勤时间'">
        <template slot-scope="scope">
          {{ scope.row.startTime | parseTime("{h}:{i}") }}
        </template>
      </el-table-column>
      <el-table-column :label="'考勤类型'" width="80">
        <template slot-scope="scope">
          {{ scope.row.AttendanceRecordDirectionIntro }}
        </template>
      </el-table-column>
      <el-table-column :label="'考勤方式'" width="100">
        <template slot-scope="scope">
          {{ scope.row.AttendanceRecordTypeIntro }}
        </template>
      </el-table-column>
      <el-table-column :label="'抓拍照片'">
        <template slot-scope="scope">
          <span v-if="scope.row.data">
            <el-image :src="scope.row.data" class="person-pic my-cursor" :preview-src-list="srcList" @click="showPic(scope.row.data)" />
          </span>
          <span v-else>暂未上传</span>
        </template>
      </el-table-column>
      <el-table-column :label="'考勤设备'">
        <template slot-scope="scope">
          {{ scope.row.name }}
        </template>
      </el-table-column>
      <el-table-column :label="'设备编号'">
        <template slot-scope="scope">
          {{ scope.row.code }}
        </template>
      </el-table-column>
    </table-list>
    <el-dialog-sip v-if="recordDiaShow" :dialog-show="recordDiaShow" :dialog-title="recordDiaTitle" :dialog-width="'35%'" :dialog-class="'recordDiaShow'" @dialogShowChange="dialogShowChange">
      <div slot="main">
        <el-form ref="recordFileForm" label-width="0px" :model="recordFileForm" style="padding: 0 30px">
          <div class="detail_record">
            <p class="record_title">方式一、 按明细导入</p>
            <span class="record_hint">*按一次进或出为一条记录</span>
            <el-form-item class="record_item">
              <el-input v-model="recordFileForm.templateFiles" clearable />
              <upload-file-mul :all="true" :text="'浏览上传'" :accept="'*'" class="" :bind-list.sync="templateFiles" :limit="1" :size="10000000" />
              <el-button size="small" class="tem_btn" @click="templateDown('template')">模板下载</el-button>
            </el-form-item>
          </div>
          <div class="day_record">
            <p class="record_title">方式二、 按天导入</p>
            <span class="record_hint">*按一天最早进场及最晚出场时间记录</span>
            <el-form-item class="record_item">
              <el-input v-model="recordFileForm.dayFiles" clearable />
              <upload-file-mul :all="true" :text="'浏览上传'" :accept="'*'" class="" :bind-list.sync="dayFiles" :limit="1" :size="10000000" />
              <el-button size="small" class="tem_btn" @click="templateDown('day')">模板下载</el-button>
            </el-form-item>
          </div>
        </el-form>
      </div>
      <div slot="footer" class="record_footer flex endBox">
        <div class="flex-column flex ">
          <span class="footer_hint">提示：只能选择一种方式进行上传</span>
          <span class="footer_hint">导入时请根据项目部情况来选择方式</span>
        </div>
        <!--  -->
        <el-popover v-if="recordFileForm.templateFiles && recordFileForm.dayFiles" v-model="visible" width="240" placement="top" trigger="click">
          <div class="radioBtn footer_cancel flex-column">
            <div class="radioGroup">
              <p class="radioGroup_title">请选择其中一种方式上传</p>
              <el-radio v-model="radio" label="0">方式一、 按明细导入</el-radio>
              <el-radio v-model="radio" label="1">方式二、 按天导入</el-radio>
            </div>
            <div class="btnBox footer_cancel mt20">
              <el-button slot="reference" size="small" type="primary" @click="submitRecord">确认</el-button>
              <el-button size="small" @click="visible=false">取消</el-button>
            </div>
          </div>
          <el-button slot="reference" class="mr10" size="small" type="primary" @click="submitRecord('two')">提交</el-button>
        </el-popover>
        <el-button v-else size="small" type="primary" @click="submitRecord('only')">提交</el-button>
        <el-button size="small" @click="recordDiaShow=false">取消</el-button>
      </div>
    </el-dialog-sip>
    <el-dialog-sip :dialog-show="recordDiaChangeShow" :dialog-title="recordDiaChange" :dialog-width="'20%'" @dialogShowChange="dialogShowChangeResult">
      <div slot="main">
        <p class="footer_cancel">{{ recordMessage }}</p>
      </div>
    </el-dialog-sip>
    <el-dialog-sip :dialog-show="exportDiaShow" :dialog-title="exportDiaTitle" :dialog-width="'20%'" :modal-close="false" @dialogShowChange="dialogShowChangeResult">
      <div slot="main">
        <div class="footer_cancel flex-column mb20">
          <p>您所需数据需要较长时间才能完成导出</p>
          <div class="footer_cancel">
            <svg-icon icon-class="reset" class="mr5" :class="{'rotate360':showAnimate}" font-size="30px" />
          </div>
        </div>
      </div>
    </el-dialog-sip>
    <el-dialog-sip v-if="platformTemplateShow" :dialog-show="platformTemplateShow" :dialog-title="platformTemplateDiaTitle" :dialog-width="'20%'" :modal-close="false" :dialog-class="'templateDiaShow'" @dialogShowChange="dialogShowChangeResult">
      <div slot="main">
        <el-form ref="platformForm" :model="platformForm" label-width="0px" style="padding: 0 30px" class="template_export">
          <el-form-item class="record_item" label="选择上报的建委" label-width="100px">
            <el-select v-model="platformForm.platform" clearable :placeholder="platformConfigInfo.RealNamePlatformIntro">
              <el-option value="platform" :label="platformConfigInfo.RealNamePlatformIntro" />
            </el-select>
          </el-form-item>
          <el-form-item class="record_item">
            <el-input v-model="platformForm.importUrl" clearable />
            <upload-file-mul :file-name="true" :all="true" :text="'上传考勤'" :accept="'*'" class="" :bind-list.sync="importUrl" :limit="1" :size="10000000" />
            <el-button size="small" class="tem_btn" @click="templateExport()">模板导出</el-button>
          </el-form-item>
        </el-form>
      </div>
      <div slot="footer" class="record_footer flex endBox">
        <el-button size="small" type="primary" @click="submitTemplate()">提交</el-button>
        <el-button size="small" @click="platformTemplateShow=false">取消</el-button>
      </div>
    </el-dialog-sip>
    <!-- 导出记录查看 -->
    <el-dialog-sip v-if="exportRecordShow" :dialog-show="exportRecordShow" :dialog-title="exportRecordDiaTitle" :dialog-width="'40%'" :modal-close="false" :dialog-class="'templateDiaShow'" @dialogShowChange="dialogShowChangeResult">
      <div slot="main" style="padding: 0 30px">
        <el-form ref="exportRecordForm" :inline="true" :model="exportRecordForm" :class="{'transitFont':transitPlatform}">
          <el-form-item label="传输状态" prop="status">
            <el-select v-model="exportRecordForm.status" placeholder="全部">
              <el-option v-for="(staI,staId) in statusList" :key="staId+'statusList'" :label="staI.label" :value="staI.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="文件名称" prop="name">
            <el-input v-model="exportRecordForm.name" class="w170" placeholder="请输入文件名称" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" size="small" class=" but-search but" @click="search('exportRecordForm')">
              <svg-icon icon-class="sousuo" class="mr5 " font-size="16px" />查询
            </el-button>
            <el-button size="small" class=" but-reset but" @click="reset('exportRecordForm')">
              <svg-icon icon-class="reset" class="mr5" font-size="16px" />重置
            </el-button>
          </el-form-item>
        </el-form>
        <table-list ref="exportRecordFormTable" class="mt10" :page-size="20" api="/api/home/admin/importOrExportRecord/list" :project-id="true" :search-param="exportRecordForm" :keep-alive="true">
          <el-table-column :label="'文件名称'">
            <template slot-scope="scope">
              <div> {{ scope.row.name }}</div>
            </template>
          </el-table-column>
          <el-table-column :label="'传输状态'">
            <template slot-scope="scope">
              {{ scope.row.ImportOrExportStatusIntro }}
              <el-popover placement="top-start" trigger="hover" :content="'失败原因：'+scope.row.remark">
                <i v-if="scope.row.status===103" slot="reference" class="el-icon-warning cursor-p" />
              </el-popover>
            </template>
          </el-table-column>
          <el-table-column :label="'创建时间'">
            <template slot-scope="scope">
              {{ scope.row.createTime | parseTime('{y}-{m}-{d} {h}:{i}') }}
            </template>
          </el-table-column>
          <el-table-column :label="'操作'">
            <template slot-scope="scope">
              <div class="just_warp">
                <span class="opr-btn btn-edit" :class="{poiNone:scope.row.status === 103?true:false}" @click="downRecord(scope.row.url)">下载</span>
              </div>
            </template>
          </el-table-column>
        </table-list>
      </div>
    </el-dialog-sip>
  </div>
</template>
<script>
import UploadFileMul from '@/components/UploadFile/UploadFileMul'
import { mapGetters } from 'vuex'
import { commonProjects, projectTeamTree, realNamePlatformConfigInfo } from '@/api/config'
import { realTimeImport } from '@/api/appearRecord'
import { dailyExport, realTimeExport, realTimeImportPlatform } from '@/api/attendanceRecord'

export default {
  components: {
    UploadFileMul
  },
  data() {
    return {
      transitPlatform: this.transitPlatform,
      transScale: 1,
      recordFileForm: {
        templateFiles: '',
        dayFiles: ''
      },
      recordForm: {
        projectId: '',
        code: '',
        recordType: '',
        staffName: '',
        teamId: '',
        workRole: '',
        time: new Date().getTime()
      },
      projectIdList: [],
      punchCard: [],
      srcList: [],
      tempAddGrounp: [],
      tempAddProps: {
        value: 'id',
        label: 'name',
        children: 'teams'
      },
      teamId: '',
      keyPersonProps: 0,
      workRole: [],
      recordDiaShow: false,
      recordDiaTitle: '人员考勤excel导入',
      templateFiles: [],
      dayFiles: [],
      radio: '0',
      visible: false,
      recordDiaChangeShow: false,
      recordDiaChange: '',
      recordMessage: '',
      exportDiaTitle: '导出提示',
      showAnimate: false,
      exportDiaShow: false, // 导出
      platformTemplateDiaTitle: '按地方建委平台模板导入', // 1201 需求新增
      platformTemplateShow: false,
      platformForm: {
        platform: 'platform',
        importUrl: ''
      },
      importUrl: [],
      platformConfigInfo: {
        RealNamePlatformIntro: ''
      },
      exportRecordDiaTitle: '导出记录查看',
      exportRecordShow: false,
      exportRecordForm: {
        status: '',
        name: ''
      },
      statusList: this.$enums.statusList
    }
  },
  computed: {
    ...mapGetters([
      'projectId',
      'platform'
    ])
  },
  watch: {
    templateFiles: {
      handler(newVal) {
        if (newVal.length) {
          this.recordFileForm.templateFiles = newVal[0].url
        }
      },
      deep: true,
      immediate: true
    },
    dayFiles: {
      handler(newVal) {
        if (newVal.length) {
          this.recordFileForm.dayFiles = newVal[0].url
        }
      },
      deep: true,
      immediate: true
    },
    importUrl: {
      handler(newVal) {
        if (newVal.length) {
          this.platformForm.importUrl = newVal[0].url
        }
      },
      deep: true,
      immediate: true
    },
    'recordFileForm.dayFiles'(newVal) {
      if (!newVal) {
        this.dayFiles = []
      }
    },
    'recordFileForm.templateFiles'(newVal) {
      if (!newVal) {
        this.templateFiles = []
      }
    },
    'platformForm.importUrl'(newVal) {
      if (!newVal) {
        this.importUrl = []
      }
    }
  },
  mounted() {
    this.init()
    this._commonProjects()
    this.selectStartGet()
    this._projectTeamTree()
    this._realNamePlatformConfigInfo()
  },
  methods: {
    downRecord(url) {
      this.windowDownHref(url)
    },
    async submitTemplate() {
      // console.log(this.platformForm.importUrl)
      if (!this.platformForm.importUrl) { // 两种方式都导入
        this.$message.warning('请上传文件')
        return false
      }
      const postData = {
        importUrl: this.platformForm.importUrl,
        projectId: this.projectId
      }
      console.log(postData)
      const data = await realTimeImportPlatform(postData)
      // console.log(data)
      if (data.code === 20000) {
        this.platformTemplateShow = false
        this.$message.success('导入成功')
        this.search()
      }
    },
    async _realNamePlatformConfigInfo() {
      const postData = {
        realNamePlatform: this.platform
      }
      const data = await realNamePlatformConfigInfo(postData)
      if (data.code === 20000) {
        console.log(data.data)
        this.platformConfigInfo = data.data
      }
    },
    templateExport() {
      const stencilUrl = this.platformConfigInfo.stencilUrl
      this.windowDownHref(stencilUrl)
    },
    windowDownHref(url) {
      const downloadElement = document.createElement('a')
      downloadElement.href = url
      document.body.appendChild(downloadElement)
      downloadElement.click()
      document.body.removeChild(downloadElement)
      this.$message.success('操作成功')
    },
    init() {
      const cancalDebounce = this.$fn.debounce(this.initScreen, 500)
      window.addEventListener('resize', cancalDebounce)
      this.initScreen()
    },
    initScreen() {
      const windowWidth = document.documentElement.clientWidth || document.body.clientWidth
      this.transScale = windowWidth / 1920
    },
    recordLook() {
      this.exportRecordShow = true
    },
    constructionImport() {
      this.platformForm.importUrl = ''
      this.importUrl = []
      this.platformTemplateShow = true
    },
    async exportDayAttendance(val) {
      this.showAnimate = true
      this.exportDiaShow = true
      const postData = {
        projectId: this.projectId,
        time: this.recordForm.time
      }
      if (val === 'day') {
        const data = await dailyExport(postData)
        if (data.code === 20000) {
          window.location.href = data.data.value
          this.showAnimate = false
          this.exportDiaShow = false
        }
      } else {
        const data = await realTimeExport(postData)
        if (data.code === 20000) {
          window.location.href = data.data.value
          this.showAnimate = false
          this.exportDiaShow = false
        }
      }
    },
    async submitRecord(val) {
      if (val === 'only') {
        if (!this.recordFileForm.templateFiles && !this.recordFileForm.dayFiles) { // 两种方式都导入
          this.$message.warning('请上传文件')
          return false
        }
      }
      if (val === 'two') {
        return false
      }
      let postData
      if (this.recordFileForm.templateFiles && this.recordFileForm.dayFiles) { // 二选一模式
        this.visible = false
        postData = {
          projectId: this.projectId,
          attendanceType: this.radio,
          importUrl: Number(this.radio) === 0 ? this.recordFileForm.templateFiles : this.recordFileForm.dayFiles
        }
      } else {
        postData = {
          projectId: this.projectId,
          attendanceType: this.recordFileForm.templateFiles ? 0 : 1,
          importUrl: this.recordFileForm.templateFiles ? this.recordFileForm.templateFiles : this.recordFileForm.dayFiles
        }
      }
      const data = await realTimeImport(postData)
      if (data.code === 20000) {
        console.log(data)
        this.recordDiaChangeShow = true
        if (data.data.suc === 1) {
          this.recordDiaChangeShow = true
          this.recordDiaShow = false
          this.recordDiaChange = '导入成功'
          this.recordMessage = `共导入${data.data.successNumber}条考勤数据`
        } else {
          this.recordDiaChangeShow = true
          this.recordDiaShow = false
          this.recordDiaChange = '导入失败'
          this.recordMessage = data.data.errorMessage
        }
      }
    },
    templateDown(val) {
      // https://oss.zhihanyun.com/按考勤明细导入模板.xlsx
      // https://oss.zhihanyun.com/按考勤天导入模版.xlsx
      let href = null
      if (val === 'day') {
        href = ' https://oss.zhihanyun.com/按考勤天导入模版.xlsx'
      } else {
        href = 'https://oss.zhihanyun.com/按考勤明细导入模板.xlsx'
      }
      this.windowDownHref(href)
    },
    recordAttendance() {
      this.recordFileForm = {
        templateFiles: '',
        dayFiles: ''
      }
      this.dayFiles = []
      this.templateFiles = []
      this.recordDiaShow = true
    },
    dialogShowChange(val) {
      this.recordDiaShow = val
    },
    dialogShowChangeResult(val) {
      this.recordDiaChangeShow = val
      this.exportDiaShow = val
      this.platformTemplateShow = val
      this.exportRecordShow = val
    },
    chooseWorkerType(val) {
      if (val === 'labourId') {
        this.recordForm.teamId = this.teamId[1]
      }
    },
    async _projectTeamTree() {
      const postData = {
        projectId: this.projectId
      }
      const data = await projectTeamTree(postData)
      if (data.code === 20000) {
        if (data.data.array.length > 0) {
          data.data.array.map(item => {
            item.name = item.corpName
            item.id = item.labourId
            if (item.teams && item.teams.length > 0) {
              item.teams.map(j => { j.id = j.teamId })
            }
          })
          this.keyPersonProps++
          this.tempAddGrounp = data.data.array
        } else {
          this.tempAddGrounp = []
        }
      }
    },
    selectStartGet() {
      const dataList = [127] // 127 打卡方式
      const PlatformDataList = [401] // 401 员工类型
      Object.keys(dataList).forEach(async(item) => {
        const data = await this.$fn._commonEnums(dataList[item])
        if (dataList[item] === 127) {
          this.punchCard = data
        }
      })
      Object.keys(PlatformDataList).forEach(async(item) => {
        const data = await this.$fn._enumsForPlatform(PlatformDataList[item], this.projectId)
        if (PlatformDataList[item] === 401) {
          this.workRole = data
        }
      })
    },
    showPic(pic) {
      this.srcList = []
      this.srcList.push(pic)
    },
    async _commonProjects() { // 项目列表
      const data = await commonProjects()
      if (data.code === 20000) {
        this.projectIdList = data.data.array
      }
    },
    search(formName) {
      this.$refs[formName].pageNum = 1
      this.$refs[formName + 'Table'].fetchData()
    },
    reset(formName) {
      this.$refs[formName].resetFields()
      this.teamId = ''
      this.search(formName)
    },
    pageReset() {
      this.$refs.table.fetchData()
    }
  }
}
</script>
<style lang="scss" scoped>
.attendanceRecord {
  .person-pic {
    width: 30px;
    height: auto;
  }
}
.detail_record,
.day_record,
.template_export {
  ::v-deep .record_item {
    .el-form-item__content {
      display: flex;
    }
    .el-upload-list {
      display: none;
    }
  }
  .tem_btn {
    margin-left: 10px;
  }
  .record_title {
    color: #000;
    font-size: 16px;
    margin: 0;
  }
  .record_hint {
    color: #ff0000;
  }
  .record_item {
    margin-top: 10px;
  }
}
</style>
<style lang="scss">
.recordDiaShow,
.templateDiaShow {
  .footer_hint {
    font-size: 14px;
    margin-right: 10px;
  }
  .endBox {
    justify-content: flex-end;
  }
}
.radioBtn {
  padding: 20px;
  .radioGroup_title {
    margin: 0 0 10px 0;
  }
}
@-webkit-keyframes rotate360 {
  from {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(360deg);
  }
}

@keyframes rotate360 {
  from {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(360deg);
  }
}

.rotate360 {
  cursor: pointer;
  -webkit-transition: -webkit-transform 1s linear;
  transition: transform 1s linear;
  animation: rotate360 1s linear infinite;
}
</style>
