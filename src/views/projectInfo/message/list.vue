<template>
  <div class="projectInfo padd15">
    <el-row>
      <el-form ref="projectInfoForm" :inline="true" :model="projectInfoForm">
        <el-form-item label="项目名称" prop="name">
          <el-input v-model="projectInfoForm.name" placeholder="请输入项目名称" class="w200" />
        </el-form-item>
        <el-form-item label="上报平台" prop="platform">
          <el-select v-model="projectInfoForm.platform" class="w200" placeholder="请选择上报平台">
            <el-option v-for="(plaI,k) in platformList" :key="k+'platformList'" :label="plaI.intro" :value="plaI.code" />
          </el-select>
        </el-form-item>
        <el-form-item label="所属企业" prop="organizeId">
          <el-select v-model="projectInfoForm.organizeId" class="w200" placeholder="请选择企业">
            <el-option v-for="(orgI,k) in OrganizesList" :key="k+'OrganizesList'" :label="orgI.name" :value="orgI.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="核验状态" prop="verifyStatus">
          <el-select v-model="projectInfoForm.verifyStatus" class="w200" placeholder="请选择核验状态">
            <el-option v-for="(verI,k) in verificationList" :key="k+'verificationList'" :label="verI.intro" :value="verI.code" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" size="small" class=" but-search but" @click="search">
            <svg-icon icon-class="sousuo" class="mr5 " font-size="16px" />查询
          </el-button>
          <el-button size="small" class=" but-reset but" @click="reset('projectInfoForm')">
            <svg-icon icon-class="reset" class="mr5" font-size="16px" />重置
          </el-button>
        </el-form-item>
      </el-form>
    </el-row>
    <el-row>
      <div class="dis-flex-bet">
        <div class="text-j">
          <el-button type="primary" size="small" class=" but-search but mr5" @click="addProject">
            <svg-icon icon-class="tianjia1 " class="mr5" font-size="16px" />
            新增
          </el-button>
          <!-- <el-button type="primary" class=" but-search but" size="small" @click="dataAppear">
            <svg-icon icon-class="shangbao" font-size="16px" />
            数据上报
          </el-button> -->
        </div>
        <div class="text-r">
          <!-- <el-button type="primary" size="small" class=" but-search but" @click="search">
            <svg-icon icon-class="sousuo" class="mr5 " font-size="16px" />查询
          </el-button>
          <el-button size="small" class=" but-reset but" @click="reset('projectInfoForm')">
            <svg-icon icon-class="reset" class="mr5" font-size="16px" />重置
          </el-button> -->
        </div>
      </div>
    </el-row>
    <table-list ref="table" class="mt20" api="/api/home/user/project/list" :project-id="true" :search-param="projectInfoForm" :keep-alive="true">
      <el-table-column :label="'项目名称'">
        <template slot-scope="scope">
          {{ scope.row.name }}
        </template>
      </el-table-column>
      <el-table-column :label="'项目所在地区'">
        <template slot-scope="scope">
          {{ scope.row.address }}
        </template>
      </el-table-column>
      <el-table-column :label="'施工许可证编号'">
        <template slot-scope="scope">
          {{ scope.row.builderLicenseCode }}
        </template>
      </el-table-column>
      <el-table-column :label="'项目状态'">
        <template slot-scope="scope">
          {{ scope.row.ProjectStatusIntro }}
        </template>
      </el-table-column>
      <el-table-column :label="'所属企业'">
        <template slot-scope="scope">
          {{ scope.row.organizeName }}
        </template>
      </el-table-column>
      <el-table-column :label="'上报平台'">
        <template slot-scope="scope">
          {{ scope.row.RealNamePlatformIntro }}
        </template>
      </el-table-column>
      <el-table-column :label="'核验状态'">
        <template slot-scope="scope">
          {{ scope.row.ProjectVerifyStatusIntro }}
        </template>
      </el-table-column>
      <el-table-column :label="'项目来源'">
        <template slot-scope="scope">
          {{ scope.row.ProjectSourceIntro }}
        </template>
      </el-table-column>
      <el-table-column :label="'操作'">
        <template slot-scope="scope">
          <div class="just_warp">
            <span class="opr-btn btn-edit mb8" @click="details(scope.row,'details')">详情</span>
            <span class="opr-btn btn-edit mb8" @click="details(scope.row,'edit')">编辑</span>
            <span class="opr-btn btn-accredit" @click="checkQRCode(scope.row)">二维码</span>
            <el-switch
              :value="scope.row.pushReport===1?true:false"
              active-color="#409EFF"
              inactive-color="#333"
              @change="pushReport(scope.row)"
            />
          </div>
        </template>
      </el-table-column>
    </table-list>
    <el-dialog v-if="projectShow" width="40%" :title="projectTitle" :close-on-click-modal="true" :visible.sync="projectShow">
      <el-form ref="projectAddForm" :model="projectAddForm" :rules="projectAddFormRules">
        <form-row :label="'项目名称:'" :alt="'name'" :need="projectTitle !== '项目详情'? true:false">
          <div slot="con">
            <el-input v-if="projectTitle !== '项目详情'" v-model="projectAddForm.name" v-trim :disabled="projectBackData.verifyStatus === 102?true:false" placeholder="请输入项目名称" />
            <span v-else>{{ projectAddForm.name | isExist }}</span>
          </div>
        </form-row>
        <form-row :label="'中天项目ID:'" :alt="'ztProjectId'" :need="projectTitle !== '项目详情'? true:false">
          <div slot="con">
            <el-input v-if="projectTitle !== '项目详情'" v-model="projectAddForm.ztProjectId" v-trim :disabled="projectBackData.verifyStatus === 102?true:false" placeholder="请输入中天项目ID" />
            <span v-else>{{ projectAddForm.ztProjectId | isExist }}</span>
          </div>
        </form-row>
        <form-row :label="'工程名称:'" :alt="'builderLicenseName'" :need="projectTitle !== '项目详情'? true:false">
          <div slot="con">
            <el-input v-if="projectTitle !== '项目详情'" v-model="projectAddForm.builderLicenseName" v-trim :disabled="projectBackData.verifyStatus === 102?true:false" placeholder="请输入工程名称" />
            <span v-else>{{ projectAddForm.builderLicenseName | isExist }}</span>
          </div>
        </form-row>
        <form-row :label="'施工许可证编号:'" :alt="'builderLicenseCode'" :need="projectTitle !== '项目详情'? true:false">
          <div slot="con">
            <el-input v-if="projectTitle !== '项目详情'" v-model="projectAddForm.builderLicenseCode" v-trim :disabled="projectBackData.verifyStatus === 102?true:false" placeholder="请输入施工许可证编号" />
            <span v-else>{{ projectAddForm.builderLicenseCode | isExist }}</span>
          </div>
        </form-row>
        <!-- <form-row :label="'识别设备:'" :alt="'equipmentBrandPlatform'" :need="projectTitle !== '项目详情'? true:false">
          <div slot="con"> -->
        <!-- <el-input
              v-if="projectTitle !== '项目详情'"
              v-model="projectAddForm.equipmentBrandPlatform"
              v-trim
              :disabled="projectBackData.verifyStatus === 102?true:false"
              placeholder="请输入设备编号"
            /> -->
        <!-- <el-select v-if="projectTitle !== '项目详情'" v-model="projectAddForm.equipmentBrandPlatform" filterable placeholder="请选择识别设备">
              <el-option v-for="(equI,k) in equipmentList" :key="k+'equipmentList'" :label="equI.intro" :value="equI.code" />
            </el-select>
            <span v-else>{{ projectAddForm.equipmentBrandPlatform | isExist }}</span>
          </div>
        </form-row> -->
        <form-row :label="'所属企业:'" :alt="'organizeId'" :need="projectTitle !== '项目详情'? true:false">
          <div slot="con">
            <el-select v-if="projectTitle !== '项目详情'" v-model="projectAddForm.organizeId" :disabled="projectBackData.verifyStatus === 102?true:false" placeholder="请选择所属企业">
              <el-option v-for="(orgId,k) in OrganizesList" :key="k+'organizeId'" :label="orgId.name" :value="orgId.id" />
            </el-select>
            <span v-else>{{ projectAddForm.organizeId | filterArrayField(OrganizesList,'organizeId','name') }}</span>
          </div>
        </form-row>
        <form-row :label="'项目状态:'" :alt="'status'" :need="projectTitle !== '项目详情'? true:false">
          <div slot="con">
            <el-select v-if="projectTitle !== '项目详情'" v-model="projectAddForm.status" :disabled="projectBackData.verifyStatus === 102?true:false" placeholder="请选择项目状态">
              <el-option v-for="(staI,k) in statusList" :key="k+'statusList'" :label="staI.intro" :value="staI.code" />
            </el-select>
            <span v-else>{{ projectAddForm.ProjectStatusIntro | isExist }}</span>
          </div>
        </form-row>
        <form-row :label="'项目区域:'" :alt="'areaId'">
          <div slot="con">
            <el-cascader v-show="projectTitle !== '项目详情'" ref="myCascader" v-model="projectAddForm.areaId" placeholder="请选择项目所在地区" :options="areaTypes" :props="areaProps" />
            <span v-show="projectTitle === '项目详情'">{{ areaParent | isExist }}</span>
          </div>
        </form-row>
        <form-row :label="'项目地址:'" :alt="'address'">
          <div slot="con">
            <el-col :span="16">
              <el-form-item :prop="'address'" style="min-height: 30px">
                <el-input v-model="projectAddForm.address" :disabled="true" :placeholder="'请输入项目地址'" />
              </el-form-item>
            </el-col>
            <el-col v-if="projectTitle !== '项目详情'" :span="4">
              <el-button type="primary" class="ml10" @click="addAddress">选择位置</el-button>
            </el-col>

          </div>
        </form-row>
        <form-row :label="'工程类型:'" :alt="'engineerType'" :need="projectTitle !== '项目详情'? true:false">
          <div slot="con">
            <el-select v-if="projectTitle !== '项目详情'" v-model="projectAddForm.engineerType" :disabled="projectBackData.verifyStatus === 102?true:false" placeholder="请选择工程类型">
              <el-option v-for="(proI,k) in projectTypeList" :key="k+'projectTypeList'" :label="proI.intro" :value="proI.code" />
            </el-select>
            <span v-else>{{ projectAddForm.EngineerTypeIntro | isExist }}</span>

          </div>
        </form-row>
        <form-row :label="'建筑用途:'" :alt="'purposeType'">
          <div slot="con">
            <el-select v-if="projectTitle !== '项目详情'" v-model="projectAddForm.purposeType" placeholder="请选择建筑用途">
              <el-option v-for="(arcI,k) in architecturePro" :key="k+'architecturePro'" :label="arcI.intro" :value="arcI.code" />
            </el-select>
            <span v-else>{{ projectAddForm.PurposeTypeIntro | isExist }}</span>
          </div>
        </form-row>
        <form-row :label="'建筑面积:'" :alt="'buildingArea'">
          <div slot="con">
            <el-input v-if="projectTitle !== '项目详情'" v-model="projectAddForm.buildingArea" v-trim placeholder="请输入建筑面积" />
            <span v-else>{{ projectAddForm.buildingArea | isExist }}</span>
          </div>
        </form-row>
        <form-row :label="'项目负责人:'" :alt="'personName'" :need="projectTitle !== '项目详情'? true:false">
          <div slot="con">
            <el-input v-if="projectTitle !== '项目详情'" v-model="projectAddForm.personName" v-trim :disabled="projectBackData.verifyStatus === 102?true:false" placeholder="请输入项目负责人" />
            <span v-else>{{ projectAddForm.personName | isExist }}</span>
          </div>
        </form-row>
        <form-row :label="'负责人手机号:'" :alt="'personPhone'" :need="projectTitle !== '项目详情'? true:false">
          <div slot="con">
            <el-input v-if="projectTitle !== '项目详情'" v-model="projectAddForm.personPhone" maxlength="11" :disabled="projectBackData.verifyStatus === 102?true:false" placeholder="请输入负责人手机号" @keyup.native="projectAddForm.personPhone=figure(projectAddForm.personPhone)" />
            <span v-else>{{ projectAddForm.personPhone | isExist }}</span>
          </div>
        </form-row>
        <form-row :label="'开工日期:'" :alt="'startTime'">
          <div slot="con">
            <el-date-picker
              v-if="projectTitle !== '项目详情'"
              v-model="projectAddForm.startTime"
              type="date"
              placeholder="请选择开工日期"
              value-format="timestamp"
            />
            <span v-else>{{ projectAddForm.startTime | parseTime('{y}-{m}-{d}') }}</span>
          </div>
        </form-row>
        <form-row :label="'计划竣工日期:'" :alt="'endTime'">
          <div slot="con">
            <el-date-picker v-if="projectTitle !== '项目详情'" v-model="projectAddForm.endTime" :picker-options="endTimeOptions" type="date" placeholder="请选择计划竣工日期" value-format="timestamp" />
            <span v-else>{{ projectAddForm.endTime | parseTime('{y}-{m}-{d}') }}</span>
          </div>
        </form-row>
        <form-row :label="'实名制APPID:'" :alt="'appId'" :need="projectTitle !== '项目详情'? true:false">
          <div slot="con">
            <el-input v-if="projectTitle !== '项目详情'" v-model="projectAddForm.appId" v-trim :disabled="projectBackData.verifyStatus === 102?true:false" placeholder="请输入实名制APPID" />
            <span v-else>{{ projectAddForm.appId | isExist }}</span>
          </div>
        </form-row>
        <form-row :label="'实名制密钥:'" :alt="'appSecret'" :need="projectTitle !== '项目详情'? true:false">
          <div slot="con">
            <el-input v-if="projectTitle !== '项目详情'" v-model="projectAddForm.appSecret" v-trim :disabled="projectBackData.verifyStatus === 102?true:false" placeholder="请输入实名制密钥" />
            <span v-else>{{ projectAddForm.appSecret | isExist }}</span>
          </div>
        </form-row>
        <form-row :label="'上报平台:'" :alt="'platform'" :need="projectTitle !== '项目详情'? true:false">
          <div slot="con">
            <el-select v-if="projectTitle !== '项目详情'" v-model="projectAddForm.platform" :disabled="projectBackData.verifyStatus === 102?true:false" placeholder="请选择上报平台">
              <el-option v-for="(platI,k) in platformList" :key="k+'platformTwo'" :label="platI.intro" :value="platI.code" />
            </el-select>
            <span v-else>{{ projectAddForm.platform | isExist }}</span>
          </div>
        </form-row>
        <form-row :label="'app打卡:'" :alt="'appSign'">
          <div slot="con">
            <el-radio-group v-if="projectTitle !== '项目详情'" v-model="projectAddForm.appSign">
              <el-radio :label="1">启用</el-radio>
              <el-radio :label="0">关闭</el-radio>
            </el-radio-group>
          </div>
        </form-row>
        <form-row :label="'项目数据编辑:'" :alt="'edit'">
          <div slot="con">
            <el-radio-group v-if="projectTitle !== '项目详情'" v-model="projectAddForm.edit">
              <el-radio :label="101">支持</el-radio>
              <el-radio :label="102">不支持</el-radio>
            </el-radio-group>
          </div>
        </form-row>
        <form-row :label="'参建单位:'" :alt="'labourIds'">
          <div slot="con">
            <el-select v-if="projectTitle !== '项目详情'" v-model="projectAddForm.labourIds" multiple placeholder="请选择参建单位">
              <el-option v-for="(labI,k) in labourList" :key="k+'labourList'" ref="selectPar" :label="labI.corpName" :value="labI.labourId" :disabled="labI.disabled" />
            </el-select>
            <span v-else>{{ projectAddForm.labourIds | filterArrayField(labourList,'labourId','corpName',true) }}</span>

          </div>
        </form-row>
        <form-row :label="'项目描述:'" :alt="'intro'">
          <div slot="con">
            <el-input v-if="projectTitle !== '项目详情'" v-model="projectAddForm.intro" :placeholder="'请输入项目描述'" />
            <span v-else>{{ projectAddForm.intro | isExist }}</span>

          </div>
        </form-row>
      </el-form>
      <span v-if="projectTitle !== '项目详情'" slot="footer" class="dialog-footer">
        <el-button size="small" @click="projectShow=false">取消</el-button>
        <el-button type="primary" size="small" :loading="butDis" @click="saveAddProject">保存</el-button>
      </span>
    </el-dialog>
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
import { getArea, commonOrganizes, commonLabours } from '@/api/config'
import MapComponents from '@/components/MapComponents'
import { isvalidatePhone, figure } from '@/utils/validate'
import { projectAdd, projectEdit, projectInfo } from '@/api/projectInfo'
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
      projectInfoForm: {
        name: '',
        platform: '',
        organizeId: '',
        verifyStatus: ''
      },
      projectAddFormRules: {
        name: {
          required: true,
          trigger: 'blur',
          message: '请输入项目名称'
        },
        builderLicenseName: {
          required: true,
          trigger: 'blur',
          message: '请输入工程名称'
        },
        builderLicenseCode: {
          required: true,
          trigger: 'blur',
          message: '请输入施工许可证编号'
        },
        organizeId: [{
          required: true,
          trigger: 'change',
          message: '请选择所属企业'
        }],
        status: [{
          required: true,
          trigger: 'change',
          message: '请选择项目状态'
        }],
        engineerType: [{
          required: true,
          trigger: 'change',
          message: '请选择工程类型'
        }],
        personName: {
          required: true,
          trigger: 'blur',
          message: '请输入项目负责人'
        },
        personPhone: {
          required: true,
          trigger: 'blur',
          validator: validatePhone
        },
        appId: {
          required: true,
          trigger: 'blur',
          message: '请输入实名制APPID'
        },
        appSecret: {
          required: true,
          trigger: 'blur',
          message: '请输入实名制密钥'
        },
        platform: {
          required: true,
          trigger: 'change',
          message: '请选择上报平台'
        },
        ztProjectId: {
          required: true,
          trigger: 'blur',
          message: '请输入中天项目ID'
        }
        // equipmentBrandPlatform: {
        //   required: true,
        //   trigger: 'change',
        //   message: '请选择设备品牌'
        // }
        // labourIds: {
        //   required: true,
        //   trigger: 'change',
        //   message: '请选择参建单位'
        // }
      },
      figure,
      projectAddForm: {
        longitude: '',
        ztProjectId: '',
        latitude: '',
        address: '',
        name: '',
        builderLicenseName: '',
        builderLicenseCode: '',
        organizeId: '',
        status: '',
        engineerType: '',
        purposeType: '',
        buildingArea: '',
        personName: '',
        personPhone: '',
        startTime: '',
        endTime: '',
        appId: '',
        edit: 101,
        appSecret: '',
        platform: '',
        labourIds: [],
        intro: '',
        appSign: 0
        // equipmentBrandPlatform: ''
      },
      mapShow: false,
      mapTitle: '',
      butDis: false,
      projectShow: false,
      projectBackData: {},
      projectTitle: '添加项目',
      platformList: [], // 上报平台下拉
      OrganizesList: [], // 企业下拉
      verificationList: [], // 核验下拉
      statusList: [], // 项目状态下拉
      projectTypeList: [], // 工程类型下拉
      architecturePro: [], // 建筑用途下拉
      labourList: [], // 参建单位下拉
      areaProps: {
        value: 'id',
        label: 'name',
        children: 'children'
      },
      areaTypes: [],
      position: {},
      areaParent: '', // 地区扩展
      equipmentList: [],
      // startTimeOptions: {
      //   disabledDate: (time) => {
      //     console.log(this.projectAddForm.endTime)
      //     return time.getTime() >= (this.projectAddForm.endTime || new Date().getTime())
      //   }
      // },
      endTimeOptions: {
        disabledDate: (time) => {
          return time.getTime() <= this.projectAddForm.startTime
        }
      }
    }
  },
  mounted() {
    this._commonLabours()
    this._getArea()
    this.selectStartGet()
    this._commonOrganizes()
  },
  methods: {
    pushReport(row) {
      let title
      let pushReport
      if (row.pushReport === 1) {
        title = '是否要关闭实名制上报？'
        pushReport = 0
      } else {
        title = '是否要开启实名制上报？'
        pushReport = 1
      }
      this.$confirm(title, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消'
      }).then(async() => {
        const postData = {
          ...row,
          areaId: row.areaParentIds,
          labourIds: row.labourIds || [],
          pushReport: pushReport
        }
        const data = await projectEdit(postData)
        if (data.code === 20000) {
          this.$message.success('操作成功')
          this.$refs.table.fetchData()
        }
      }).catch(() => { return })
    },
    checkQRCode(row) {
      this.$router.push({
        path: '/systemManage/projectInfo/QrCode',
        query: {
          projectId: row.projectId
        }
      })
    },
    async _getArea() {
      const data = await getArea()
      if (data.code === 20000) {
        const area = this.$fn.filterArea(data.data.children)
        this.areaTypes = area
      }
    },
    async _commonOrganizes() { // 企业查询
      const data = await commonOrganizes()
      if (data.code === 20000) {
        this.OrganizesList = data.data.array
      }
    },
    async details(row, val) {
      this._commonOrganizes()
      const postData = {
        projectId: row.projectId
      }
      const data = await projectInfo(postData)
      if (data.code === 20000) {
        this.projectShow = true
        if (val === 'details') {
          this.projectTitle = '项目详情'
          this.projectAddForm = data.data
          this.projectAddForm.verifyStatus = 102
          this.$nextTick(() => {
            if (data.data.areaParentIds) { // 有选择地址时
              this.projectAddForm.areaId = data.data.areaParentIds
            } else {
              this.areaParent = ''
            }
          })
        }
        if (val === 'edit') {
          this.projectBackData = data.data
          this.projectTitle = '编辑项目'
          this.$fn.setVal(this.projectAddForm, data.data)
          this.projectAddForm.projectId = data.data.projectId
          this.projectAddForm.areaId = data.data.areaParentIds
          this._commonLabours()
        }
      }
    },
    saveAddProject() {
      this.$refs.projectAddForm.validate(async(valid) => {
        if (valid) {
          const postData = this.$fn.deepClone(this.projectAddForm)
          if (postData.areaId && postData.areaId.length > 0) {
            postData.areaId = postData.areaId[postData.areaId.length - 1]
          }
          let data
          if (this.projectTitle === '添加项目') {
            data = await projectAdd(postData)
            if (data.code === 20000) {
              this.successMess('添加成功')
              this.reload()
            }
          }
          if (this.projectTitle === '编辑项目') {
            data = await projectEdit(postData)
            if (data.code === 20000) {
              this.successMess('编辑成功')
              this.reload()
            } else {
              this.butDis = false
            }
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
      this.projectShow = false
      if (val === '添加成功') {
        this.search()
      } else {
        this.pageReset()
      }
    },
    selectStartGet() {
      const dataList = [109, 118, 107, 104, 108, 122] // 109 实名制平台 111核验状态 107 项目状态 104 工程类型 108 建筑用途  122 设备品牌
      Object.keys(dataList).forEach(async(item) => {
        const data = await this.$fn._commonEnums(dataList[item])
        if (dataList[item] === 109) {
          this.platformList = data
        }
        if (dataList[item] === 118) {
          this.verificationList = data
        }
        if (dataList[item] === 107) {
          this.statusList = data
        }
        if (dataList[item] === 104) {
          this.projectTypeList = data
        }
        if (dataList[item] === 108) {
          this.architecturePro = data
        }
        if (dataList[item] === 122) {
          this.equipmentList = data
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
    async _commonLabours() { // 参见单位列表
      const data = await commonLabours()
      if (this.projectBackData.verifyStatus === 102) { // 核验成功后的参建单位不可编辑 加disable
        data.data.array.map(item => {
          if (this.projectBackData.labourIds.includes(item.labourId)) {
            item.disabled = true
          }
        })
      }
      this.labourList = data.data.array
    },
    addProject() {
      this.$fn.resetVal(this.projectAddForm)
      this.projectAddForm.appSign = 0
      this.projectAddForm.edit = 101
      this.projectTitle = '添加项目'
      this.projectBackData = {}
      this.projectShow = true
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
.projectInfo {
}
</style>
