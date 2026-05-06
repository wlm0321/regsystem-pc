<template>
  <div class="uploadInfoAudit">
    <el-row>
      <el-form ref="uploadInfoAuditForm" :inline="true" :model="uploadInfoAuditForm" :class="{'transitFont':transitPlatform}">
        <el-form-item label="姓名" prop="name">
          <el-input v-model="uploadInfoAuditForm.name" class="w80" placeholder="请输入姓名" />
        </el-form-item>
        <!-- <el-col :span="6">
          <el-form-item label="所属项目" prop="projectId">
            <el-select v-model="uploadInfoAuditForm.projectId" placeholder="请选择所属项目" @change="deployProject()">
              <el-option v-for="(proI,k) in projectIdList" :key="k+'projectIdList'" :label="proI.name" :value="proI.projectId" />
            </el-select>
          </el-form-item>
        </el-col> -->
        <el-form-item label="所属班组" prop="teamIdLists">
          <el-cascader v-model="uploadInfoAuditForm.teamIdLists" class="w200" placeholder="请选择所属班组" :options="tempAddGrounp" :props="tempAddProps" @change="chooseWorkerType('serch')" />
        </el-form-item>
        <el-form-item label="审核状态" prop="checkStatus">
          <el-select v-model="uploadInfoAuditForm.checkStatus" class="w200" placeholder="请选择审核状态">
            <el-option v-for="(audI,k) in auditType" :key="k+'auditType'" :label="audI.intro" :value="audI.code" />
          </el-select>
        </el-form-item>
        <el-form-item label-width="40px">
          <el-button type="primary" size="small" class=" but-search but" @click="search">
            <svg-icon icon-class="sousuo" class="mr5 " font-size="16px" />查询
          </el-button>
          <el-button size="small" class=" but-reset but" @click="reset('uploadInfoAuditForm')">
            <svg-icon icon-class="reset" class="mr5" font-size="16px" />重置
          </el-button>
        </el-form-item>
      </el-form>
    </el-row>
    <table-list ref="table" class="mt10" api="/api/home/user/temporaryStaff/list" :project-id="true" :search-param="uploadInfoAuditForm" :keep-alive="true">
      <el-table-column :label="'姓名'">
        <template slot-scope="scope">
          {{ scope.row.name }}
        </template>
      </el-table-column>
      <el-table-column :label="'照片'">
        <template slot-scope="scope">
          <span v-if="scope.row.images.length>0">
            <el-image :src="scope.row.images[0]" class="person-pic my-cursor wh50" fit="cover" :preview-src-list="srcList" @click="showPic(scope.row.images[0])" />
          </span>
          <span v-else>暂未上传</span>
        </template>
      </el-table-column>
      <!-- <el-table-column :label="'所属项目'" width="150">
        <template slot-scope="scope">
          {{ scope.row.projectName }}
        </template>
      </el-table-column> -->
      <el-table-column :label="'所属班组'">
        <template slot-scope="scope">
          {{ scope.row.teamName }}
        </template>
      </el-table-column>
      <el-table-column :label="'工种'">
        <template slot-scope="scope">
          {{ scope.row.workTypeIntro }}
        </template>
      </el-table-column>
      <el-table-column :label="'操作'">
        <template slot-scope="scope">
          <div class="just_warp">
            <span v-if="scope.row.checkStatus===100" class="opr-btn btn-edit" @click="uploadAudit(scope.row)">审核</span>
            <span v-if="scope.row.checkStatus===101" class="line-but" type="text" size="mini">审核通过</span>
            <span v-if="scope.row.checkStatus===102" class="line-but color_red" type="text" size="mini">审核未通过</span>
          </div>
        </template>
      </el-table-column>
    </table-list>
    <el-dialog v-if="dayLaborerShow" width="45%" :title="dayLaborerTitle" :close-on-click-modal="false" :visible.sync="dayLaborerShow">
      <el-row>
        <el-form ref="dayLaborerAddForm" :rules="dayLaborerAddFormRules" :model="dayLaborerAddForm" label-width="100px">
          <el-col :offset="1" :span="10">
            <el-form-item label="姓名" prop="name">
              <el-input v-model="dayLaborerAddForm.name" v-trim placeholder="请输入姓名" />
            </el-form-item>
          </el-col>
          <el-col :offset="1" :span="10">
            <el-form-item label="身份证号" prop="idCardNumber">
              <el-input v-model="dayLaborerAddForm.idCardNumber" v-Alphabet maxlength="18" placeholder="请输入身份证号" />
            </el-form-item>
          </el-col>
          <el-col :offset="1" :span="10">
            <el-form-item label="性别" prop="sexType">
              <el-radio-group v-model="dayLaborerAddForm.sexType">
                <el-radio v-for="(sexI,k) in sexType" :key="k+'sexType'" :label="sexI.code">{{ sexI.intro }}</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :offset="1" :span="10">
            <el-form-item label="出生日期" prop="birthday">
              <el-date-picker v-model="dayLaborerAddForm.birthday" :picker-options="expireTimeOption" value-format="yyyyMMdd" type="date" placeholder="请选择日期" />
            </el-form-item>
          </el-col>
          <!-- <el-col :span="12">
            <el-form-item label="身份证发证日" prop="idCardStartTime">
              <el-date-picker v-model="dayLaborerAddForm.idCardStartTime" value-format="yyyyMMdd" style="width:200px" type="date" placeholder="请选择身份证发证日期" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="身份证截止日" prop="idCardEndTime">
              <el-date-picker v-model="dayLaborerAddForm.idCardEndTime" value-format="yyyyMMdd" style="width:160px" type="date" placeholder="请选择身份证截止日期" />
              <el-checkbox v-model="checkedIdCardTime" style="margin-left:10px" @change="checkCardTime">长期</el-checkbox>
            </el-form-item>
          </el-col> -->
          <!-- <el-col :span="12">
            <el-form-item label="所属项目" prop="projectId">
              <el-select v-model="dayLaborerAddForm.projectId" placeholder="请选择所属项目" class="w200" @change="deployProject('add')">
                <el-option v-for="(proTI,k) in projectIdList" :key="k+'projectIdList'" :label="proTI.name" :value="proTI.projectId" />
              </el-select>
            </el-form-item>
          </el-col> -->
          <el-col :offset="1" :span="10">
            <el-form-item label="班组" prop="labourId">
              <el-cascader v-model="dayLaborerAddForm.labourId" placeholder="请先选择项目" :options="tempAddGrounp" :props="tempAddProps" @change="chooseWorkerType('labourId')" />
            </el-form-item>
          </el-col>
          <el-col :offset="1" :span="10">
            <el-form-item label="人员工种" prop="workType">
              <el-select v-model="dayLaborerAddForm.workType" placeholder="请选择工种">
                <el-option v-for="(worTI,j) in workerChooseType" :key="j+'workerChooseType'" :label="worTI.intro" :value="worTI.code" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :offset="1" :span="10">
            <el-form-item label="入场时间" prop="entryTime">
              <el-date-picker v-model="dayLaborerAddForm.entryTime" value-format="timestamp" type="date" placeholder="请选择入场时间" />
            </el-form-item>
          </el-col>
          <el-col :offset="1" :span="10">
            <el-form-item label="籍贯" prop="place">
              <el-input v-model="dayLaborerAddForm.place" v-trim placeholder="请输入籍贯" @keyup.native="dayLaborerAddForm.place=characters(dayLaborerAddForm.place)" />
            </el-form-item>
          </el-col>
          <el-col :offset="1" :span="10">
            <el-form-item label="民族" prop="nation">
              <!-- <el-input v-model="dayLaborerAddForm.nation" placeholder="请输入民族" @keyup.native="dayLaborerAddForm.nation=characters(dayLaborerAddForm.nation)" /> -->
              <el-select v-model="dayLaborerAddForm.nation" placeholder="请选择民族">
                <el-option v-for="(natI,k) in nationList" :key="k+'nationList'" :label="natI.intro" :value="natI.code" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :offset="1" :span="23">
            <el-form-item label="人脸照片上传" prop="images">
              <div class="dis-flex-warp">
                <el-image style="width: 128px; height: 128px;margin:0 8px 8px 0" :src="ExampleUrl" fit="cover" />
                <upload :list.sync="dayLaborerAddForm.images" :limit="3" :multiple="true" />
              <!-- <div v-for="(imageI,j) in personnelAddForm.images" v-else :key="j+'imageI'" class="img_inlineBlock">
                <el-image
                  style="width: 100px; height: 100px"
                  :src="imageI.url"
                  fit="fit"
                />
              </div> -->
              </div>
            </el-form-item>
          </el-col>
        </el-form>
      </el-row>
      <span slot="footer" class="dialog-footer">
        <el-button size="small" @click="saveAddPer('noPass')">不通过</el-button>
        <el-button type="primary" size="small" :loading="butDis" @click="saveAddPer('pass')">通过</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
import { mapGetters } from 'vuex'
import { characters } from '@/utils/validate'
import { temporaryStaffInfo, temporaryStaffEdit } from '@/api/uploadInfoAudit'
import Upload from '@/components/Upload'
import { commonProjects, projectTeamTree } from '@/api/config'
export default {
  components: { Upload },
  data() {
    const validateIdcard = (rule, value, callback) => {
      const str = /^[1-9]\d{7}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{3}$|^[1-9]\d{5}[1-9]\d{3}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{3}([0-9]|X)$/
      if (!str.test(this.dayLaborerAddForm.idCardNumber)) {
        callback(new Error('请输入正确的身份证'))
      } else {
        callback()
      }
    }
    // const validatePhone = (rule, value, callback) => {
    //   if (!isvalidatePhone(this.dayLaborerAddForm.phone)) {
    //     callback(new Error('请输入正确的手机号'))
    //   } else {
    //     callback()
    //   }
    // }
    const validateImages = (rule, value, callback) => {
      if (!value.length) {
        callback(new Error('请至少上传一张照片'))
      } else {
        callback()
      }
    }
    return {
      uploadInfoAuditForm: {
        name: '',
        projectId: '',
        labourId: '',
        checkStatus: '',
        teamId: '',
        teamIdLists: []
      },
      characters,
      keyPersonProps: 0, // 级联key
      projectIdList: [], // 项目下拉
      tempAddGrounp: [],
      workerChooseType: [],
      auditType: [],
      ExampleUrl: require('@/img/Attendance/qrCodeExample.png'),
      checkedIdCardTime: false,
      butDis: false,
      sexType: [],
      dayLaborerAddForm: {
        name: '',
        idCardNumber: '',
        sexType: '',
        birthday: '',
        teamId: '',
        projectId: '',
        labourId: '',
        workType: '',
        entryTime: '',
        place: '',
        nation: '',
        workRole: 102, //  默认建筑工人 临时工
        images: []
        // idCardEndTime: '',
        // idCardStartTime: ''
      },
      dayLaborerAddFormRules: {
        name: {
          required: true,
          trigger: 'blur',
          message: '请输入姓名'
        },
        idCardNumber: [{
          required: true,
          trigger: 'blur',
          validator: validateIdcard
        }, {
          min: 18,
          max: 18,
          message: '请输入正确的身份证'
        }],
        sexType: {
          required: true,
          trigger: 'change',
          message: '请选择性别'
        },
        birthday: {
          required: true,
          trigger: 'change',
          message: '请选择出生日期'
        },
        projectId: {
          required: true,
          trigger: 'change',
          message: '请选择所属项目'
        },
        teamId: {
          required: true,
          trigger: 'change',
          message: '请选择班组'
        },
        workRole: {
          required: true,
          trigger: 'change',
          message: '请选择工种'
        },
        labourId: {
          required: true,
          trigger: 'change',
          message: '请选择班组'
        },
        images: {
          required: true,
          trigger: 'change',
          validator: validateImages
        },
        workType: {
          required: true,
          trigger: 'change',
          message: '请选择人员工种'
        },
        entryTime: {
          required: true,
          trigger: 'change',
          message: '请选择入场时间'
        }
        // idCardStartTime: {
        //   required: true,
        //   trigger: 'change',
        //   message: '请选择身份证发证日期'
        // },
        // idCardEndTime: {
        //   required: true,
        //   trigger: 'change',
        //   message: '请选择身份证截止日期'
        // }
      },
      expireTimeOption: {
        disabledDate: (time) => {
          return time.getTime() > new Date().getTime()
        }
      },
      srcList: [],
      nationList: [],
      dayLaborerTitle: '审核',
      dayLaborerShow: false,
      tempAddProps: {
        value: 'id',
        label: 'name',
        children: 'teams'
      }
    }
  },
  computed: {
    ...mapGetters([
      'projectId'
    ])
  },
  mounted() {
    this.uploadInfoAuditForm.projectId = this.projectId
    this.deployProject()
    this.selectStartGet()
    // this._commonProjects()
  },
  methods: {
    saveAddPer(val) {
      this.$refs.dayLaborerAddForm.validate(async(valid) => {
        if (valid) {
          this.butDis = true
          const postData = this.$fn.deepClone(this.dayLaborerAddForm)
          if (val === 'noPass') { // 未通过
            postData.checkStatus = 102
          } else {
            postData.checkStatus = 101
          }

          postData.labourId = postData.labourId[0]
          if (postData.images.length > 0) { // 照片
            const images = []
            postData.images.map(item => {
              images.push(item.url)
            })
            postData.images = images
          }
          // return
          const data = await temporaryStaffEdit(postData)
          if (data.code === 20000) {
            if (val === 'noPass') { // 未通过
              this.successMess('操作成功')
            } else {
              this.successMess('审核成功')
            }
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
      this.dayLaborerShow = false
      if (val === '添加成功') {
        this.search()
      } else {
        this.pageReset()
      }
    },
    checkCardTime(val) {
      if (val) {
        this.dayLaborerAddForm.idCardEndTime = '长期'
      }
    },
    showPic(pic) {
      this.srcList = []
      this.srcList.push(pic)
    },
    async uploadAudit(row) {
      const postData = {
        temporaryStaffId: row.temporaryStaffId
      }
      const data = await temporaryStaffInfo(postData)
      if (data.code === 20000) {
        this.dayLaborerShow = true
        this.$fn.setVal(this.dayLaborerAddForm, data.data)
        this.dayLaborerAddForm.temporaryStaffId = data.data.temporaryStaffId
        this.dayLaborerAddForm.labourId = []
        // this.dayLaborerAddForm.workType = '' // 清空人员工种  后端默认给139 其他 // 工种改为下拉框 0606
        this.deployProject('add')
        // this.chooseWorkerType()
        if (this.dayLaborerAddForm.idCardEndTime === '长期') {
          this.checkedIdCardTime = true
        } else {
          this.checkedIdCardTime = false
        }
        if (this.dayLaborerAddForm.images && this.dayLaborerAddForm.images.length > 0) {
          const images = []
          this.dayLaborerAddForm.images.map(item => {
            const obj = {}
            obj.url = item
            images.push(obj)
          })
          this.dayLaborerAddForm.images = images
        } else {
          this.dayLaborerAddForm.images = []
        }
        this.dayLaborerShow = true
      }
    },
    async chooseWorkerType(val) {
      console.log(this.dayLaborerAddForm)
      if (val === 'serch') {
        this.uploadInfoAuditForm.labourId = this.uploadInfoAuditForm.teamIdLists[0]
        this.uploadInfoAuditForm.teamId = this.uploadInfoAuditForm.teamIdLists[1]
      }
      if (val === 'labourId') {
        this.dayLaborerAddForm.teamId = this.dayLaborerAddForm.labourId[1]
      }
    },
    async deployProject(val) {
      let postData
      if (val === 'add') {
        postData = {
          projectId: this.dayLaborerAddForm.projectId
        }
      } else {
        postData = {
          projectId: this.uploadInfoAuditForm.projectId
        }
      }
      const data = await projectTeamTree(postData)
      if (data.code === 20000) {
        data.data.array.map(item => {
          item.name = item.corpName
          item.id = item.labourId
          if (item.teams && item.teams.length > 0) {
            item.teams.map(j => { j.id = j.teamId })
          }
        })
        this.keyPersonProps++
        this.tempAddGrounp = data.data.array
      }
    },
    selectStartGet() {
      const dataList = [135] //  135 审核状态
      const PlatformDataList = [405, 402, 409] // 405 性别
      Object.keys(dataList).forEach(async(item) => {
        const data = await this.$fn._commonEnums(dataList[item])
        if (dataList[item] === 135) {
          this.auditType = data
        }
      })
      Object.keys(PlatformDataList).forEach(async(item) => {
        const data = await this.$fn._enumsForPlatform(PlatformDataList[item], this.projectId)
        if (PlatformDataList[item] === 405) {
          this.sexType = data
        }
        if (PlatformDataList[item] === 402) {
          const archList = [] // 建筑工人
          data.map(item => {
            if (Number(item.code) < 1000) {
              archList.push(item)
            }
          })
          this.workerChooseType = archList
        }
        if (PlatformDataList[item] === 409) {
          this.nationList = data
        }
      })
    },
    async _commonProjects() { // 项目列表
      const data = await commonProjects()
      if (data.code === 20000) {
        this.projectIdList = data.data.array
      }
    },
    reset(formName) {
      this.$refs[formName].resetFields()
      this.uploadInfoAuditForm.labourId = ''
      this.uploadInfoAuditForm.teamId = ''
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
   .person-pic {
    width: 30px;
    height: auto;
  }
</style>
