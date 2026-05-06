<template>
  <div class="safetyTrain ">
    <el-row>
      <el-form ref="safetyTrainForm" :inline="true" :model="safetyTrainForm" :class="{'transitFont':transitPlatform}">
        <el-form-item label="培训名称" prop="name">
          <el-input v-model="safetyTrainForm.name" class="w170" placeholder="请输入培训名称" />
        </el-form-item>
        <!-- <el-col :span="6">
          <el-form-item label="所属项目" prop="projectId">
            <el-select v-model="safetyTrainForm.projectId" filterable placeholder="请选择所属项目">
              <el-option v-for="(proI,k) in projectList" :key="k+'projectList'" :label="proI.name" :value="proI.projectId" />
            </el-select>
          </el-form-item>
        </el-col> -->
        <el-form-item v-if="platform===101" label="上报状态" prop="status">
          <el-select v-model="safetyTrainForm.status" class="w170" filterable placeholder="请选择上报状态">
            <el-option v-for="(staI,k) in statusList" :key="k+'projectList'" :label="staI.intro" :value="staI.code" />
          </el-select>
        </el-form-item>
        <el-form-item label-width="40px">
          <el-button type="primary" size="small" class=" but-search but" @click="search">
            <svg-icon icon-class="sousuo" class="mr5 " font-size="16px" />查询
          </el-button>
          <el-button size="small" class=" but-reset but" @click="reset('safetyTrainForm')">
            <svg-icon icon-class="reset" class="mr5" font-size="16px" />重置
          </el-button>
        </el-form-item>
      </el-form>
    </el-row>
    <el-row>
      <div class="dis-flex-bet ">
        <div class="text-l">
          <el-button type="primary" class=" but-search but" size="small" @click="addTrain">
            <svg-icon icon-class="tianjia1" class="mr5" font-size="16px" />新增
          </el-button>
        </div>
        <div class="text-r" />

      </div>
    </el-row>
    <table-list ref="table" class="mt10" api="/api/home/user/training/list" :search-param="safetyTrainForm" :keep-alive="true" :project-id="true">
      <el-table-column :label="'培训名称'">
        <template slot-scope="scope">
          {{ scope.row.name }}
        </template>
      </el-table-column>
      <!-- <el-table-column :label="'所属项目'">
        <template slot-scope="scope">
          {{ scope.row.projectName }}
        </template>
      </el-table-column> -->
      <el-table-column :label="'培训类型'">
        <template slot-scope="scope">
          {{ scope.row.typeIntro }}
        </template>
      </el-table-column>
      <el-table-column :label="'培训时长 （小时）'">
        <template slot-scope="scope">
          {{ scope.row.duration }}
        </template>
      </el-table-column>
      <el-table-column :label="'培训时间'">
        <template slot-scope="scope">
          {{ scope.row.trainingTime | parseTime('{y}-{m}-{d}') }}
        </template>
      </el-table-column>
      <el-table-column :label="'培训人员数量'">
        <template slot-scope="scope">
          {{ scope.row.staffCount }}
        </template>
      </el-table-column>
      <el-table-column v-if="platform===101" :label="'上报状态'">
        <template slot-scope="scope">
          {{ scope.row.ReportRecordStatusIntro | isExist }}
        </template>
      </el-table-column>
      <el-table-column :label="'操作'" width="220">
        <template slot-scope="scope">
          <div class="just_warp">
            <span class="opr-btn btn-edit" @click="details(scope.row,'details')">
              详情
            </span>
            <span :class="{poiNone:scope.row.status==104 || scope.row.status ==102 || scope.row.dataStatus===102?true:false}" class="opr-btn btn-edit" @click="details(scope.row,'edit')">
              编辑
            </span>
            <!-- 上报中不能归档 -->
            <!-- <el-button :disabled="scope.row.status==102" type="text" size="small" class="line-but" @click="pigeonhole(scope.row)">
            {{ scope.row.dataStatus===102?'回档':'归档' }}
          </el-button> -->
            <span v-if="platform===101" :class="{poiNone:scope.row.status==104 || scope.row.status ==102 || scope.row.dataStatus===102?true:false}" class="opr-btn btn-edit" @click="dataAppear(scope.row)">
              数据上报
            </span>
          </div>
        </template>
      </el-table-column>
    </table-list>
    <el-dialog
      v-if="trainShow"
      width="30%"
      style="height:1080px"
      class="trans_origin trans_tionEi"
      :title="trainTitle"
      :close-on-click-modal="true"
      :visible.sync="trainShow"
    >
      <el-form ref="trainAddForm" :model="trainAddForm" :rules="trainAddFormRules">
        <form-row :offset="'0'" :label-span="8" :label="'培训名称:'" :alt="'name'" :need="(trainTitle !== '培训详情' && trainAddFormRules['name'].required)? true:false">
          <div slot="con">
            <el-input
              v-if="trainTitle !== '培训详情'"
              v-model="trainAddForm.name"
              v-trim
              placeholder="请输入培训名称"
            />
            <span v-else>{{ trainAddForm.name | isExist }}</span>
          </div>
        </form-row>
        <form-row :offset="'0'" :label-span="8" :label="'培训类型:'" :alt="'type'" :need="(trainTitle !== '培训详情' && trainAddFormRules['type'].required)? true:false">
          <div slot="con">
            <el-select v-if="trainTitle !== '培训详情'" v-model="trainAddForm.type" filterable placeholder="请选择培训类型">
              <el-option v-for="(traI,k) in trainType" :key="k+'trainType'" :label="traI.intro" :value="traI.code" />
            </el-select>
            <span v-else>{{ trainAddForm.TrainingTypeIntro | isExist }}</span>
          </div>
        </form-row>
        <!-- <form-row :label="'培训项目:'" :alt="'projectId'" :need="trainTitle !== '培训详情'? true:false">
          <div slot="con">
            <el-select v-if="trainTitle !== '培训详情'" v-model="trainAddForm.projectId" filterable placeholder="请选择培训项目" :disabled="true" @change="selectStaff">
              <el-option v-for="(proTI,k) in projectList" :key="k+'projectListTwo'" :label="proTI.name" :value="proTI.projectId" />
            </el-select>
            <span v-else>{{ trainAddForm.projectName | isExist }}</span>
          </div>
        </form-row> -->
        <form-row :offset="'0'" :label-span="8" :label="'培训时间:'" :alt="'trainingTime'" :need="(trainTitle !== '培训详情' && trainAddFormRules['trainingTime'].required)? true:false">
          <div slot="con">
            <el-date-picker
              v-if="trainTitle !== '培训详情'"
              v-model="trainAddForm.trainingTime"
              type="date"
              value-format="timestamp"
              placeholder="选择日期"
            />
            <span v-else>{{ trainAddForm.trainingTime | parseTime('{y}-{m}-{d}') }}</span>
          </div>
        </form-row>
        <form-row :offset="'0'" :label-span="8" :label="'培训时长（小时）:'" :alt="'duration'" :need="(trainTitle !== '培训详情' && trainAddFormRules['duration'].required)? true:false">
          <div slot="con">
            <el-input
              v-if="trainTitle !== '培训详情'"
              v-model="trainAddForm.duration"
              placeholder="请输入培训时长"
              @keyup.native="trainAddForm.duration=positiveInteger(trainAddForm.duration)"
            />
            <span v-else>{{ trainAddForm.duration | isExist }}</span>
          </div>
        </form-row>
        <form-row :offset="'0'" :label-span="8" :label="'培训人员:'" :alt="'staffIds'" :need="(trainTitle !== '培训详情' && trainAddFormRules['staffIds'].required)? true:false">
          <div slot="con">
            <el-cascader
              v-show="trainTitle !== '培训详情'"
              :key="keyStaffProps"
              ref="myCascader"
              v-model="trainAddForm.staffIds"
              :options="traiinStaffs"
              :props="staffProps"
              placeholder="请选择培训人员"
            />
            <div v-for="(staNI,index) in staffName" v-show="trainTitle == '培训详情'" :key="index+'staffName'">{{ staNI }}</div>
          </div>
        </form-row>
        <form-row :offset="'0'" :label-span="8" :alt="'files'" label="文件上传:" :need="(trainTitle !== '培训详情' && trainAddFormRules['files'].required)? true:false">
          <div slot="con">
            <upload-file-mul
              v-if="trainTitle !== '培训详情'"
              :all="true"
              :accept="'*'"
              :bind-list.sync="trainAddForm.files"
              :limit="10"
              :size="10000000"
            />
            <p v-if="trainTitle !== '培训详情'" class="colRem">最多可上传10个附件，每个附件的大小不得超过1M.</p>
            <div v-if="trainTitle == '培训详情' && (trainAddForm.files && trainAddForm.files.length>0)">
              <p v-for="(filI,j) in trainAddForm.files" :key="j+'files'">{{ filI.name }}</p>
            </div>
          </div>
        </form-row>
      </el-form>
      <span v-if="trainTitle !== '培训详情'" slot="footer" class="dialog-footer">
        <el-button size="small" @click="trainShow=false">取消</el-button>
        <el-button type="primary" size="small" :loading="butDis" @click="saveAddTrain">保存</el-button>
      </span>
    </el-dialog>
  </div>

</template>
<script>
import { mapGetters } from 'vuex'
import { commonProjects, projectLabourStaffTree, realNamePlatformFiled } from '@/api/config'
import { positiveInteger } from '@/utils/validate'
import UploadFileMul from '@/components/UploadFile/UploadFileMul'
import { trainingAdd, trainingEdit, trainingInfo, trainingArchive, trainingReport } from '@/api/safetyTrain'
export default {
  components: {
    UploadFileMul
  },
  data() {
    const validateNumber = (rule, value, callback) => {
      const str = /^[+]{0,1}(\d+)$|^[+]{0,1}(\d+\.\d+)$/g
      if (!value && this.trainAddFormRules['duration'].required) {
        callback(new Error('请输入培训时长'))
      } else if (!str.test(value) && value) {
        callback(new Error('请输入正确的培训时长'))
      } else {
        callback()
      }
    }
    return {
      safetyTrainForm: {
        name: '',
        projectId: '',
        status: ''
      },
      butDis: false,
      trainTitle: '添加培训',
      trainShow: false,
      trainAddForm: {
        name: '',
        type: '',
        projectId: '',
        trainingTime: '',
        duration: '',
        staffIds: [],
        files: []
      },
      trainAddFormRules: {
        name: {
          required: false,
          trigger: 'blur',
          message: '请输入培训名称'
        },
        type: {
          required: false,
          trigger: 'change',
          message: '请选择培训类型'
        },
        projectId: {
          required: false,
          trigger: 'change',
          message: '请选择培训项目'
        },
        trainingTime: {
          required: false,
          trigger: 'change',
          message: '请选择培训时间'
        },
        duration: {
          required: false,
          trigger: 'blur',
          validator: validateNumber
          // message: '请输入培训时长'
        },
        staffIds: {
          required: false,
          trigger: 'change',
          message: '请选择培训人员'
        },
        files: {
          required: false,
          trigger: 'blur',
          message: '请上传文件'
        }
      },
      staffProps: {
        value: 'staffId',
        label: 'name',
        children: 'staffs',
        multiple: true
      },
      positiveInteger,
      projectList: [], // 项目下拉
      statusList: [],
      trainType: [],
      traiinStaffs: [],
      staffName: [],
      keyStaffProps: 0,
      transScale: 1
    }
  },
  computed: {
    ...mapGetters([
      'projectId',
      'platform'
    ])
  },
  watch: {
    'trainAddForm.staffIds': {
      handler(newVal, oldVal) {
        if (newVal.length > 10) {
          this.$message({
            message: '最多只支持选择10人',
            duration: 1500,
            type: 'warning'
          })
          this.$nextTick(() => {
            this.trainAddForm.staffIds = oldVal
          })
        }
      }
    }
    // staffProps(newVal) {
    //   console.log(newVal, newVal)
    //   this.keyStaffProps++ // 只要监听到数据源发生变化 ，改变keyValue的值，达到重新渲染的效果
    // }
  },
  mounted() {
    // this._commonProjects()
    this.selectStartGet()
    this.init()
    this._realNamePlatformFiled()
  },
  methods: {
    async _realNamePlatformFiled() {
      const typeList = [102] //     102:培训
      const verificationList = []// 所有的验证项
      Object.keys(typeList).forEach(async(item) => { //
        const postData = {
          platform: this.platform,
          type: typeList[item]
        }
        const data = await realNamePlatformFiled(postData)
        if (data.code === 20000) {
          verificationList.push(...data.data.array)
        }
        const filedNameList = [] // 所有必填验证项
        verificationList.forEach(item => {
          if (item.viewRequired === 1) {
            filedNameList.push(item.filedName)
          }
        })
        Object.keys(filedNameList).forEach(pl => {
          // console.log(filedNameList[pl])
          if (Object.prototype.toString.call(this.trainAddFormRules[filedNameList[pl]]) === '[object Object]') {
            this.trainAddFormRules[filedNameList[pl]].required = true
          } else if (Object.prototype.toString.call(this.trainAddFormRules[filedNameList[pl]]) === '[object Array]') {
            this.trainAddFormRules[filedNameList[pl]][0].required = true
          }
        })
      })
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
    addTrain() {
      if (!this.platform) {
        this.$message.warning('请联系中天智晗方进行相关配置')
        return false
      }
      this.$fn.resetVal(this.trainAddForm)
      this.trainAddForm.staffIds = []
      this.trainAddForm.files = []
      this.trainTitle = '添加培训'
      this.trainAddForm.projectId = this.projectId
      this.selectStaff()
      this.trainShow = true
    },
    saveAddTrain() {
      this.$refs.trainAddForm.validate(async(valid) => {
        if (valid) {
          this.butDis = true
          const postData = this.$fn.deepClone(this.trainAddForm)
          const staffIds = []
          postData.staffIds.map(item => {
            staffIds.push(item[1])
          })
          postData.staffIds = staffIds
          let data
          let title
          if (this.trainTitle === '添加培训') {
            data = await trainingAdd(postData)
            title = '添加成功'
          }
          if (this.trainTitle === '编辑培训') {
            data = await trainingEdit(postData)
            title = '编辑成功'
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
    dataAppear(row) {
      this.$confirm('确认要上报该培训吗？', '提示', {
        distinguishCancelAndClose: true,
        type: 'warning',
        center: true
      }).then(async() => {
        const postData = {
          trainingId: row.trainingId
        }
        const data = await trainingReport(postData)
        if (data.code === 20000) {
          this.successMess('上报成功')
        }
      }).catch(action => { return })
    },
    async selectStaff() {
      if (!this.trainAddForm.projectId) {
        this.$message.warning('请选择培训项目')
        return
      }
      this.trainAddForm.staffIds = []
      const postData = {
        projectId: this.trainAddForm.projectId
      }
      const data = await projectLabourStaffTree(postData)
      if (data.code === 20000) {
        if (data.data.array && data.data.array.length > 0) {
          data.data.array.map(item => {
            item.name = item.corpName
            item.staffId = item.labourId
          })
        }
        this.keyStaffProps++
        this.traiinStaffs = data.data.array
        if (this.trainTitle === '培训详情') {
          this.$nextTick(() => {
            if (this.$refs.myCascader.getCheckedNodes() && this.$refs.myCascader.getCheckedNodes().length) {
              const staffName = []
              this.$refs.myCascader.getCheckedNodes().map(item => {
                staffName.push(item.pathLabels.join('/'))
              })
              // staffName = staffName.join(',')
              this.staffName = staffName
            }
          })
        }
      }
    },
    async pigeonhole(row) {
      let title
      let dataStatus
      if (row.dataStatus === 102) {
        title = '确认要回档该培训吗？'
        dataStatus = 101
      }
      if (row.dataStatus === 101) {
        title = '确认要归档该培训吗？'
        dataStatus = 102
      }
      this.$confirm(title, '提示', {
        distinguishCancelAndClose: true,
        type: 'warning',
        center: true
      }).then(async() => {
        const postData = {
          trainingId: row.trainingId,
          dataStatus: dataStatus
        }
        const data = await trainingArchive(postData)
        if (data.code === 20000) {
          this.successMess('操作成功')
        }
      }).catch(action => { return })
    },
    successMess(val) {
      this.$message.success(val)
      this.butDis = false
      this.trainShow = false
      if (val === '添加成功') {
        this.search()
      } else {
        this.pageReset()
      }
    },
    async  details(row, val) {
      const postData = {
        trainingId: row.trainingId
      }
      const data = await trainingInfo(postData)
      if (data.code === 20000) {
        this.trainShow = true
        if (val === 'edit') {
          this.$fn.setVal(this.trainAddForm, data.data)
          this.trainTitle = '编辑培训'
          this.trainAddForm.trainingId = data.data.trainingId
          this.selectStaff()
          this.$nextTick(() => {
            this.trainAddForm.staffIds = data.data.labourStaffIds
          })
        }
        if (val === 'details') {
          this.trainTitle = '培训详情'
          this.trainAddForm = data.data
          this.selectStaff()
          this.trainAddForm.staffIds = this.trainAddForm.labourStaffIds
        }
      }
    },
    selectStartGet() {
      const dataList = [111] // 111 上报状态
      const PlatformDataList = [501] // 501培训类型
      Object.keys(dataList).forEach(async(item) => {
        const data = await this.$fn._commonEnums(dataList[item])
        if (dataList[item] === 111) {
          this.statusList = data
        }
      })
      Object.keys(PlatformDataList).forEach(async(item) => {
        const data = await this.$fn._enumsForPlatform(PlatformDataList[item], this.projectId)
        if (PlatformDataList[item] === 501) {
          this.trainType = data
        }
      })
    },
    async _commonProjects() { // 项目列表
      const data = await commonProjects()
      if (data.code === 20000) {
        this.projectList = data.data.array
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
.safetyTrain {
  .line-but {
    min-width: auto;
    padding: 0;
    border: 0;
  }
  .colRem{
    color: #998b8b;
    font-size: 12px;
    width: max-content;
    margin: 0;
  }
}
</style>
