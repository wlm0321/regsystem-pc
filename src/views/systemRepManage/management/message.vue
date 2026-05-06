<template>
  <div class="rep_message">
    <el-row>
      <div v-if="!editShow " class="dis-flex-bet mb20">
        <div class="text-l" />
        <div v-show="!editShow && systemRepManageForm.verifyStatus!==102" class="text-r">
          <el-button type="primary" class=" but-search but" size="small" @click="editProject">
            <svg-icon icon-class="bianji" class="mr5" font-size="16px" />编辑
          </el-button>
        </div>
      </div>
    </el-row>
    <el-row class="mt20">
      <el-form ref="systemRepManageForm" :model="systemRepManageForm" :rules="systemRepManageFormRules">
        <el-col :offset="4" :span="12">
          <form-row :label="'上报平台:'" :alt="'platform'" :need=" true">
            <div slot="con">
              <el-select v-model="systemRepManageForm.platform" placeholder="请选择上报平台" :disabled="disEdit ?true:false">
                <el-option v-for="(platI,k) in platformList" :key="k+'platformTwo'" :label="platI.intro" :value="platI.code" />
              </el-select>
            </div>
          </form-row>
        </el-col>
        <!-- <el-col :offset="4" :span="12">
          <form-row :label="platform===101?'实名制APPID:':'用户名:'" :alt="'appId'" :need=" true">
            <div slot="con">
              <el-input v-model="systemRepManageForm.appId" :placeholder="'请输入实名制APPID'" :disabled="disEdit ?true:false" />
            </div>
          </form-row>
        </el-col> -->
        <!-- <el-col :offset="4" :span="12">
          <form-row :label="platform===101?'实名制密钥:':'密码:'" :alt="'appSecret'" :need=" true">
            <div slot="con">
              <el-input v-model="systemRepManageForm.appSecret" :disabled="disEdit ?true:false" :placeholder="'请输入实名制密钥'" />
            </div>
          </form-row>
        </el-col> -->
        <el-col :offset="4" :span="12">
          <form-row :label="'施工许可证编号:'" :alt="'builderLicenseCode'" :need=" true">
            <div slot="con">
              <el-input v-model="systemRepManageForm.builderLicenseCode" v-trim :disabled="disEdit ?true:false" placeholder="请输入施工许可证编号" />
            </div>
          </form-row>
        </el-col>
        <el-col :offset="4" :span="12">
          <form-row :label="'工程名称:'" :alt="'builderLicenseName'" :need=" true">
            <div slot="con">
              <el-input v-model="systemRepManageForm.builderLicenseName" v-trim :disabled="disEdit ?true:false" placeholder="请输入工程名称" />
            </div>
          </form-row>
        </el-col>
        <el-col :offset="4" :span="12">
          <form-row :label="'所属企业:'" :alt="'organizeId'">
            <div slot="con">
              <el-select v-model="systemRepManageForm.organizeId" :disabled="disEdit ?true:false" placeholder="请选择所属企业">
                <el-option v-for="(orgId,k) in OrganizesList" :key="k+'organizeId'" :label="orgId.name" :value="orgId.id" />
              </el-select>
            </div>
          </form-row>
        </el-col>
        <el-col :span="12" :offset="4">
          <form-row :label="'工程类型:'" :alt="'engineerType'">
            <div slot="con">
              <el-select v-model="systemRepManageForm.engineerType" :disabled="disEdit ?true:false" placeholder="请选择工程类型">
                <el-option v-for="(proI,k) in projectTypeList" :key="k+'projectTypeList'" :label="proI.intro" :value="proI.code" />
              </el-select>
            </div>
          </form-row>
        </el-col>
        <!-- <el-col :offset="4" :span="12">
          <form-row :label="'核验状态:'" :alt="'verifyStatus'">
            <div slot="con">
              <el-input v-model="systemRepManageForm.ProjectVerifyStatusIntro" v-trim :disabled="true" placeholder="请选择核验状态" />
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
  </div>
</template>
<script>
import { projectInfo, editPlatform } from '@/api/projectInfo'
import { mapGetters } from 'vuex'
import { commonOrganizes } from '@/api/config'
export default {
  data() {
    return {
      systemRepManageForm: {
        platform: '',
        appId: '',
        appSecret: '',
        builderLicenseName: '',
        organizeId: '',
        builderLicenseCode: '',
        verifyStatus: '',
        engineerType: ''
      },
      systemRepManageFormRules: {
        platform: {
          required: true,
          trigger: 'change',
          message: '请选择上报平台'
        }
        // appId: {
        //   required: true,
        //   trigger: 'blur',
        //   message: '请输入实名制APPID'
        // },
        // appSecret: {
        //   required: true,
        //   trigger: 'blur',
        //   message: '请输入实名制密钥'
        // }
      },
      platformList: [],
      editShow: false,
      disEdit: true,
      OrganizesList: [],
      projectTypeList: [] // 工程类型下拉
    }
  },
  computed: {
    ...mapGetters([
      'projectId',
      'platform'
    ])
  },
  mounted() {
    this.selectStartGet()
    this._commonOrganizes()
    this._projectDetails()
  },
  methods: {
    async _commonOrganizes() { // 企业查询
      const data = await commonOrganizes()
      if (data.code === 20000) {
        this.OrganizesList = data.data.array
      }
    },
    selectStartGet() {
      const dataList = [109, 104] // 109 实名制平台 111核验状态 107 项目状态 104 工程类型 108 建筑用途  122 设备品牌
      Object.keys(dataList).forEach(async(item) => {
        const data = await this.$fn._commonEnums(dataList[item])
        if (dataList[item] === 109) {
          this.platformList = data
        }
        if (dataList[item] === 104) {
          this.projectTypeList = data
        }
      })
    },
    editProject() {
      if (this.systemRepManageForm.verifyStatus === 102) { // 核验成功的 必填项不可编辑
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
      this.butDis = true
      this.$refs.systemRepManageForm.validate(async(valid) => {
        if (valid) {
          const postData = {
            appId: this.systemRepManageForm.appId,
            appSecret: this.systemRepManageForm.appSecret,
            platform: this.systemRepManageForm.platform,
            projectId: this.projectId,
            engineerType: this.systemRepManageForm.engineerType
          }
          const data = await editPlatform(postData)
          if (data.code === 20000) {
            this.$message.success('编辑成功')
            this.$store.dispatch('app/projectList', this.systemRepManageForm)
            this.$store.dispatch('app/platform', this.systemRepManageForm.platform)
            this.butDis = false
            this.disEdit = true
            this.editShow = false
          } else {
            this.butDis = false
            this.disEdit = true
          }
        } else {
          this.butDis = false
          this.$fn.messageHint()
          return false
        }
      })
    },
    async _projectDetails() {
      const postData = {
        projectId: this.projectId
      }
      const data = await projectInfo(postData)
      if (data.code === 20000) {
        this.systemRepManageForm = data.data
        // this.editProject()
      }
    }
  }
}
</script>
