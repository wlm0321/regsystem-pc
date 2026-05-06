<template>
  <div class="participatingGroup">
    <el-row>
      <el-form ref="participatingGroupForm" :inline="true" :model="participatingGroupForm">
        <el-form-item :label="transitPlatform?'班组类型':'劳务班组类型'" prop="type">
          <el-select v-model="participatingGroupForm.type" class="w200" :placeholder="transitPlatform?'请选择班组类型':'请选择劳务班组类型'">
            <el-option v-for="(temI,k) in teamGroupType" :key="k+'teamGroupType'" :label="temI.intro" :value="temI.code" />
          </el-select>
        </el-form-item>
        <!-- <el-col :span="6">
          <el-form-item label="所属项目" prop="projectId">
            <el-select v-model="participatingGroupForm.projectId" placeholder="请选择所属项目">
              <el-option v-for="(proI,k) in projectIdList" :key="k+'projectIdList'" :label="proI.name" :value="proI.projectId" />
            </el-select>
          </el-form-item>
        </el-col> -->
        <el-form-item :label="transitPlatform?'所属公司':'所属劳务公司'" prop="labourId">
          <el-select v-model="participatingGroupForm.labourId" class="w170" :placeholder="transitPlatform?'请选择公司':'请选择劳务公司'">
            <el-option v-for="(labI,k) in labourList" :key="k+'labourList'" :label="labI.corpName" :value="labI.labourId" />
          </el-select>
        </el-form-item>
        <!-- <el-form-item label="劳务班组" prop="name">
          <el-input v-model="participatingGroupForm.name" class="w170" placeholder="请输入劳务班组名称" />
        </el-form-item> -->
        <el-form-item v-if="platform===101" label="上报状态" prop="recordStatus">
          <el-select v-model="participatingGroupForm.recordStatus" class="w170" placeholder="请选择上报状态">
            <el-option v-for="(appI,k) in appearStatus" :key="k+'workerType'" :label="appI.intro" :value="appI.code" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" size="small" class=" but-search but" @click="search">
            <svg-icon icon-class="sousuo" class="mr5 " font-size="16px" />查询
          </el-button>
          <el-button size="small" class=" but-reset but" @click="reset('participatingGroupForm')">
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
          <el-button type="primary" size="small" class=" but-search but mr5" @click="addAarticipating">
            <svg-icon icon-class="tianjia1 " class="mr5" font-size="16px" />
            新增
          </el-button>
        </div>
        <div class="text-r" />
      </div>

    </el-row>
    <table-list ref="table" class="mt10" :project-id="true" :page-size="20" api="/api/home/user/team/list" :search-param="participatingGroupForm" :keep-alive="true">
      <el-table-column :label="transitPlatform?'所属公司':'所属劳务公司'">
        <template slot-scope="scope">
          <span class="no-warp">{{ scope.row.labourCropName }}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column :label="'劳务班组名称'" width="140">
        <template slot-scope="scope">
          {{ scope.row.name }}
        </template>
      </el-table-column> -->
      <el-table-column :label="transitPlatform?'班组类型':'劳务班组类型'">
        <template slot-scope="scope">
          {{ scope.row.typeIntro }}
        </template>
      </el-table-column>
      <el-table-column :label="transitPlatform?'班组负责人':'班组长'" width="120">
        <template slot-scope="scope">
          {{ scope.row.teamLeaderName }}
        </template>
      </el-table-column>
      <el-table-column :label="transitPlatform?'联系方式':'手机号'" width="120">
        <template slot-scope="scope">
          {{ scope.row.teamLeaderPhone }}
        </template>
      </el-table-column>
      <el-table-column v-if="platform===101" :label="'实名制上报状态'" width="120">
        <template slot-scope="scope">
          {{ scope.row.ReportRecordStatusIntro }}
        </template>
      </el-table-column>
      <el-table-column :label="'身份证'" width="170">
        <template slot-scope="scope">
          {{ scope.row.teamLeaderIdCard }}
        </template>
      </el-table-column>
      <el-table-column :label="'家庭住址'">
        <template slot-scope="scope">
          <span class="no-warp">{{ scope.row.teamLeaderAddress }}</span>
        </template>
      </el-table-column>
      <!-- 还没对 -->
      <el-table-column :label="'在册人员'" width="80">
        <template slot-scope="scope">
          <el-button type="primary" size="small" class="side-but but" @click="staffCheck(scope.row,'onhand')"><span class="teamGroup_staffNumber">{{ scope.row.normalStaffNumber }}</span></el-button>
        </template>
      </el-table-column>
      <el-table-column :label="'总人数'" width="80">
        <template slot-scope="scope">
          <el-button type="primary" size="small" class="side-but but" @click="staffCheck(scope.row,'total')"><span class="teamGroup_staffNumber">{{ scope.row.staffNumber }}</span></el-button>
        </template>
      </el-table-column>

      <el-table-column :label="'操作'">
        <template slot-scope="scope">
          <div class="just_warp">
            <span v-if="navBarProjectList.edit===101" class="opr-btn btn-edit" :class="{poiNone:scope.row.dataStatus === 102 ? true:false}" @click="edit(scope.row)">编辑 </span>
            <span v-if="platform===102" class="opr-btn btn-delete" :class="{poiNone:scope.row.dataStatus === 102?true:false}" @click="deletes(scope.row)">删除</span>
            <span v-if="platform===101" class="opr-btn btn-edit" :class="{poiNone:scope.row.recordStatus === 102 || scope.row.recordStatus === 104?true:false}" @click="dataAppear(scope.row)">数据上报</span>
            <span v-if="userInfo.username==='admin'" class="opr-btn btn-edit" @click="pigeonhole(scope.row)"> {{ scope.row.dataStatus===102?'回档':'归档' }}</span>
          </div>
        </template>
      </el-table-column>
    </table-list>
    <el-dialog v-if="projectGrounpAddFormShow" width="52%" :title="projectGrounpTitle" style="height:1080px" class="trans_origin trans_tionEi" :close-on-click-modal="true" :visible.sync="projectGrounpAddFormShow">
      <el-form ref="projectGrounpAddForm" :model="projectGrounpAddForm" :rules="projectGrounpAddFormRules">
        <el-row>
          <el-col :span="12">
            <form-row :offset="'0'" :label-span="9" :label="'班组名称:'" :alt="'name'" :need="false">
              <div slot="con">
                <el-input v-if="projectGrounpTitle !== '项目详情'" v-model="projectGrounpAddForm.name" v-trim :disabled="teamNameDis" placeholder="请输入班组名称" />
                <span v-else>{{ projectGrounpAddForm.name | isExist }}</span>
              </div>
            </form-row>
          </el-col>
          <el-col :span="12">
            <form-row :offset="'0'" :label-span="9" :label="transitPlatform?'班组类型':'劳务班组类型:'" :alt="'type'" :need="(projectGrounpTitle !== '班组详情' && projectGrounpAddFormRules['type'].required)? true:false">
              <div slot="con">
                <el-select v-if="projectGrounpTitle !== '班组详情'" v-model="projectGrounpAddForm.type" :disabled="projectGrounpTitle ==='编辑班组'" :placeholder="transitPlatform?'请选择班组类型':'请选择劳务班组类型'" @change="teamTypeName">
                  <el-option v-for="(temTI,k) in teamGroupType" :key="k+'teamGroupTypeTwo'" :label="temTI.intro" :value="temTI.code" />
                </el-select>
              </div>
            </form-row>
          </el-col>
          <el-col :span="12">
            <form-row :offset="'0'" :label-span="9" :label="transitPlatform?'所属公司':'所属劳务公司:'" :alt="'labourId'" :need="(projectGrounpTitle !== '班组详情' && projectGrounpAddFormRules['labourId'].required)? true:false">
              <div slot="con">
                <el-select v-if="projectGrounpTitle !== '班组详情'" v-model="projectGrounpAddForm.labourId" :disabled="projectGrounpTitle ==='编辑班组' " :placeholder="transitPlatform?'请选择公司':'请选择劳务公司'">
                  <el-option v-for="(labTI,k) in labourList" :key="k+'labourListTwo'" :label="labTI.corpName" :value="labTI.labourId" />
                </el-select>
              </div>
            </form-row>
          </el-col>
          <el-col :span="12">
            <form-row :offset="'0'" :label-span="9" :label="'班组第三方ID'" :alt="'thirdDataId'" :need="false">
              <div slot="con">
                <el-input v-if="projectGrounpTitle !== '班组详情'" v-model="projectGrounpAddForm.thirdDataId" v-trim :placeholder="'请输入班组第三方ID'" />
                <span v-else>{{ projectGrounpAddForm.thirdDataId | isExist }}</span>
              </div>
            </form-row>
          </el-col>
          <el-col :span="12">
            <form-row :offset="'0'" :label-span="9" :label="transitPlatform?'班组负责人姓名':'班组长姓名:'" :alt="'teamLeaderName'" :need="(projectGrounpTitle !== '班组详情' && projectGrounpAddFormRules['teamLeaderName'].required)? true:false">
              <div slot="con" class="fixed_hint">
                <el-input v-if="projectGrounpTitle !== '班组详情'" v-model="projectGrounpAddForm.teamLeaderName" v-trim :placeholder="transitPlatform?'请输入班组负责人姓名':'请输入班组长姓名'" />
                <span v-else>{{ projectGrounpAddForm.teamLeaderName | isExist }}</span>
                <p v-if="!transitPlatform" class="teamLeaderName_hint">注：班组长为现场带班人员，与【项管APP-信息配置-劳务班组】信息一致。</p>
                <p v-else class="teamLeaderName_hint">注：班组负责人为班组经济负责人，与【项管APP-信息配置-劳务班组】信息一致。</p>
              </div>
            </form-row>
          </el-col>
          <el-col :span="12">
            <form-row :offset="'0'" :label-span="9" :label="transitPlatform?'联系方式:':'班组长手机号:'" :alt="'teamLeaderPhone'" :need="(projectGrounpTitle !== '班组详情' && projectGrounpAddFormRules['teamLeaderPhone'][0].required)? true:false">
              <div slot="con">
                <el-input v-if="projectGrounpTitle !== '班组详情'" v-model="projectGrounpAddForm.teamLeaderPhone" maxlength="11" placeholder="请输入手机号" @keyup.native="projectGrounpAddForm.teamLeaderPhone=figure(projectGrounpAddForm.teamLeaderPhone)" />
                <span v-else>{{ projectGrounpAddForm.teamLeaderPhone | isExist }}</span>
              </div>
            </form-row>
          </el-col>
          <el-col :span="12">
            <form-row :offset="'0'" :label-span="9" :label="transitPlatform?'性别':'班组长性别:'" :alt="'teamLeaderSexType'" :need="(projectGrounpTitle !== '班组详情' && projectGrounpAddFormRules['teamLeaderSexType'].required)? true:false">
              <div slot="con">
                <el-radio-group v-if="projectGrounpTitle!=='班组详情'" v-model="projectGrounpAddForm.teamLeaderSexType">
                  <el-radio v-for="(sexI,k) in sexType" :key="k+'sexType'" :label="sexI.code">{{ sexI.intro }}</el-radio>
                </el-radio-group>
                <span v-else>{{ projectGrounpAddForm.teamLeaderSexType }}</span>
              </div>
            </form-row>
          </el-col>
          <el-col :span="12">
            <form-row :offset="'0'" :label-span="9" :label="transitPlatform?'身份证号':'班组长身份证号:'" :alt="'teamLeaderIdCard'" :need="(projectGrounpTitle !== '班组详情' && projectGrounpAddFormRules['teamLeaderIdCard'][0].required)? true:false">
              <div slot="con">
                <el-input v-if="projectGrounpTitle !== '班组详情'" v-model="projectGrounpAddForm.teamLeaderIdCard" v-Alphabet maxlength="18" :placeholder="transitPlatform?'请输入身份证号':'请输入班组长身份证号'" />
                <span v-else>{{ projectGrounpAddForm.teamLeaderIdCard | isExist }}</span>
              </div>
            </form-row>
          </el-col>
          <el-col :span="12">
            <form-row :offset="'0'" :label-span="9" :label="transitPlatform?'民族':'班组长民族:'" :alt="'teamLeaderNation'" :need="(projectGrounpTitle !== '班组详情' && projectGrounpAddFormRules['teamLeaderNation'].required)? true:false">
              <div slot="con">
                <el-select v-if="projectGrounpTitle !== '班组详情'" v-model="projectGrounpAddForm.teamLeaderNation" :disabled="projectGrounpTitle ==='编辑班组' " :placeholder="transitPlatform?'请选择民族':'请选择班组长民族'">
                  <el-option v-for="(natI,k) in nationList" :key="k+'nationList'" :label="natI.intro" :value="natI.code" />
                </el-select>
                <span v-else>{{ projectGrounpAddForm.teamLeaderNation | isExist }}</span>
              </div>
            </form-row>
          </el-col>
          <el-col :span="12">
            <form-row :offset="'0'" :label-span="9" :label="transitPlatform?'家庭住址':'班组长家庭住址:'" :alt="'teamLeaderAddress'" :need="(projectGrounpTitle !== '班组详情' && projectGrounpAddFormRules['teamLeaderAddress'].required)? true:false">
              <div slot="con">
                <el-input v-if="projectGrounpTitle !== '班组详情'" v-model="projectGrounpAddForm.teamLeaderAddress" v-trim :placeholder="transitPlatform?'请输入家庭住址':'请输入班组长家庭住址'" />
                <span v-else>{{ projectGrounpAddForm.teamLeaderAddress | isExist }}</span>
              </div>
            </form-row>
          </el-col>
        </el-row>
        <!-- <form-row :label="'班组长:'" :alt="'username'">
          <div slot="con">
            <el-select v-if="projectGrounpTitle !== '班组详情'" v-model="projectGrounpAddForm.staffId" placeholder="请选择班组长">
              <el-option v-for="(staI,k) in staffList" :key="k+'staffList'" :label="staI.name" :value="staI.staffId" />
            </el-select>
            <span v-else>{{ projectGrounpAddForm.username.join | isExist }}</span>
          </div>
        </form-row> -->
        <!-- <form-row :label="'班组长电话:'" :alt="'phone'" :need="projectGrounpTitle !== '班组详情'? true:false">
          <div slot="con">
            <el-input v-if="projectGrounpTitle !== '项目详情'" v-model="projectGrounpAddForm.phone" placeholder="请输入班组长电话" />
            <span v-else>{{ projectGrounpAddForm.phone | isExist }}</span>
          </div>
        </form-row> -->
      </el-form>
      <span v-if="projectGrounpTitle !== '项目详情'" slot="footer" class="dialog-footer">
        <el-button size="small" @click="projectGrounpAddFormShow=false">取消</el-button>
        <el-button type="primary" size="small" :loading="butDis" @click="saveAddProjectGroup">保存</el-button>
      </span>
    </el-dialog>
    <el-dialog v-if="staffListShow" width="27%" title="人员列表" style="height:1080px" class="trans_origin trans_tionEi" :close-on-click-modal="true" :visible.sync="staffListShow">
      <table-list ref="staffTable" style="padding: 0 20px" class="mt10" api="/api/home/user/staff/list" :search-param="staffForm" :project-id="true">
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
    <el-dialog-sip :dialog-show="checkArchiveShow" :dialog-title="checkArchiveTitle" :dialog-width="'40%'" @dialogShowChange="dialogShowChange">
      <div slot="main">
        <table-list v-if="checkArchiveShow" ref="checkArchiveTable" style="padding: 0 20px" class="mt10" api="/api/home/user/team/list" :search-param="ArchiveForm" :project-id="true">
          <el-table-column :label="'归档班组'">
            <template slot-scope="scope">
              {{ scope.row.name }}
            </template>
          </el-table-column>
          <el-table-column :label="'班组类型'">
            <template slot-scope="scope">
              {{ scope.row.typeIntro }}
            </template>
          </el-table-column>
          <el-table-column :label="'负责人'">
            <template slot-scope="scope">
              {{ scope.row.teamLeaderName }}
            </template>
          </el-table-column>
          <el-table-column :label="'联系方式'">
            <template slot-scope="scope">
              {{ scope.row.teamLeaderPhone }}
            </template>
          </el-table-column>
          <el-table-column :label="'所属公司'">
            <template slot-scope="scope">
              {{ scope.row.labourCropName }}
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
import { isvalidatePhone, figure, characters } from '@/utils/validate'
import { commonLabours, commonProjects, realNamePlatformFiled } from '@/api/config'
import { teamAdd, teamInfo, teamEdit, teamStatus, teamDataReport, teamDelete, teamCheck } from '@/api/participatingGroup'
import { mapGetters } from 'vuex'
export default {

  data() {
    const validateIdcard = (rule, value, callback) => {
      const str = /^[1-9]\d{7}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{3}$|^[1-9]\d{5}[1-9]\d{3}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{3}([0-9]|X)$/
      if (!str.test(this.projectGrounpAddForm.teamLeaderIdCard) && this.projectGrounpAddFormRules['teamLeaderIdCard'][0].required) {
        callback(new Error('请输入正确的身份证'))
      } else {
        callback()
      }
    }
    const validatePhone = (rule, value, callback) => {
      if (!isvalidatePhone(this.projectGrounpAddForm.teamLeaderPhone) && this.projectGrounpAddFormRules['teamLeaderPhone'][0].required) {
        callback(new Error('请输入正确的手机号'))
      } else {
        callback()
      }
    }
    return {
      participatingGroupForm: {
        type: '',
        name: '',
        labourId: '',
        recordStatus: '',
        projectId: '',
        dataStatus: 101
      },
      ArchiveForm: {
        dataStatus: 102
      },
      labourList: [], // 参建单位下拉
      projectGrounpAddForm: {
        labourId: '',
        name: '',
        teamLeaderName: '',
        teamLeaderIdCard: '',
        teamLeaderPhone: '',
        teamLeaderAddress: '',
        teamLeaderSexType: '',
        teamLeaderNation: '',
        type: '',
        thirdDataId: ''
      },
      transScale: 1,
      projectGrounpAddFormRules: {
        teamLeaderName: { //
          required: false,
          trigger: 'blur',
          message: '请输入班组长姓名'
        },
        teamLeaderAddress: { //
          required: false,
          trigger: 'blur',
          message: '请输入班组长家庭住址'
        },
        teamLeaderNation: { //
          required: false,
          trigger: 'change',
          message: '请输入班组长民族'
        },
        teamLeaderSexType: { //
          required: false,
          trigger: 'change',
          message: '请选择班组长性别'
        },
        labourId: { //
          required: false,
          trigger: 'change',
          message: '请选择劳务公司'
        },
        teamLeaderPhone: [{ //
          required: false,
          trigger: 'blur',
          validator: validatePhone
        }, {
          min: 11,
          message: '请输入正确的手机号',
          max: 11
        }],
        teamLeaderIdCard: [{ //
          required: false,
          trigger: 'blur',
          validator: validateIdcard
        },
        {
          min: 18,
          message: '请输入正确的身份证',
          max: 18
        }],
        type: { //
          required: false,
          trigger: 'change',
          message: '请选择劳务班组类型'
        }
      },
      figure,
      characters,
      staffForm: {
        projectId: this.projectId,
        teamId: '',
        staffStatus: null
      },
      visible: [],
      appearStatus: [],
      staffList: [],
      butDis: false,
      teamNameDis: false,
      projectGrounpTitle: '添加劳务班组',
      teamGroupType: [],
      projectIdList: [],
      nationList: [],
      sexType: [], // 性别
      projectGrounpAddFormShow: false,
      staffListShow: false,
      popoverShow: true, // 弹出框展示
      popoverIndex: null, // 弹出框索引 只请求一次 列表接口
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
    this._realNamePlatformFiled()
    this._commonLabours()
    this.selectStartGet()
    this.init()
    // this._commonProjects()
    // this._commonStaffs()
  },
  methods: {
    lookArchive() {
      this.checkArchiveShow = true
    },
    dialogShowChange(val) {
      this.checkArchiveShow = val
    },
    _realNamePlatformFiled() {
      const typeList = [103] //     103:班组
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
          if (Object.prototype.toString.call(this.projectGrounpAddFormRules[filedNameList[pl]]) === '[object Object]') {
            this.projectGrounpAddFormRules[filedNameList[pl]].required = true
          } else if (Object.prototype.toString.call(this.projectGrounpAddFormRules[filedNameList[pl]]) === '[object Array]') {
            this.projectGrounpAddFormRules[filedNameList[pl]][0].required = true
          }
        })
      })
    },
    staffHide(index) {
      if (index === this.popoverIndex) { // 防止弹窗多次触发
        this.visible[index] = false
      }
      // this.popoverShow = false
    },
    async staffCheck(row, str) {
      // console.log(row, str)
      if (str === 'onhand') {
        this.staffForm.staffStatus = 101
      } else if (str === 'total') {
        this.staffForm.staffStatus = null
      }
      this.staffForm.teamId = row.teamId
      this.staffListShow = true
      // this.$set(this.visible, index, true)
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
    async deletes(row) {
      const postData = {
        teamId: row.teamId
      }
      const data = await teamCheck(postData)
      if (data.code === 20000) {
        // console.log(data.data.value)
        if (data.data.value === '1') { // value 1 有劳务人员 0 无劳务人员 可删除
          this.$message({
            message: '当前班组下有劳务人员，无法进行删除',
            type: 'warning'
          })
        } else {
          this.$confirm('确认删除当前劳务班组？删除后不可恢复', '提示', {
            distinguishCancelAndClose: true,
            type: 'warning'
          }).then(async() => {
            const postData = {
              teamId: row.teamId
            }
            const data = await teamDelete(postData)
            if (data.code === 20000) {
              this.successMess('删除成功')
            }
          }).catch(action => { return })
        }
      }
    },
    teamTypeName(id) {
      let selectedWorkName = {}
      selectedWorkName = this.teamGroupType.find((item) => { // 这里的chargingWorkNameList就是上面遍历的数据源
        return item.code === id
      })
      if (!this.projectGrounpAddForm.name) { // 只有在班组名称不存在的情况 赋值 0605
        this.projectGrounpAddForm.name = selectedWorkName.intro
      }
    },
    selectStartGet() {
      const dataList = [111] // 111 上传状态
      const PlatformDataList = [301, 405, 409] // 301 班组类型 405 性别 409 民族
      Object.keys(dataList).forEach(async(item) => {
        const data = await this.$fn._commonEnums(dataList[item])
        if (dataList[item] === 111) {
          this.appearStatus = data
        }
      })
      Object.keys(PlatformDataList).forEach(async(item) => {
        const data = await this.$fn._enumsForPlatform(PlatformDataList[item], this.projectId)
        if (PlatformDataList[item] === 301) {
          this.teamGroupType = data
        }
        if (PlatformDataList[item] === 405) {
          this.sexType = data
        }
      })
      Object.keys(PlatformDataList).forEach(async(item) => {
        const data = await this.$fn._enumsForPlatform(PlatformDataList[item], this.projectId)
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
    saveAddProjectGroup() {
      this.$refs.projectGrounpAddForm.validate(async(valid) => {
        if (valid) {
          this.butDis = true
          const postData = this.$fn.deepClone(this.projectGrounpAddForm)
          let data
          let title
          if (this.projectGrounpTitle === '添加劳务班组') {
            data = await teamAdd(postData)
            title = '添加成功'
          }
          if (this.projectGrounpTitle === '编辑劳务班组') {
            data = await teamEdit(postData)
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
          return
        }
      })
    },
    // dataAppear() {
    //   this.$router.push({
    //     path: '/projectDepartment/participatingGroup/report'
    //   })
    // },
    dataAppear(row) {
      this.$confirm('确定要上报吗', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消'
      }).then(async() => {
        const postData = {
          teamId: row.teamId
        }
        const data = await teamDataReport(postData)
        if (data.code === 20000) {
          this.$message.success('上报成功')
          this.pageReset()
        }
      }).catch(() => { return })
    },
    successMess(val) {
      this.$message.success(val)
      this.butDis = false
      this.projectGrounpAddFormShow = false
      if (val === '添加成功') {
        this.search()
      } else {
        this.pageReset()
      }
    },
    addAarticipating() {
      if (!this.platform) {
        this.$message.warning('请联系中天智晗方进行相关配置')
        return false
      }
      this.projectGrounpTitle = '添加劳务班组'
      this.$fn.resetVal(this.projectGrounpAddForm)
      this.projectGrounpAddForm.projectId = this.projectId
      // this.projectGrounpAddForm.teamLeaderSexType = 101
      this.projectGrounpAddFormShow = true
    },
    async edit(row) {
      const postData = {
        teamId: row.teamId
      }
      const data = await teamInfo(postData)
      if (data.code === 20000) {
        this.projectGrounpTitle = '编辑劳务班组'
        this.projectGrounpAddFormShow = true
        this.$fn.setVal(this.projectGrounpAddForm, data.data)
        this.projectGrounpAddForm.status = data.data.status
        this.projectGrounpAddForm.teamId = data.data.teamId
      }
    },
    async pigeonhole(row) {
      let title
      let dataStatus
      if (row.dataStatus === 102) {
        title = '确认要回档该劳务班组吗？'
        dataStatus = 101
      }
      if (row.dataStatus === 101) {
        title = '*归档后则不再显示该班组信息，班组下工人也将做退场处理'
        dataStatus = 102
      }
      this.$confirm(title, '你确认要归档该班组吗', {
        distinguishCancelAndClose: true,
        type: 'warning'
      }).then(async() => {
        const postData = {
          dataStatus: dataStatus,
          teamId: row.teamId
        }
        const data = await teamStatus(postData)
        if (data.code === 20000) {
          this.successMess('归档成功')
        }
      }).catch(action => { return })
    },
    async _commonLabours() { // 参见单位列表
      const postData = {
        projectId: this.projectId
      }
      const data = await commonLabours(postData)
      this.labourList = data.data.array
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
.participatingGroup {
  height: 100%;
  display: flex;
    flex-direction: column;
  .line-but {
    min-width: auto;
    padding: 0;
    border: 0;
  }
  .fixed_hint {
    position: relative;
  }
  .teamLeaderName_hint {
    margin: 0;
    color: $btnDelete;
    font-size: 10px;
    width: auto;
    line-height: 16px;
    white-space: nowrap;
    margin-left: -100px;
    position: absolute;
  }
  .teamGroup_staffNumber {
    color: #5fa2dd;
    cursor: pointer;
  }
}
</style>
