<template>
  <div class="projectDetails">
    <el-row>
      <div class="dis-flex-bet mb20">
        <div class="text-l" />
        <div v-show="!editShow && projectAddForm.verifyStatus!==102" class="text-r">
          <el-button type="primary" class=" but-search but" size="small" @click="editProject">
            <svg-icon icon-class="bianji" class="mr5" font-size="16px" />编辑
          </el-button>
        </div>
      </div>
    </el-row>
    <el-row>
      <el-form ref="projectAddForm" :model="projectAddForm" :rules="projectAddFormRules">
        <el-col :offset="4" :span="12">
          <form-row :label="'项目名称:'" :alt="'name'" :need=" true">
            <div slot="con">
              <el-input v-model="projectAddForm.name" v-trim :disabled="disEdit ?true:false" placeholder="请输入项目名称" />
            </div>
          </form-row>
        </el-col>
        <!-- <el-col :span="12">
          <form-row :label="'工程类型:'" :alt="'engineerType'" :need=" true">
            <div slot="con">
              <el-select v-model="projectAddForm.engineerType" :disabled="disEdit ?true:false" placeholder="请选择工程类型">
                <el-option v-for="(proI,k) in projectTypeList" :key="k+'projectTypeList'" :label="proI.intro" :value="proI.code" />
              </el-select>
            </div>
          </form-row>
        </el-col> -->
        <el-col :offset="4" :span="12">
          <form-row :label="'中天项目ID:'" :alt="'ztProjectId'" :need=" true">
            <div slot="con">
              <el-input v-model="projectAddForm.ztProjectId" v-trim :disabled="disEdit ?true:false" placeholder="请输入中天项目ID" />
            </div>
          </form-row>
        </el-col>
        <el-col :offset="4" :span="12">
          <form-row :label="'项目负责人:'" :alt="'personName'">
            <div slot="con">
              <el-input v-model="projectAddForm.personName" v-trim :disabled="disEdit ?true:false" placeholder="请输入项目负责人" />
            </div>
          </form-row>
        </el-col>
        <!-- <el-col :offset="4" :span="12">
          <form-row :label="'工程名称:'" :alt="'builderLicenseName'" :need=" true">
            <div slot="con">
              <el-input v-model="projectAddForm.builderLicenseName" v-trim :disabled="disEdit ?true:false" placeholder="请输入工程名称" />
            </div>
          </form-row>
        </el-col> -->
        <el-col :offset="4" :span="12">
          <form-row :label="'负责人手机号:'" :alt="'personPhone'">
            <div slot="con">
              <el-input v-model="projectAddForm.personPhone" maxlength="11" :disabled="disEdit ?true:false" placeholder="请输入负责人手机号" @keyup.native="projectAddForm.personPhone=figure(projectAddForm.personPhone)" />
            </div>
          </form-row>
        </el-col>
        <!-- <el-col :span="12">
          <form-row :label="'施工许可证编号:'" :alt="'builderLicenseCode'" :need=" true">
            <div slot="con">
              <el-input v-model="projectAddForm.builderLicenseCode" v-trim :disabled="disEdit ?true:false" placeholder="请输入施工许可证编号" />
            </div>
          </form-row>
        </el-col> -->
        <!-- <el-col :span="12">
          <form-row :label="'建筑用途:'" :alt="'purposeType'">
            <div slot="con">
              <el-select v-model="projectAddForm.purposeType" placeholder="请选择建筑用途" :disabled="disEdit ?true:false">
                <el-option v-for="(arcI,k) in architecturePro" :key="k+'architecturePro'" :label="arcI.intro" :value="arcI.code" />
              </el-select>
            </div>
          </form-row>
        </el-col> -->
        <!-- <el-col :span="12">
          <form-row :label="'建筑面积:'" :alt="'buildingArea'">
            <div slot="con">
              <el-input v-model="projectAddForm.buildingArea" v-trim :disabled="disEdit ?true:false" placeholder="请输入建筑面积" />
            </div>
          </form-row>
        </el-col> -->
        <!-- <el-col :span="12">
          <form-row :label="'所属企业:'" :alt="'organizeId'" :need=" true">
            <div slot="con">
              <el-select v-model="projectAddForm.organizeId" :disabled="disEdit ?true:false" placeholder="请选择所属企业">
                <el-option v-for="(orgId,k) in OrganizesList" :key="k+'organizeId'" :label="orgId.name" :value="orgId.id" />
              </el-select>
            </div>
          </form-row>
        </el-col> -->
        <!-- <el-col :span="12">
          <form-row :label="'开工日期:'" :alt="'startTime'">
            <div slot="con">
              <el-date-picker v-model="projectAddForm.startTime" type="date" placeholder="请选择开工日期" :disabled="disEdit ?true:false" value-format="timestamp" />
            </div>
          </form-row>
        </el-col> -->
        <!-- <el-col :span="12">
          <form-row :label="'项目状态:'" :alt="'status'" :need=" true">
            <div slot="con">
              <el-select v-model="projectAddForm.status" :disabled="disEdit ?true:false" placeholder="请选择项目状态">
                <el-option v-for="(staI,k) in statusList" :key="k+'statusList'" :label="staI.intro" :value="staI.code" />
              </el-select>
            </div>
          </form-row>
        </el-col> -->
        <!-- <el-col :span="12">
          <form-row :label="'计划竣工日期:'" :alt="'endTime'">
            <div slot="con">
              <el-date-picker v-model="projectAddForm.endTime" type="date" placeholder="请选择计划竣工日期" :disabled="disEdit ?true:false" value-format="timestamp" />
            </div>
          </form-row>
        </el-col> -->
        <!-- <el-col :span="12">
          <form-row :label="'劳务公司:'" :alt="'labourIds'">
            <div slot="con">
              <el-select v-model="projectAddForm.labourIds" multiple placeholder="请选择劳务公司" :disabled="disEdit ?true:false">
                <el-option v-for="(labI,k) in labourList" :key="k+'labourList'" ref="selectPar" :label="labI.corpName" :value="labI.labourId" :disabled="labI.disabled" />
              </el-select>
            </div>
          </form-row>
        </el-col> -->
        <el-col :span="12" :offset="4">
          <form-row :label="'项目区域:'" :alt="'areaId'">
            <div slot="con">
              <el-cascader ref="myCascader" v-model="projectAddForm.areaId" placeholder="请选择项目所在地区" :disabled="disEdit ?true:false" :options="areaTypes" :props="areaProps" />
            </div>
          </form-row>
        </el-col>
        <el-col :span="12" :offset="4">
          <form-row :label="'项目地址:'" :alt="'address'">
            <div slot="con">
              <el-col :span="16">
                <el-input v-model="projectAddForm.address" v-trim :disabled="true" placeholder="请输入项目地址" />
              </el-col>
              <el-col :span="4">
                <el-button type="primary" class="ml10" :disabled="disEdit ?true:false" @click="addAddress">选择位置</el-button>
              </el-col>
            </div>
          </form-row>
        </el-col>
        <!-- <el-col :span="12">
          <form-row :label="'项目来源:'" :alt="'source'">
            <div slot="con">
              <el-select v-model="projectAddForm.source" placeholder="请选择项目来源" :disabled="true">
                <el-option v-for="(proSI,k) in projectSource" :key="k+'labourList'" ref="projectSource" :label="proSI.intro" :value="proSI.code" />
              </el-select>
            </div>
          </form-row>
        </el-col> -->
        <!-- <el-col :span="12">
          <form-row :label="'核验状态:'" :alt="'verifyStatus'">
            <div slot="con">
              <el-input v-model="projectAddForm.ProjectVerifyStatusIntro" v-trim :disabled="true" placeholder="请输入项目地址" />
            </div>
          </form-row>
        </el-col> -->
        <!-- <el-col :span="12">
          <form-row :label="'项目描述:'" :alt="'intro'">
            <div slot="con">
              <el-input v-model="projectAddForm.intro" :placeholder="'请输入项目描述'" :disabled="disEdit ?true:false" />
            </div>
          </form-row>
        </el-col> -->
        <!-- <el-col :offset="4" :span="12">
          <form-row :label="'考勤设备品牌:'" :alt="'equipmentBrandPlatform'" :need=" true">
            <div slot="con">
              <el-select v-model="projectAddForm.equipmentBrandPlatform" filterable placeholder="请选择考勤设备品牌" :disabled="disEdit ?true:false">
                <el-option v-for="(equI,k) in equipmentList" :key="k+'equipmentList'" :label="equI.intro" :value="equI.code" />
              </el-select>
            </div>
          </form-row>
        </el-col> -->
      </el-form>
    </el-row>
    <el-row>
      <div v-show="editShow" class="dis-flex-cen mt40">
        <el-button type="primary" class=" but-reset but" size="small" @click="cancelDis">
          取消
        </el-button>
        <el-button type="primary" size="small" @click="saveProject">
          保存
        </el-button>
      </div>
    </el-row>
    <el-dialog v-if="mapShow" :title="mapTitle" :visible.sync="mapShow" width="50%" class="back-dia">
      <div class="all-map">
        <div id="addressMap" class="addressMap">
          <map-components :position.sync="position" />
        </div>
      </div>
      <div slot="footer" class="cancel pos-r">
        <el-button class="cancel" @click="mapShow = false">取消</el-button>
        <el-button type="primary" :loading="butDis" @click="saveMap">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { mapGetters } from 'vuex'
import MapComponents from '@/components/MapComponents'
import { isvalidatePhone, figure } from '@/utils/validate'
import { getArea, commonOrganizes, commonLabours } from '@/api/config'
import { projectInfo, projectEdit } from '@/api/projectInfo'
export default {
  inject: ['reload'],
  components: {
    MapComponents
  },
  data() {
    const validatePhone = (rule, value, callback) => {
      if (!isvalidatePhone(value)) {
        callback(new Error('请输入正确的手机号'))
      } else {
        callback()
      }
    }
    return {
      projectAddForm: {
        name: '',
        // engineerType: '',
        ztProjectId: '',
        personName: '',
        // builderLicenseName: '',
        personPhone: '',
        // builderLicenseCode: '',
        // purposeType: '',
        equipmentBrandPlatform: '',
        // buildingArea: '',
        // organizeId: '',
        // startTime: '',
        // status: '',
        // endTime: '',
        areaId: '',
        // labourIds: [],
        address: ''
        // source: '',
        // intro: ''
      },
      areaTypes: [],
      areaProps: {
        value: 'id',
        label: 'name',
        children: 'children'
      },
      mapShow: false,
      mapTitle: '',
      figure,
      architecturePro: [], // 建筑用途下拉
      projectTypeList: [], // 工程类型下拉
      OrganizesList: [], // 企业下拉
      equipmentList: [], // 识别设备
      labourList: [], // 劳务公司下拉
      projectSource: [],
      verificationList: [], // 核验下拉
      statusList: [],
      position: {},
      butDis: false,
      projectAddFormRules: {
        name: {
          required: true,
          trigger: 'blur',
          message: '请输入项目名称'
        },
        // engineerType: [{
        //   required: true,
        //   trigger: 'change',
        //   message: '请选择工程类型'
        // }],
        ztProjectId: {
          required: true,
          trigger: 'blur',
          message: '请输入中天项目ID'
        },
        personName: {
          // required: true,
          trigger: 'blur',
          message: '请输入项目负责人'
        },
        // builderLicenseName: {
        //   required: true,
        //   trigger: 'blur',
        //   message: '请输入工程名称'
        // },
        personPhone: [{
          // required: true,
          trigger: 'blur',
          validator: validatePhone
        }, {
          min: 11,
          max: 11,
          message: '请输入正确的手机号'
        }]
        // builderLicenseCode: {
        //   required: true,
        //   trigger: 'blur',
        //   message: '请输入施工许可证编号'
        // },
        // organizeId: [{
        //   required: true,
        //   trigger: 'change',
        //   message: '请选择所属企业'
        // }],
        // status: [{
        //   required: true,
        //   trigger: 'change',
        //   message: '请选择项目状态'
        // }],
        // equipmentBrandPlatform: {
        //   required: true,
        //   trigger: 'change',
        //   message: '请选择设备品牌'
        // }
      },
      projectList: [],
      areaParent: '',
      editShow: false,
      disEdit: true,
      disVerifyStatus: true // 判断是否核验成功
    }
  },
  computed: {
    ...mapGetters([
      'projectId'
    ])
  },
  mounted() {
    this.selectStartGet()
    this._getArea()
    // this._commonOrganizes()
    this._projectDetails()
  },
  methods: {
    editProject() {
      if (this.projectAddForm.verifyStatus === 102) { // 核验成功的 必填项不可编辑
        this.disEdit = true
        this.editShow = true
      } else {
        this.disEdit = false
        this.editShow = true
      }
    },
    cancelDis() {
      this._projectDetails()
      this.disEdit = true
      this.editShow = false
    },
    saveProject() {
      this.$refs.projectAddForm.validate(async(valid) => {
        if (valid) {
          const postData = this.$fn.deepClone(this.projectAddForm)
          if (postData.areaId && postData.areaId.length > 0) {
            postData.areaId = postData.areaId[postData.areaId.length - 1]
          }
          const data = await projectEdit(postData)
          if (data.code === 20000) {
            this.$message.success('编辑成功')
            this.butDis = false
            this.disEdit = true
            this.editShow = false
            this.reload()
          }
        } else {
          this.disEdit = true
          this.butDis = false
          this.$fn.messageHint()
          return false
        }
      })
    },
    saveMap() {
      if (!this.position.address) {
        this.$message.error('请输入地址')
        return
      }
      if (!this.position.latitude) {
        this.$message.error('请选择位置')
        return
      }
      this.mapShow = false
      this.projectAddForm.longitude = this.position.longitude
      this.projectAddForm.latitude = this.position.latitude
      this.projectAddForm.address = this.position.address
    },
    addAddress() {
      this.mapShow = true
      this.mapTitle = '选择位置'
      this.position.longitude = this.projectAddForm.longitude
      this.position.latitude = this.projectAddForm.latitude
      this.position.address = this.projectAddForm.address
    },
    async _getArea() {
      const data = await getArea()
      if (data.code === 20000) {
        const area = this.$fn.filterArea(data.data.children)
        this.areaTypes = area
      }
    },
    async _commonLabours() { // 参见单位列表
      const data = await commonLabours()
      if (this.projectAddForm.verifyStatus === 102) { // 核验成功后的参建单位不可编辑 加disable
        data.data.array.map(item => {
          if (this.projectAddForm.labourIds.includes(item.labourId)) {
            item.disabled = true
          }
        })
      }
      this.labourList = data.data.array
    },
    selectStartGet() {
      const dataList = [122] //  [109, 118, 107, 104, 108, 122, 136] // 109 实名制平台 111核验状态 107 项目状态 104 工程类型 108 建筑用途  122 设备品牌 136 项目来源
      Object.keys(dataList).forEach(async(item) => {
        const data = await this.$fn._commonEnums(dataList[item])
        // if (dataList[item] === 109) {
        //   this.platformList = data
        // }
        // if (dataList[item] === 118) {
        //   this.verificationList = data
        // }
        // if (dataList[item] === 107) {
        //   this.statusList = data
        // }
        // if (dataList[item] === 104) {
        //   this.projectTypeList = data
        // }
        // if (dataList[item] === 108) {
        //   this.architecturePro = data
        // }
        if (dataList[item] === 122) {
          this.equipmentList = data
        }
        // if (dataList[item] === 136) {
        //   this.projectSource = data
        // }
      })
    },
    async _commonOrganizes() { // 企业查询
      const data = await commonOrganizes()
      if (data.code === 20000) {
        this.OrganizesList = data.data.array
      }
    },
    async _projectDetails() {
      const postData = {
        projectId: this.projectId
      }
      const data = await projectInfo(postData)
      if (data.code === 20000) {
        this.projectAddForm = data.data
        // this._commonLabours()
        this.$nextTick(() => {
          if (data.data.areaParentIds) { // 有选择地址时
            this.projectAddForm.areaId = data.data.areaParentIds
          } else {
            this.areaParent = ''
          }
        })
      }
    }
  }
}
</script>
