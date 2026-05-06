<!--上传多张图片-->
<template>
  <div class="upload-all ">
    <div class="up-pic-box upload-cover" @click="toggleDialog('open')">
      <slot name="uploadBtn" />
    </div>
    <el-dialog :title="$t('Upload')" :visible.sync="uploadVisible">
      <el-upload
        :action="qiniuUrl"
        list-type="picture-card"
        :multiple="true"
        :file-list="fileList"
        :on-preview="handlePictureCardPreview"
        :data="upToken"
        :on-remove="handleRemove"
        :on-success="handleSuccess"
        :before-upload="beforeUpload"
      >
        <i class="el-icon-plus" />
      </el-upload>
      <div slot="footer" class="dialog-footer">
        <el-button size="small" @click="toggleDialog('close')">{{ $t('Cancel') }}</el-button>
        <el-button :loading="load" type="primary" size="small" @click="save()">{{ $t('Save') }}</el-button>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="dialogVisible" :title="$t('Preview')">
      <img width="100%" :src="dialogImageUrl" alt="">
    </el-dialog>
  </div>
</template>

<script>
import { ossToken } from '@/api/config'
import global from '@/utils/global'

export default {
  components: {},
  props: {
    limitSize: Number,
    imageList: {
      type: Array,
      required: true
    },
    submit: {
      type: Function
    }
  },
  data() {
    return {
      load: false,
      loading: true,
      qiniuUrl: global.qiniuUrl,
      domain: global.domain,
      upToken: {
        token: ''
      },
      uploadVisible: false,
      dialogImageUrl: '',
      dialogVisible: false,
      fileListArr: [],
      fileList: [],
      myFileList: [],
      handledNumber: 0
    }
  },
  watch: {
    myFileList(newVal, oldVal) {
      this.$emit('update:imageList', newVal)
    }
  },
  created() {
    ossToken().then(res => {
      this.upToken.token = res.data.uptoken
    })
  },
  methods: {
    toggleDialog(type) {
      if (type === 'open') {
        this.uploadVisible = true
        this.fileList = []
      } else if (type === 'close') {
        this.uploadVisible = false
        this.fileList = []
      } else {
        console.warn('未输入操作指令')
      }
    },
    handleSuccess(res, file, fileList) {
      const _this = this
      const img = new Image()
      img.src = file.url
      img.onload = function() {
        fileList.map(item => {
          if (item.uid === file.uid) {
            item.photoWidth = img.width
            item.photoHeight = img.height
            item.type = _this.fileListArr.filter(value => { return value.uid === item.uid })[0].type
            item.webPhotoURI = item.response.hash
          }
        })
        _this.fileList = fileList
        _this.loading = _this.fileList.some(item => !item.photoWidth)
      }
    },
    beforeUpload(file) {
      this.loading = true
      const format = file.name.substring(file.name.lastIndexOf('.') + 1, file.name.length).toLocaleLowerCase()
      const validFormat = ['bmp', 'gif', 'jpg', 'jpeg', 'png'].indexOf(format) > -1
      const isLt5M = file.size / 1024 / 1024 < 5
      this.fileListArr.push(file)
      if (!validFormat) {
        this.$message.error('上传图片格式不正确')
      }
      if (!isLt5M) {
        this.$message.error('上传图片大小不能超过 5MB')
      }
      return validFormat && isLt5M
    },
    handleRemove(file, fileList) {
      this.fileList = fileList
    },
    handlePictureCardPreview(file) {
      this.dialogImageUrl = file.url
      this.dialogVisible = true
    },
    delImage(index) {
      this.$confirm(this.$t('DeletePicText'), this.$t('Prompt'), {
        confirmButtonText: this.$t('Confirm'),
        cancelButtonText: this.$t('Cancel'),
        type: 'warning'
      }).then(() => {
        this.myFileList.splice(index, 1)
      }).catch(() => {})
    },
    save() {
      this.load = true
      // 将新添加的文件 并入 文件列表
      if (!this.loading) {
        this.myFileList = [
          ...this.fileList.map(item => {
            return {
              fileName: item.name.substr(0, item.name.indexOf('.')),
              suffix: item.type,
              photoWide: item.photoWidth,
              photoHigh: item.photoHeight,
              url: this.domain + item.response.hash,
              webPhotoURI: item.webPhotoURI
            }
          })
        ]
        if (this.submit) {
          try {
            this.submit(this.myFileList).finally(() => {
              this.load = false
            })
          } catch (err) {
            this.load = false
          }
        } else {
          this.load = false
        }
        this.toggleDialog('close')
      } else {
        this.$message({
          message: this.$t('PictureLoading'),
          type: 'warning'
        })
        this.load = false
      }
    }
  }
}
</script>
<style lang="scss" scoped>
  .upload-all {
    overflow: hidden;
    zoom: 1;
  }

  .upload-cover {
    line-height: 24px;
    img {
      margin-left: 60px;
    }
  }
</style>
