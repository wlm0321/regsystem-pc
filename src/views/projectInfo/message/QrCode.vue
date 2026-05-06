<template>
  <div class="QrCode">
    <el-row>
      <div class="dis-flex-bet ">
        <div class="text-l"><el-button type="primary" class=" but-search but" size="small" @click="addQrCode">
          <svg-icon icon-class="tianjia1" class="mr5" font-size="16px" />新增
        </el-button></div>
        <div class="text-r" />
      </div>
    </el-row>
    <el-row>
      <table-list
        ref="table"
        class="mt10"
        api="/api/home/user/qRCodeRecord/list"
        :search-param="QrCodeForm"
        :project-id="false"
        :keep-alive="true"
      >
        <el-table-column :label="'生成时间'">
          <template slot-scope="scope">
            {{ scope.row.startTime | parseTime('{y}-{m}-{d}') }}
          </template>
        </el-table-column>
        <el-table-column :label="'截至日期'">
          <template slot-scope="scope">
            {{ scope.row.endTime | parseTime('{y}-{m}-{d}') }}
          </template>
        </el-table-column>
        <!-- <el-table-column :label="'所属项目'">
          <template slot-scope="scope">
            {{ scope.row.projectName }}
          </template>
        </el-table-column> -->
        <el-table-column :label="'操作'">
          <template slot-scope="scope">
            <div class="just_warp">
              <span
                class="opr-btn btn-edit "
                :class="{poiNone:scope.row.status===1?true:false}"
                @click="downloadImg(scope.row)"
              >下载二维码</span>
              <span class="mr8 borL" />
              <el-switch
                :value="scope.row.qropen===1?true:false"
                active-color="#409EFF"
                inactive-color="#333"
                @change="qropen(scope.row)"
              />
            </div>
          </template>
        </el-table-column>
      </table-list>
    </el-row>
    <el-dialog v-if="QrCodeShow" width="20%" :title="QrCodeTitle" style="height:1080px" class="trans_origin trans_tionEi" :close-on-click-modal="false" :visible.sync="QrCodeShow">
      <el-form ref="QrCodeAddForm" :model="QrCodeAddForm" :rules="QrCodeFormAddRules">
        <form-row :offset="1" :label-span="8" :label="'生成时间:'" :alt="'startTime'" :need="true">
          <div slot="con">
            <el-date-picker v-model="QrCodeAddForm.startTime" type="date" placeholder="请选择生成时间" value-format="timestamp" />
          </div>
        </form-row>
        <form-row :offset="1" :label-span="8" :label="'截至时间:'" :alt="'endTime'" :need="true">
          <div slot="con">
            <el-date-picker v-model="QrCodeAddForm.endTime" type="date" placeholder="请选择截至时间" value-format="timestamp" />
          </div>
        </form-row>
      </el-form>
      <span slot="footer" class="footer_cancel">
        <el-button size="small" @click="QrCodeShow=false">取消</el-button>
        <el-button type="primary" size="small" :loading="butDis" @click="saveAddQrCode">保存</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
import { mapGetters } from 'vuex'
import exportFile from '@/utils/exportFile'
import { qRCodeRecordEdit, qRCodeRecordAdd } from '@/api/QrCode'
export default {
  data() {
    return {
      value1: true,
      QrCodeShow: false,
      butDis: false,
      transScale: 1,
      QrCodeTitle: '创建二维码',
      QrCodeFormAddRules: {
        startTime: {
          required: true,
          trigger: 'change',
          message: '请选择生成时间'
        },
        endTime: {
          required: true,
          trigger: 'change',
          message: '请选择截至时间'
        }
      },
      QrCodeAddForm: {
        startTime: '',
        endTime: ''
      },
      QrCodeForm: {
        projectId: this.$route.query.projectId || this.projectId
      }
    }
  },
  computed: {
    ...mapGetters([
      'projectId'
    ])
  },
  watch: {
    '$route.query': {
      handler: function(val) {
        if (val.projectId) {
          this.QrCodeForm.projectId = val.projectId
        }
        // 深度监听，同时也可监听到param参数变化
      },
      deep: true
    }
  },
  created() {
    if (this.$route.query.projectId) {
      this.QrCodeForm.projectId = this.$route.query.projectId || this.projectId
    } else {
      this.QrCodeForm.projectId = this.projectId
    }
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
    addQrCode() {
      this.QrCodeForm.projectId = this.projectId
      this.QrCodeShow = true
    },
    saveAddQrCode() {
      this.$refs.QrCodeAddForm.validate(async(valid) => {
        if (valid) {
          this.butDis = true
          const postData = {
            projectId: this.QrCodeForm.projectId,
            ...this.QrCodeAddForm
          }
          const data = await qRCodeRecordAdd(postData)
          if (data.code === 20000) {
            this.$message.success('创建成功')
            this.QrCodeShow = false
            this.butDis = false
            this.$refs.table.fetchData()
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
    downloadImg(row) {
      exportFile.getImgURLs(row.imageUrl, '二维码')
    },
    qropen(row) {
      let title
      let qropen
      if (row.qropen === 1) {
        title = '是否确认要关闭二维码？'
        qropen = 0
      } else {
        title = '是否确认要开启二维码？'
        qropen = 1
      }
      this.$confirm(title, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消'
      }).then(async() => {
        const postData = {
          qrcodeRecordId: row.qrcodeRecordId,
          qropen: qropen
        }
        const data = await qRCodeRecordEdit(postData)
        if (data.code === 20000) {
          this.$message.success('操作成功')
          this.$refs.table.fetchData()
        }
      }).catch(() => { return })
    }
  }
}
</script>
<style lang="scss" scoped>
.mar_20{
  margin-right: 20px;
}
.borL{
  border-left: 1px solid #ccc;
  height: 20px;
  text-align: center;
}
</style>
