<template>
  <div class="entranceCard">
    <el-row>
      <el-form ref="entranceCardForm" :inline="true" :model="entranceCardForm" :class="{'transitFont':transitPlatform}">
        <el-form-item label="姓名" prop="staffName">
          <el-input v-model="entranceCardForm.staffName" placeholder="请输入姓名" class="w80" />
        </el-form-item>
        <el-form-item label="卡号" prop="code">
          <el-input v-model="entranceCardForm.code" class="w170" placeholder="请输入姓名" />
        </el-form-item>
        <!-- <el-col :span="6">
          <el-form-item label="所属项目" prop="projectId">
            <el-select v-model="entranceCardForm.projectId" placeholder="请选择所属项目">
              <el-option v-for="(proI,k) in projectIdList" :key="k+'projectIdList'" :label="proI.name" :value="proI.projectId" />
            </el-select>
          </el-form-item>
        </el-col> -->
        <el-form-item label-width="40px">
          <el-button type="primary" size="small" class=" but-search but" @click="search">
            <svg-icon icon-class="sousuo" class="mr5 " font-size="16px" />查询
          </el-button>
          <el-button size="small" class=" but-reset but" @click="reset('entranceCardForm')">
            <svg-icon icon-class="reset" class="mr5" font-size="16px" />重置
          </el-button>
        </el-form-item>
      </el-form>
    </el-row>
    <el-row>
      <div class="dis-flex-bet">
        <div class="text-l">
          <el-button type="primary" class=" but-search but" size="small" @click="addEntranceCard">
            <svg-icon icon-class="tianjia1" class="mr5" font-size="16px" />新增门禁卡
          </el-button>
        </div>
        <div class="text-r" />
      </div>

    </el-row>
    <table-list ref="table" class="mt10" api="/api/home/user/staff/entrance/card/list" :project-id="true" :search-param="entranceCardForm" :keep-alive="true">
      <el-table-column :label="'姓名'">
        <template slot-scope="scope">
          {{ scope.row.staffName }}
        </template>
      </el-table-column>
      <el-table-column :label="'所属项目'" width="400px">
        <template slot-scope="scope">
          {{ scope.row.projectName }}
        </template>
      </el-table-column>
      <el-table-column :label="'门禁卡号'">
        <template slot-scope="scope">
          {{ scope.row.code }}
        </template>
      </el-table-column>
      <el-table-column :label="'状态'">
        <template slot-scope="scope">
          {{ scope.row.dataStatus===101?'使用中':'退卡' }}
        </template>
      </el-table-column>
      <el-table-column :label="'操作'">
        <template slot-scope="scope">
          <div class="just_warp">
            <span class="opr-btn" :class="scope.row.dataStatus===102?'btn-edit':'btn-delete'" @click="CancelCard(scope.row)">{{ scope.row.dataStatus===102?'重新办卡':'退卡' }}</span>
          </div>
        </template>
      </el-table-column>
    </table-list>
    <el-dialog v-if="entranceCardShow" width="18%" :title="entranceCardTitle" :close-on-click-modal="true" :visible.sync="entranceCardShow" class="trans_origin trans_tionEi">
      <el-row>
        <el-form ref="entranceCardAddForm" label-width="70px" class="entranceCardAddForm" :rules="entranceCardAddFormRules" :model="entranceCardAddForm">
          <el-row>
            <el-col :span="24">
              <el-form-item label="姓名" prop="staffId">
                <el-select v-model="entranceCardAddForm.staffId" placeholder="请选择员工" filterable class="w150">
                  <el-option v-for="(staI,k) in staffList" :key="k+'staffList'" :label="staI.name" :value="staI.staffId" />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="24">
              <el-form-item label="门禁卡" prop="code">
                <el-input v-model="entranceCardAddForm.code" v-Alphabet v-trim class="w150" placeholder="请输入卡号" />
              </el-form-item>
            </el-col>
          </el-row>

        </el-form>
      </el-row>
      <div slot="footer" class="footer_cancel">
        <el-button class="cancel" @click="entranceCardShow = false">取消</el-button>
        <el-button type="primary" :loading="butDis" @click="saveEntranceCard">保存</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { mapGetters } from 'vuex'
import { commonProjects, commonStaffs } from '@/api/config'
import { entranceCardBind } from '@/api/entranceCard'
export default {
  data() {
    return {
      entranceCardForm: {
        staffName: '',
        code: '',
        projectId: ''
      },
      entranceCardAddForm: {
        staffId: '',
        code: ''
      },
      butDis: false,
      staffList: [],
      entranceCardAddFormRules: {
        staffId: {
          required: true,
          trigger: 'change',
          message: '请选择员工'
        },
        code: {
          required: true,
          trigger: 'blur',
          message: '请输入卡号'
        }
      },
      entranceCardTitle: '添加门禁卡',
      entranceCardShow: false,
      projectIdList: [],
      transScale: 1
    }
  },
  computed: {
    ...mapGetters([
      'platform',
      'projectId'
    ])
  },
  mounted() {
    // this._commonProjects()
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
    CancelCard(row) {
      let title
      let status
      if (row.dataStatus === 102) {
        title = '确认要重新办卡吗'
        status = 101
      }
      if (row.dataStatus === 101) {
        title = '确认要退卡吗'
        status = 102
      }
      this.$confirm(title, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消'
      }).then(async() => {
        const postData = {
          code: row.code,
          staffId: row.staffId,
          status: status
        }
        const data = await entranceCardBind(postData)
        if (data.code === 20000) {
          this.successMess('操作成功')
        }
      }).catch(() => { return })
    },
    saveEntranceCard() {
      this.$refs.entranceCardAddForm.validate(async(valid) => {
        if (valid) {
          this.butDis = true
          const postData = {
            status: 101, ...this.entranceCardAddForm,
            projectId: this.projectId
          }
          const data = await entranceCardBind(postData)
          if (data.code === 20000) {
            this.successMess('添加成功')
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
      this.entranceCardShow = false
      if (val === '添加成功') {
        this.search()
      } else {
        this.pageReset()
      }
    },
    addEntranceCard() {
      if (!this.platform) {
        this.$message.warning('请联系中天智晗方进行相关配置')
        return false
      }
      this.$fn.resetVal(this.entranceCardAddForm)
      this._commonStaffs()
      this.entranceCardTitle = '添加门禁卡'
      this.entranceCardShow = true
    },
    async _commonStaffs() {
      const postData = {
        staffStatus: 101,
        projectId: this.projectId
      }
      const data = await commonStaffs(postData)
      if (data.code === 20000) {
        this.staffList = data.data.array
      }
    },
    async _commonProjects() { // 项目列表
      const data = await commonProjects()
      if (data.code === 20000) {
        this.projectIdList = data.data.array
      }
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
<style lang="scss" scoped>
.line-but {
  min-width: auto;
  padding: 0;
  border: 0;
}
.entranceCardAddForm{
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
}
</style>
