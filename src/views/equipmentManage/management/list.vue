<template>
  <div class="equipmentManage">
    <el-row>
      <el-form ref="equipmentManageForm" :inline="true" :model="equipmentManageForm" :class="{'transitFont':transitPlatform}">
        <el-form-item label="考勤设备名称" prop="name">
          <el-input v-model="equipmentManageForm.name" class="w200" placeholder="请输入考勤设备名称" />
        </el-form-item>
        <!-- <el-col :span="6">
          <el-form-item label="所属项目" prop="projectId">
            <el-select v-model="equipmentManageForm.projectId" filterable placeholder="请选择所属项目">
              <el-option v-for="(proI,k) in projectIdList" :key="k+'projectIdList'" :label="proI.name" :value="proI.projectId" />
            </el-select>
          </el-form-item>
        </el-col> -->
        <el-form-item label="考勤设备编号" prop="code">
          <el-input v-model="equipmentManageForm.code" class="w170" placeholder="请输入考勤设备编号" />
        </el-form-item>
        <el-form-item label="考勤设备品牌" prop="platform">
          <el-select v-model="equipmentManageForm.platform" class="w170" filterable placeholder="请选择考勤设备品牌">
            <el-option v-for="(plaI,k) in platformList" :key="k+'platformList'" :label="plaI.intro" :value="plaI.code" />
          </el-select>
        </el-form-item>
        <el-form-item label-width="40px">
          <el-button type="primary" size="small" class=" but-search but" @click="search">
            <svg-icon icon-class="sousuo" class="mr5 " font-size="16px" />查询
          </el-button>
          <el-button size="small" class=" but-reset but" @click="reset('equipmentManageForm')">
            <svg-icon icon-class="reset" class="mr5" font-size="16px" />重置
          </el-button>
        </el-form-item>
      </el-form>
    </el-row>
    <el-row>
      <div class="dis-flex-bet">
        <div class="text-l">
          <el-button type="primary" class=" but-search but" size="small" @click="addEquipment">
            <svg-icon icon-class="tianjia1" class="mr5" font-size="16px" />新增设备
          </el-button>
          <span :class="{'noDrop':authDisabled}">
            <el-button type="primary" size="small" :class="{poiNone:authDisabled}" class="ml10 mr10 but-reset but" @click="batchAuthorization()">
              <svg-icon icon-class="shouquan" font-size="16px" class="mr5" />人员授权同步 <span v-if="authDisabled">{{ time }}s</span>
            </el-button>
          </span>
        </div>
        <div class="text-r" />
      </div>
    </el-row>
    <table-list ref="table" class="mt10" api="/api/home/user/equipment/list" :project-id="true" :search-param="equipmentManageForm" :keep-alive="true" @section-change="sectionChange">
      <el-table-column type="selection" width="55" />
      <el-table-column :label="'考勤设备名称'">
        <template slot-scope="scope">
          {{ scope.row.name }}
        </template>
      </el-table-column>
      <el-table-column :label="'考勤设备用途'">
        <template slot-scope="scope">
          {{ scope.row.EquipmentUseTypeIntro }}
        </template>
      </el-table-column>
      <el-table-column :label="'考勤设备编号'">
        <template slot-scope="scope">
          {{ scope.row.code }}
        </template>
      </el-table-column>
      <el-table-column :label="'在线状态'">
        <template slot-scope="scope">
          <span :style="{color:(scope.row.networkStatus===101)?variables.btnAccredit:variables.btnDelete}">
            {{ scope.row.EquipmentNetworkStatusIntro }}
          </span>
        </template>
      </el-table-column>
      <el-table-column :label="'考勤设备品牌'">
        <template slot-scope="scope">
          {{ scope.row.FaceBrandPlatformIntro }}
        </template>
      </el-table-column>
      <el-table-column :label="'操作'" width="180">
        <template slot-scope="scope">
          <div class="just_warp">
            <span class="opr-btn btn-edit mb8" @click="details(scope.row,'details')">详情</span>
            <span class="opr-btn btn-edit mb8" @click="details(scope.row,'edit')">编辑</span>
            <!-- 0620 需求  单个设备的授权按钮删除-->
            <!-- <span class="opr-btn btn-accredit" @click="batchAuthorization('authorization',scope.row)">授权</span> -->
            <span class="opr-btn btn-leave" @click="deletes(scope.row)">删除</span>
          </div>
        </template>
      </el-table-column>
    </table-list>
    <el-dialog v-if="equipmentShow" width="35%" :title="equipmentTitle" :close-on-click-modal="true" :visible.sync="equipmentShow" style="height:1080px" class="trans_origin trans_tionEi">
      <el-row class="dis-flex-cen textLeft">
        <el-col :span="14">
          <el-form ref="equipmentAddForm" :model="equipmentAddForm" :rules="equipmentAddFormRules">
            <form-row :offset="'0'" :con-span="11" :label-span="10" :label="'考勤设备品牌:'" :alt="'platform'" :need="equipmentTitle !== '考勤设备详情'? true:false">
              <div slot="con">
                <el-select v-if="equipmentTitle !== '考勤设备详情'" v-model="equipmentAddForm.platform" :disabled="equipmentTitle==='编辑考勤设备'" filterable placeholder="请选择考勤设备品牌" @change="changeUrl(equipmentAddForm.platform)">
                  <el-option v-for="(plaTI,k) in platformList" :key="k+'platformListTwo'" :label="plaTI.intro" :value="plaTI.code" />
                </el-select>
                <span v-else>{{ equipmentAddForm.EquipmentBrandPlatformIntro | isExist }}</span>
              </div>
            </form-row>
            <form-row :offset="'0'" :con-span="11" :label-span="10" :label="'考勤设备编号:'" :alt="'code'" :need="equipmentTitle !== '考勤设备详情'? true:false">
              <div slot="con">
                <el-input v-if="equipmentTitle !== '考勤设备详情'" v-model="equipmentAddForm.code" v-trim :disabled="equipmentTitle==='编辑考勤设备'" placeholder="请输入考勤设备编号" />
                <span v-else>{{ equipmentAddForm.code | isExist }}</span>
              </div>
            </form-row>
            <form-row :offset="'0'" :con-span="11" :label-span="10" :label="'考勤设备名称:'" :alt="'name'">
              <div slot="con">
                <el-input v-if="equipmentTitle !== '考勤设备详情'" v-model="equipmentAddForm.name" v-trim placeholder="请输入考勤设备名称" />
                <span v-else>{{ equipmentAddForm.name | isExist }}</span>
              </div>
            </form-row>
            <form-row :offset="'0'" :con-span="11" :label-span="10" :label="'考勤设备用途:'" :alt="'useType'" :need="equipmentTitle !== '考勤设备详情'? true:false">
              <div slot="con">
                <el-select v-if="equipmentTitle !== '考勤设备详情'" v-model="equipmentAddForm.useType" filterable placeholder="请选择考勤设备用途" @change="changeEquipment">
                  <el-option v-for="(useI,k) in useType" :key="k+'useType'" :label="useI.intro" :value="useI.code" />
                </el-select>
                <span v-else>{{ equipmentAddForm.EquipmentUseTypeIntro | isExist }}</span>
              </div>
            </form-row>
            <!-- <form-row :label="'所属项目:'" :alt="'projectIds'">
          <div slot="con">
            <el-select v-if="equipmentTitle !== '设备详情'" v-model="equipmentAddForm.projectIds" value-key="projectId" :multiple="multiple" filterable placeholder="请选择所属项目" :disabled="true">
              <el-option v-for="(proTI,k) in projectIdList" :key="k+'projectIdList'" :label="proTI.name" :value="proTI.projectId" />
            </el-select>
            <span v-else>{{ equipmentAddForm.projectNames.join(',') | isExist }}</span>
          </div>
        </form-row> -->
            <form-row :offset="'0'" :con-span="11" :label-span="10" :label="'考勤设备位置:'" :alt="'address'">
              <div slot="con">
                <el-input v-if="equipmentTitle !== '考勤设备详情'" v-model="equipmentAddForm.address" v-trim placeholder="请输入考勤设备位置" />
                <span v-else>{{ equipmentAddForm.address | isExist }}</span>
              </div>
            </form-row>
          </el-form>
        </el-col>
        <el-col v-if="equipmentAddForm.platform!==103 && equipmentTitle !== '考勤设备详情'" class="mrL10" :span="10">
          <div class="image">
            <el-image style="height:100%" :src="equipmentUrl" :preview-src-list="[equipmentUrl]" />
          </div>
          <p class="url_hint">注:考勤设备编号的信息，按设备条形码的红色方框内的信息进行录入</p>
        </el-col>
      </el-row>

      <span v-if="equipmentTitle !== '考勤设备详情'" slot="footer" class="dialog-footer">
        <el-button size="small" @click="equipmentShow=false">取消</el-button>
        <el-button type="primary" size="small" :loading="butDis" @click="saveAddEquipment">保存</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
import { mapGetters } from 'vuex'
import variables from '@/styles/variables.scss'
import { commonProjects } from '@/api/config'
import { projectInfo } from '@/api/projectInfo'
import { synchronization } from '@/api/personnel'
import { equipmentAdd, equipmentEdit, equipmentinfo, equipmentDelete } from '@/api/equipmentManage'

export default {
  data() {
    return {
      equipmentManageForm: {
        name: '',
        projectId: '',
        code: '',
        platform: ''
      },
      projectIdList: [],
      platformList: [],
      sectionList: [],
      useType: [],
      projectAddForm: {},
      equipmentAddForm: {
        platform: '',
        code: '',
        name: '',
        useType: '',
        projectId: '',
        address: ''
      },
      variables,
      urlList: {
        101: require('@/img/Attendance/yufan.png'), // 宇泛
        102: require('@/img/Attendance/shangtang.png'), // 商汤
        103: require('@/img/Attendance/shangtang.png'), // 明创不展示
        104: require('@/img/Attendance/yufan.png') // 明创
      },
      equipmentUrl: require('@/img/Attendance/shangtang.png'),
      // srcList: [],
      butDis: false,
      multiple: false, // 选择用途后，用途为采集的，所属项目可进行多选，用途为进、出的所属项目只可进行单选。
      equipmentTitle: '添加考勤设备',
      equipmentShow: false,
      equipmentAddFormRules: {
        platform: {
          required: true,
          trigger: 'change',
          message: '请选择考勤设备品牌'
        },
        code: {
          required: true,
          trigger: 'blur',
          message: '请输入考勤设备编号'
        },
        name: {
          trigger: 'blur',
          message: '请输入考勤设备名称'
        },
        useType: {
          required: true,
          trigger: 'change',
          message: '请选择考勤设备用途'
        }
      },
      transScale: 1,
      authDisabled: false,
      time: 30
    }
  },
  computed: {
    ...mapGetters([
      'projectId'
    ])
  },
  mounted() {
    // this._commonProjects()
    this.selectStartGet()
    // this._projectDetails()
    this.init()
  },
  methods: {
    init() {
      const cancalDebounce = this.$fn.debounce(this.initScreen, 500)
      window.addEventListener('resize', cancalDebounce)
      this.initScreen()
    },
    initScreen() {
      const windowWidth = document.documentElement.clientWidth || document.body.clientWidth
      this.transScale = windowWidth / 1920
    },
    async _projectDetails() {
      const postData = {
        projectId: this.projectId
      }
      const data = await projectInfo(postData)
      if (data.code === 20000) {
        this.projectAddForm = data.data
      }
    },
    changeUrl(val) {
      this.equipmentUrl = this.urlList[val]
    },
    async batchAuthorization() {
      this.authDisabled = true
      const postData = {
        projectId: this.projectId
      }
      const data = await synchronization(postData)

      if (data.code === 20000) {
        this.successMess('操作成功')
        this.time = 30
        const interval = setInterval(() => {
          // 减号执行的位置决定if中的判断条件
          this.time--
          // 停止定时器
          if (this.time < 0) {
            this.authDisabled = false
            clearInterval(interval)
          }
        }, 1000)
        // this.pageReset()
      }
    },
    sectionChange(val) {
      this.sectionList = val
    },
    addEquipment() {
      this.equipmentTitle = '添加考勤设备'
      this.$fn.resetVal(this.equipmentAddForm)
      this.equipmentAddForm.projectId = this.projectId
      // this.equipmentAddForm.platform = this.projectAddForm.equipmentBrandPlatform
      // this.equipmentUrl = this.urlList[this.projectAddForm.equipmentBrandPlatform] // 默认商汤
      this.equipmentShow = true
    },
    deletes(row) {
      this.$confirm('确定要删除此考勤设备吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消'
      }).then(async() => {
        const postData = {
          equipmentId: row.equipmentId
        }
        const data = await equipmentDelete(postData)
        if (data.code === 20000) {
          this.successMess('删除成功')
        }
      }).catch(() => { return })
    },
    changeEquipment(val) {
      if (this.equipmentAddForm.useType === 103) {
        if (val !== 'edit') {
          this.equipmentAddForm.projectId = undefined
        }
        this.$nextTick(() => {
          this.multiple = true
          if (val !== 'edit') {
            this.equipmentAddForm.projectId = []
          }
        })
      } else {
        this.multiple = false
        if (val === 'edit') { // 编辑按钮 查看
          // this.equipmentAddForm.projectId = this.equipmentAddForm.projectId
        }
      }
    },
    async details(row, val) {
      const postData = {
        equipmentId: row.equipmentId
      }
      const data = await equipmentinfo(postData)
      if (data.code === 20000) {
        this.equipmentShow = true
        if (val === 'edit') {
          this.equipmentUrl = this.urlList[row.platform]
          this.equipmentTitle = '编辑考勤设备'
          if (data.data.useType === 103) { this.multiple = true }
          this.$fn.setVal(this.equipmentAddForm, data.data)
          // this.changeEquipment('edit')
          this.equipmentAddForm.equipmentId = data.data.equipmentId
        }
        if (val === 'details') {
          this.equipmentTitle = '考勤设备详情'
          this.equipmentAddForm = data.data
        }
      }
    },
    saveAddEquipment() {
      this.$refs.equipmentAddForm.validate(async(valid) => {
        if (valid) {
          this.butDis = true
          const postData = this.$fn.deepClone(this.equipmentAddForm)
          if (postData.useType !== 103) {
            // const projectIds = postData.projectIds
            // postData.projectId = projectIds
          }
          let data
          let title
          if (this.equipmentTitle === '添加考勤设备') {
            data = await equipmentAdd(postData)
            title = '添加成功'
          }
          if (this.equipmentTitle === '编辑考勤设备') {
            data = await equipmentEdit(postData)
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
        }
      })
    },
    successMess(val) {
      this.$message.success(val)
      this.butDis = false
      this.equipmentShow = false
      if (val === '添加成功') {
        this.search()
      } else {
        this.pageReset()
      }
    },
    selectStartGet() {
      const dataList = [122, 124] // 122 设备平台 124 设备用途
      Object.keys(dataList).forEach(async(item) => {
        let projectId = null
        if (dataList[item] === 122) {
          projectId = this.projectId
        }
        const data = await this.$fn._commonEnums(dataList[item], projectId)
        if (dataList[item] === 122) {
          this.platformList = data
        }
        if (dataList[item] === 124) {
          this.useType = data
        }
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
@import "src/styles/variables.scss";

.equipmentManage {
  .url_hint {
    color: $btnDelete;
    font-size: 12px;
    margin-bottom: 0;
  }
  .image {
    width: 100%;
    height: 80%;
  }
  .mrL10 {
    margin-left: -10px;
  }
  .url_hint {
    margin-left: 5px;
  }
}
</style>
