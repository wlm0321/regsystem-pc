<template>
  <div class="participating">
    <el-row>
      <el-form ref="participatingForm" :inline="true" :model="participatingForm" :class="{'transitFont':transitPlatform}">
        <el-form-item :label="transitPlatform?'公司名称':'劳务公司名称'" prop="corpName">
          <el-input v-model="participatingForm.corpName" class="w170" :placeholder="transitPlatform?'请输入公司名称':'请输入劳务公司名称'" />
        </el-form-item>
        <el-form-item :label="transitPlatform?'公司类型':'劳务公司类型'" prop="corpType">
          <el-select v-model="participatingForm.corpType" class="w170" :placeholder="transitPlatform?'请选择公司类型':'请选择劳务公司类型'">
            <el-option v-for="(plaI,k) in participatingList" :key="k+'participatingList'" :label="plaI.intro" :value="plaI.code" />
          </el-select>
        </el-form-item>
        <el-form-item v-if="platform===101" label="上报状态" prop="recordStatus">
          <el-select v-model="participatingForm.recordStatus" class="w170" placeholder="请选择上报状态">
            <el-option v-for="(appI,k) in appearStatus" :key="k+'workerType'" :label="appI.intro" :value="appI.code" />
          </el-select>
        </el-form-item>
        <el-form-item label-width="40px">
          <el-button type="primary" size="small" class=" but-search but" @click="search">
            <svg-icon icon-class="sousuo" class="mr5 " font-size="16px" />查询
          </el-button>
          <el-button size="small" class=" but-reset but" @click="reset('participatingForm')">
            <svg-icon icon-class="reset" class="mr5" font-size="16px" />重置
          </el-button>
          <el-button v-if="userInfo.username==='admin'" type="primary" size="small" class=" but-search but" @click="lookArchive">
            查看归档
          </el-button>
        </el-form-item>
      </el-form>
    </el-row>
    <el-row>
      <div class="dis-flex-bet">
        <div class="text-l">
          <el-button type="primary" class=" but-search but " size="small" @click="addAarticipating">
            <svg-icon icon-class="tianjia1" font-size="16px" class="mr5" />
            新增
          </el-button>
          <!-- <el-button type="primary" class=" but-search but" size="small" @click="dataAppear">
            数据上报
          </el-button> -->
        </div>
        <div class="text-r" />
      </div>

    </el-row>
    <table-list ref="table" class="mt10" api="/api/home/user/labour/list" :page-size="20" :search-param="participatingForm" :keep-alive="true" :project-id="true" @section-change="handleSelectionChange">
      <el-table-column type="selection" width="55" :selectable="checkboxSelect" />
      <el-table-column :label="transitPlatform?'公司名称':'劳务公司名称'">
        <template slot-scope="scope">
          <span class="no-warp">{{ scope.row.corpName }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="transitPlatform?'公司类型':'劳务公司类型'">
        <template slot-scope="scope">
          {{ scope.row.corpTypeIntro }}
        </template>
      </el-table-column>
      <el-table-column :label="transitPlatform?'公司联系人':'负责人'">
        <template slot-scope="scope">
          {{ scope.row.username }}
        </template>
      </el-table-column>
      <el-table-column :label="transitPlatform?'联系方式':'手机号'">
        <template slot-scope="scope">
          {{ scope.row.phone }}
        </template>
      </el-table-column>
      <el-table-column v-if="platform===101" :label="'实名制上报状态'">
        <template slot-scope="scope">
          {{ scope.row.ReportRecordStatusIntro }}
        </template>
      </el-table-column>
      <!-- 还没对 -->
      <el-table-column :label="'在册人数'" width="80">
        <template slot-scope="scope">
          <el-button type="primary" size="small" class="side-but but" @click="staffCheck(scope.row,'staff')"><span class="unit_staffNumber">{{ scope.row.staffNumber }}</span></el-button>
        </template>
      </el-table-column>
      <el-table-column :label="'班组数'" width="80">
        <template slot-scope="scope">
          <!-- @click="staffCheck(scope.row,'team')" -->
          <el-button type="primary" size="small" class="side-but but"><span class="">{{ scope.row.teamNumber }}</span></el-button>
        </template>
      </el-table-column>
      <el-table-column :label="'操作'" width="120">
        <template slot-scope="scope">
          <div class="just_warp">
            <span v-if="navBarProjectList.edit===101" class="opr-btn btn-edit" :class="{poiNone:scope.row.dataStatus === 102?true:false}" @click="edit(scope.row)">编辑</span>
            <span v-if="platform===101" class="opr-btn btn-edit" :class="{poiNone:scope.row.recordStatus === 102 || scope.row.recordStatus === 104?true:false}" @click="dataAppear(scope.row)">数据上报</span>
            <span v-if="userInfo.username==='admin'" class="opr-btn btn-edit " @click="pigeonhole(scope.row)"> {{ scope.row.dataStatus===102?'回档':'归档' }}</span>
          </div>
        </template>
      </el-table-column>
    </table-list>
    <el-dialog v-if="participatingShow" width="55%" :title="participatingTitle" :close-on-click-modal="true" :visible.sync="participatingShow" style="height:1080px" class="trans_origin trans_tionEi">
      <el-form ref="participatingAddForm" :model="participatingAddForm" :rules="participatingAddFormRules">
        <el-row>
          <el-col :span="12">
            <form-row :offset="1" :label-span="9" :con-span="11" :label="transitPlatform?'公司名称':'劳务公司名称'" :alt="'corpName'" :need="(participatingTitle !== '劳务公司详情' && participatingAddFormRules['corpName'].required)? true:false">
              <div slot="con">
                <el-input v-if="participatingTitle !== '劳务公司详情'" v-model="participatingAddForm.corpName" v-trim :placeholder="transitPlatform?'请输入公司名称':'请输入劳务公司名称'" />
                <span v-else>{{ participatingAddForm.corpName | isExist }}</span>
              </div>
            </form-row>
          </el-col>
          <el-col :span="12">
            <form-row :offset="1" :label-span="9" :con-span="11" :label="transitPlatform?'公司类型':'劳务公司类型'" :alt="'corpType'" :need="(participatingTitle !== '劳务公司详情' && participatingAddFormRules['corpType'].required)? true:false">
              <div slot="con">
                <el-select v-if="participatingTitle !== '劳务公司详情'" v-model="participatingAddForm.corpType" :placeholder="transitPlatform?'请选择公司类型':'请选择劳务公司类型'">
                  <el-option v-for="(parI,k) in participatingList" :key="k+'participatingListTwo'" :label="parI.intro" :value="parI.code" />
                </el-select>
                <span v-else>{{ participatingAddForm.corpType | isExist }}</span>
              </div>
            </form-row>
          </el-col>
          <el-col :span="12">
            <form-row :offset="1" :label-span="9" :con-span="11" :label="transitPlatform?'公司信用代码':'劳务公司信用代码'" :alt="'corpCode'" :need="(participatingTitle !== '劳务公司详情' && participatingAddFormRules['corpCode'][0].required)? true:false">
              <div slot="con">
                <el-input v-if="participatingTitle !== '劳务公司详情'" v-model="participatingAddForm.corpCode" v-Alphabet maxlength="18" :placeholder="transitPlatform?'请输入公司统一信用代码':'请输入劳务公司统一信用代码'" />
                <span v-else>{{ participatingAddForm.corpCode | isExist }}</span>
              </div>
            </form-row>
          </el-col>
          <el-col :span="12">
            <form-row :offset="1" :label-span="9" :con-span="11" :label="'注册日期:'" :alt="'registerTime'" :need="(participatingTitle !== '劳务公司详情' && participatingAddFormRules['registerTime'].required)? true:false">
              <div slot="con">
                <el-date-picker v-if="participatingTitle !== '培训详情'" v-model="participatingAddForm.registerTime" type="date" value-format="timestamp" placeholder="请选择注册日期" />
                <span v-else>{{ participatingAddForm.registerTime | parseTime('{y}-{m}-{d}') }}</span>
              </div>
            </form-row>
          </el-col>
          <el-col :span="12">
            <form-row :offset="1" :label-span="9" :con-span="11" :label="transitPlatform?'公司注册地':'劳务公司注册地'" :alt="'areaId'" :need="(participatingTitle !== '劳务公司详情' && participatingAddFormRules['areaId'].required)? true:false">
              <div slot="con">
                <el-cascader v-show="participatingTitle !== '劳务公司详情'" ref="myCascader" v-model="participatingAddForm.areaId" :placeholder="transitPlatform?'请选择公司注册地':'请选择劳务公司注册地'" :options="areaTypes" :props="areaProps" />
                <span v-show="participatingTitle === '劳务公司详情'">{{ areaParent | isExist }}</span>
              </div>
            </form-row>
          </el-col>
          <el-col :span="12">
            <form-row :offset="1" :label-span="9" :con-span="11" :label="'注册资本'" :alt="'registerCapital'" :need="(participatingTitle !== '劳务公司详情' && participatingAddFormRules['registerCapital'].required)? true:false">
              <div slot="con">
                <el-input v-if="participatingTitle !== '劳务公司详情'" v-model="participatingAddForm.registerCapital" :placeholder="'请输入注册资本'" @keyup.native="participatingAddForm.registerCapital=NumberCheck(participatingAddForm.registerCapital)">
                  <span slot="suffix">万元</span>
                </el-input>
                <span v-else>{{ participatingAddForm.registerCapital | isExist }}</span>
              </div>
            </form-row>
          </el-col>
          <el-col :span="12">
            <form-row :offset="1" :label-span="9" :con-span="11" :label="transitPlatform?'公司联系人':'负责人:'" :alt="'username'" :need="(participatingTitle !== '劳务公司详情' && participatingAddFormRules['username'].required)? true:false">
              <div slot="con">
                <el-input v-if="participatingTitle !== '劳务公司详情'" v-model="participatingAddForm.username" v-trim :placeholder="transitPlatform?'请输入公司联系人':'请输入负责人'" />
                <span v-else>{{ participatingAddForm.username | isExist }}</span>
                <!-- <p v-if="!transitPlatform" class="unit_hint">注: 负责人为该劳务公司的经济责任人。</p> -->
              </div>
            </form-row>
          </el-col>
          <el-col :span="12">
            <form-row :offset="1" :label-span="9" :con-span="11" :label="transitPlatform?'公司联系方式':'负责人手机号:'" :alt="'phone'" :need="(participatingTitle !== '劳务公司详情' && participatingAddFormRules['phone'][0].required)? true:false">
              <div slot="con">
                <el-input v-if="participatingTitle !== '劳务公司详情'" v-model="participatingAddForm.phone" maxlength="11" :placeholder="transitPlatform?'请输入联系方式':'请输入手机号'" @keyup.native="participatingAddForm.phone=figure(participatingAddForm.phone)" />
                <span v-else>{{ participatingAddForm.phone | isExist }}</span>
              </div>
            </form-row>
          </el-col>
          <el-col :span="12">
            <form-row :offset="1" :label-span="9" :con-span="11" :label="'法人姓名'" :alt="'legalPerson'" :need="(participatingTitle !== '劳务公司详情' && participatingAddFormRules['legalPerson'].required)? true:false">
              <div slot="con">
                <el-input v-if="participatingTitle !== '劳务公司详情'" v-model="participatingAddForm.legalPerson" v-trim :placeholder="'请输入法人姓名'" />
                <span v-else>{{ participatingAddForm.legalPerson | isExist }}</span>
              </div>
            </form-row>
          </el-col>
          <el-col :span="12">
            <form-row :offset="1" :label-span="9" :con-span="11" :label="'法人联系电话'" :alt="'legalPersonPhone'" :need="(participatingTitle !== '劳务公司详情' && participatingAddFormRules['legalPersonPhone'][0].required)? true:false">
              <div slot="con">
                <el-input v-if="participatingTitle !== '劳务公司详情'" v-model="participatingAddForm.legalPersonPhone" maxlength="11" :placeholder="'请输入法人联系方式'" @keyup.native="participatingAddForm.legalPersonPhone=figure(participatingAddForm.legalPersonPhone)" />
                <span v-else>{{ participatingAddForm.legalPersonPhone | isExist }}</span>
              </div>
            </form-row>
          </el-col>
          <el-col :span="12">
            <form-row :offset="1" :label-span="9" :con-span="11" :label="'办公电话'" :alt="'officPhone'" maxlength="20" :need="(participatingTitle !== '劳务公司详情' && participatingAddFormRules['officPhone'][0].required)? true:false">
              <div slot="con">
                <el-input v-if="participatingTitle !== '劳务公司详情'" v-model="participatingAddForm.officPhone" :placeholder="'请输入办公电话'" @keyup.native="participatingAddForm.officPhone=figure(participatingAddForm.officPhone)" />
                <span v-else>{{ participatingAddForm.officPhone | isExist }}</span>
              </div>
            </form-row>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <form-row :offset="1" :label-span="9" :con-span="11" :label="'实收资本'" :alt="'realyCapital'" :need="(participatingTitle !== '劳务公司详情' && participatingAddFormRules['realyCapital'].required)? true:false">
              <div slot="con">
                <el-input v-if="participatingTitle !== '劳务公司详情'" v-model="participatingAddForm.realyCapital" :placeholder="'请输入实收资本'" @keyup.native="participatingAddForm.realyCapital=NumberCheck(participatingAddForm.realyCapital)">
                  <span slot="suffix">万元</span>
                </el-input>
                <span v-else>{{ participatingAddForm.realyCapital | isExist }}</span>
              </div>
            </form-row>
          </el-col>
          <el-col :span="12">
            <form-row :offset="1" :label-span="9" :con-span="11" :label="'保证金'" :alt="'desposit'" :need="(participatingTitle !== '劳务公司详情' && participatingAddFormRules['desposit'].required)? true:false">
              <div slot="con">
                <el-input v-if="participatingTitle !== '劳务公司详情'" v-model="participatingAddForm.desposit" :placeholder="'请输入保证金'" @keyup.native="participatingAddForm.desposit=NumberCheck(participatingAddForm.desposit)">
                  <span slot="suffix">万元</span>
                </el-input>
                <span v-else>{{ participatingAddForm.desposit | isExist }}</span>
              </div>
            </form-row>
          </el-col>
          <el-col :span="12">
            <form-row :offset="1" :label-span="9" :con-span="11" :label="'劳资管理员'" :alt="'laborLeader'" :need="(participatingTitle !== '劳务公司详情' && participatingAddFormRules['laborLeader'].required)? true:false">
              <div slot="con">
                <el-input v-if="participatingTitle !== '劳务公司详情'" v-model="participatingAddForm.laborLeader" :placeholder="'请输入劳资管理员'" />
                <span v-else>{{ participatingAddForm.laborLeader | isExist }}</span>
              </div>
            </form-row>
          </el-col>
          <el-col :span="12">
            <form-row :offset="1" :label-span="9" :con-span="11" :label="'管理员联系方式'" :alt="'laborLeaderPhone'" :need="(participatingTitle !== '劳务公司详情' && participatingAddFormRules['laborLeaderPhone'][0].required)? true:false">
              <div slot="con">
                <el-input v-if="participatingTitle !== '劳务公司详情'" v-model="participatingAddForm.laborLeaderPhone" maxlength="11" :placeholder="'请输入管理员联系方式'" @keyup.native="participatingAddForm.laborLeaderPhone=figure(participatingAddForm.laborLeaderPhone)" />
                <span v-else>{{ participatingAddForm.laborLeaderPhone | isExist }}</span>
              </div>
            </form-row>
          </el-col>
        </el-row>
      </el-form>
      <span v-if="participatingTitle !== '劳务公司详情'" slot="footer" class="dialog-footer">
        <el-button size="small" @click="participatingShow=false">取消</el-button>
        <el-button type="primary" size="small" :loading="butDis" @click="saveAddParticipating">保存</el-button>
      </span>
    </el-dialog>
    <el-dialog v-if="staffListShow" width="27%" :title="staffTitle" style="height:1080px" class="trans_origin trans_tionEi" :close-on-click-modal="true" :visible.sync="staffListShow">
      <table-list v-if="staffTitle==='人员列表'" ref="table" style="padding: 0 20px" class="mt10" api="/api/home/user/staff/list" :search-param="staffForm" :project-id="true">
        <el-table-column :label="'姓名'">
          <template slot-scope="scopeStaff">
            {{ scopeStaff.row.name }}
          </template>
        </el-table-column>
        <el-table-column :label="'手机号'">
          <template slot-scope="scopeStaff">
            {{ scopeStaff.row.phone }}
          </template>
        </el-table-column>
      </table-list>
    </el-dialog>
    <el-dialog-sip :dialog-show="checkArchiveShow" :dialog-title="checkArchiveTitle" :dialog-width="'25%'" @dialogShowChange="dialogShowChange">
      <div slot="main">
        <table-list v-if="checkArchiveShow" ref="checkArchiveTable" style="padding: 0 20px" class="mt10" api="/api/home/user/labour/list" :search-param="ArchiveForm" :project-id="true">
          <el-table-column :label="'归档公司'">
            <template slot-scope="scopeStaff">
              {{ scopeStaff.row.corpName }}
            </template>
          </el-table-column>
          <el-table-column :label="'公司类型'">
            <template slot-scope="scope">
              {{ scope.row.corpTypeIntro }}
            </template>
          </el-table-column>
          <el-table-column :label="'归档时间'">
            <template slot-scope="scope">
              {{ scope.row.abandonedTime | parseTime('{y}-{m}-{d} {h}:{i}') }}
            </template>
          </el-table-column>
        </table-list>
      </div>
    </el-dialog-sip>
  </div>
</template>
<script>
import { labourReport } from '@/api/participating'
import { mapGetters } from 'vuex'
import { getArea, realNamePlatformFiled } from '@/api/config'
import { isvalidatePhone, figure, NumberCheck } from '@/utils/validate'
import { labourAdd, labourEdit, labourInfo, labourStatus } from '@/api/participating'
export default {
  data() {
    const validatePhone = (rule, value, callback) => {
      if (!isvalidatePhone(this.participatingAddForm.phone) && this.participatingAddFormRules['phone'][0].required) {
        callback(new Error('请输入正确的手机号'))
      } else {
        callback()
      }
    }
    const validateOfficPhone = (rule, value, callback) => {
      console.log(this.participatingAddFormRules['officPhone'][0].required)
      if (this.participatingAddFormRules['officPhone'][0].required && !this.participatingAddForm.officPhone) {
        callback(new Error('请输入正确的手机号'))
      } else {
        callback()
      }
    }
    const validateLaborLeaderPhone = (rule, value, callback) => {
      if (!isvalidatePhone(this.participatingAddForm.laborLeaderPhone) && this.participatingAddFormRules['laborLeaderPhone'][0].required) {
        callback(new Error('请输入正确的手机号'))
      } else {
        callback()
      }
    }
    const validatePersonPhone = (rule, value, callback) => {
      if (!isvalidatePhone(this.participatingAddForm.legalPersonPhone) && this.participatingAddFormRules['legalPersonPhone'][0].required) {
        callback(new Error('请输入正确的手机号'))
      } else {
        callback()
      }
    }

    return {
      NumberCheck,
      transitPlatform: this.transitPlatform,
      participatingForm: {
        corpType: '',
        corpName: '',
        recordStatus: '',
        dataStatus: 101
      },
      ArchiveForm: { // 查看归档
        dataStatus: 102
      },
      participatingAddForm: {
        corpName: '',
        corpCode: '',
        corpType: '',
        areaId: '',
        username: '',
        phone: '',
        legalPerson: '',
        legalPersonPhone: '',
        registerCapital: '',
        realyCapital: '',
        registerTime: '',
        officPhone: '',
        desposit: '',
        laborLeader: '',
        laborLeaderPhone: ''
      },
      participatingAddFormRules: {
        corpName: {
          required: false,
          trigger: 'blur',
          message: this.transitPlatform ? '请输入公司名称' : '请输入劳务公司名称'
        },
        corpCode: [{
          required: false,
          trigger: 'blur',
          message: this.transitPlatform ? '请输入公司统一信用代码' : '请输入劳务公司统一信用代码'
        }, {
          min: 18,
          message: '请输入18位劳务公司统一信用代码',
          max: 18
        }],
        corpType: {
          required: false,
          trigger: 'blur',
          message: this.transitPlatform ? '请选择公司类型' : '请选择劳务公司类型'
        },
        username: {
          required: false,
          trigger: 'blur',
          message: this.transitPlatform ? '请输入公司联系人' : '请输入负责人'
        },
        areaId: {
          required: false,
          trigger: 'change',
          message: this.transitPlatform ? '请选择公司注册地' : '请选择劳务公司注册地'
        },
        phone: [{
          required: false,
          trigger: 'blur',
          validator: validatePhone
        }, {
          min: 11,
          message: '请输入正确的手机号',
          max: 11
        }],
        officPhone: [{
          required: false,
          trigger: 'blur',
          validator: validateOfficPhone
        }],
        laborLeaderPhone: [{
          required: false,
          trigger: 'blur',
          validator: validateLaborLeaderPhone
        }, {
          min: 11,
          message: '请输入正确的手机号',
          max: 11
        }],
        legalPerson: {
          required: false,
          trigger: 'blur',
          message: '请输入法人姓名'
        },
        legalPersonPhone: [{
          required: false,
          trigger: 'blur',
          validator: validatePersonPhone
        }, {
          min: 11,
          message: '请输入正确的手机号',
          max: 11
        }],
        registerCapital: {
          required: false,
          trigger: 'blur',
          message: '请输入注册资本'
        },
        realyCapital: {
          required: false,
          trigger: 'blur',
          message: '请输入实收资本'
        },
        registerTime: {
          required: false,
          trigger: 'change',
          message: '请选择注册日期'
        },
        desposit: {
          required: false,
          trigger: 'blur',
          message: '请输入保证金'
        },
        laborLeader: {
          required: false,
          trigger: 'blur',
          message: '请输入劳资管理员'
        }
      },
      areaProps: {
        value: 'id',
        label: 'name',
        children: 'children'
      },
      figure,
      appearStatus: [],
      areaTypes: [],
      butDis: false,
      participatingTitle: '添加劳务公司',
      participatingShow: false,
      participatingList: [],
      multipleSelection: [],
      transScale: 1,
      staffForm: {
        projectId: this.projectId,
        staffStatus: null,
        labourId: ''
      },
      staffTitle: '',
      staffListShow: false,
      areaParent: '', // 地区扩展
      checkArchiveShow: false, // 归档状态
      checkArchiveTitle: '查看归档'
    }
  },
  computed: {
    ...mapGetters([
      'projectId',
      'platform',
      'navBarProjectList',
      'userInfo'
    ])
  },
  mounted() {
    // console.log(this.userInfo)
    this._realNamePlatformFiled()
    this.selectStartGet()
    this._getArea()
    this.init()
  },
  methods: {
    lookArchive() {
      this.checkArchiveShow = true
    },
    dialogShowChange(val) {
      this.checkArchiveShow = val
    },
    async staffCheck(row, str) {
      if (str === 'staff') {
        // this.staffForm.teamId = row.teamId
        this.staffForm.staffStatus = 101
        this.staffForm.labourId = row.labourId
        this.staffTitle = '人员列表'
      } else if (str === 'team') {
        // this.staffForm.labourId = row.labourId
        // this.staffForm.staffStatus = null
        // this.staffTitle = '班组列表'
      }
      this.staffListShow = true
    },
    _realNamePlatformFiled() {
      const typeList = [104] //     104:参建单位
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
          if (Object.prototype.toString.call(this.participatingAddFormRules[filedNameList[pl]]) === '[object Object]') {
            this.participatingAddFormRules[filedNameList[pl]].required = true
          } else if (Object.prototype.toString.call(this.participatingAddFormRules[filedNameList[pl]]) === '[object Array]') {
            this.participatingAddFormRules[filedNameList[pl]][0].required = true
          }
        })
      })
    },
    addAarticipating() {
      if (!this.platform) {
        this.$message.warning('请联系中天智晗方进行相关配置')
        return false
      }
      this.$fn.resetVal(this.participatingAddForm)
      this.participatingTitle = this.transitPlatform ? '添加参建单位' : '添加劳务公司'
      this.participatingAddForm.projectId = this.projectId
      this.participatingShow = true
    },
    pigeonhole(row) { // 归档
      let title
      let dataStatus
      if (row.dataStatus === 102) {
        title = '确认要回档该劳务公司吗？'
        dataStatus = 101
      }
      if (row.dataStatus === 101) {
        title = '*归档后则不再显示该企业信息'
        dataStatus = 102
      }
      this.$confirm(title, '你确认要归档该公司吗', {
        distinguishCancelAndClose: true,
        type: 'warning',
        center: true
      }).then(async() => {
        const postData = {
          dataStatus: dataStatus,
          labourId: row.labourId
        }
        const data = await labourStatus(postData)
        if (data.code === 20000) {
          this.successMess('操作成功')
        }
      }).catch(action => { return })
    },
    checkboxSelect(row, rowIndex) {
      if (row.dataStatus === 102) {
        return false // 不禁用
      } else {
        return true // 禁用
      }
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    saveAddParticipating() {
      this.$refs.participatingAddForm.validate(async(valid) => {
        if (valid) {
          this.butDis = true
          const postData = this.$fn.deepClone(this.participatingAddForm)
          if (postData.areaId) {
            postData.areaId = postData.areaId[postData.areaId.length - 1]
          }
          let data
          let title
          if (this.participatingTitle === '添加劳务公司' || this.participatingTitle === '添加参建单位') {
            data = await labourAdd(postData)
            title = '添加成功'
          }
          if (this.participatingTitle === '编辑劳务公司' || this.participatingTitle === '编辑参建单位') {
            data = await labourEdit(postData)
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
    async edit(row) {
      const postData = {
        labourId: row.labourId
      }
      const data = await labourInfo(postData)
      if (data.code === 20000) {
        this.participatingTitle = this.transitPlatform ? '编辑参建单位' : '编辑劳务公司'
        this.participatingShow = true
        this.$fn.setVal(this.participatingAddForm, data.data)
        this.participatingAddForm.labourId = data.data.labourId
      }
    },
    successMess(val) {
      this.$message.success(val)
      this.butDis = false
      this.participatingShow = false
      if (val === '添加成功') {
        this.search()
      } else {
        this.pageReset()
      }
    },
    async _getArea() {
      const data = await getArea()
      if (data.code === 20000) {
        const area = this.$fn.filterArea(data.data.children)
        this.areaTypes = area
      }
    },
    // dataAppear() {
    //   this.$router.push({
    //     path: '/projectDepartment/participatingUnit/report'
    //   })
    // },
    dataAppear(row) {
      this.$confirm('确定要上报吗', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消'
      }).then(async() => {
        const postData = {
          labourId: row.labourId
        }
        const data = await labourReport(postData)
        if (data.code === 20000) {
          this.$message.success('上报成功')
          this.pageReset()
        }
      }).catch(() => { return })
    },
    selectStartGet() {
      const dataList = [111] //   111 上传状态
      const PlatformDataList = [201] // 201 参建单位类型
      Object.keys(dataList).forEach(async(item) => {
        const data = await this.$fn._commonEnums(dataList[item])
        if (dataList[item] === 111) {
          this.appearStatus = data
        }
      })
      Object.keys(PlatformDataList).forEach(async(item) => {
        const data = await this.$fn._enumsForPlatform(PlatformDataList[item], this.projectId)
        if (PlatformDataList[item] === 201) {
          this.participatingList = data
        }
      })
    },
    init() {
      const cancalDebounce = this.$fn.debounce(this.initScreen, 500)
      window.addEventListener('resize', cancalDebounce)
      this.initScreen()
    },
    initScreen() {
      // console.log(document.documentElement.clientWidth, document.body.clientWidth)
      const windowWidth = document.documentElement.clientWidth || document.body.clientWidth
      this.transScale = windowWidth / 1920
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
@import "src/styles/variables.scss";
.participating {
  .line-but {
    min-width: auto;
    padding: 0;
    border: 0;
  }
  .unit_hint {
    margin: 0;
    color: $btnDelete;
    font-size: 12px;
    line-height: 15px;
    width: max-content;
  }
  .unit_staffNumber {
    color: #5fa2dd;
    cursor: pointer;
  }
}
</style>
