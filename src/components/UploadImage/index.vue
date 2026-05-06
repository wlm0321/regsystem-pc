<!--上传多张图片-->
<template>
  <div class="up-pic-box upload-cover">
    <el-upload
      :action="qiniuUrl"
      list-type="picture-card"
      :multiple="limit !== 1"
      :limit="limit"
      :file-list.sync="fileList"
      :data="upToken"
      :on-remove="handleRemove"
      :on-success="handleSuccess"
      :on-progress="handelProgress"
      :before-upload="beforeUpload"
      :on-exceed="exceed"
      :accept="accept.join(',')"
    >
      <i class="el-icon-plus" />
      <div slot="tip" class="el-upload__tip">{{ tip }}</div>
    </el-upload>
  </div>
</template>
<script>
// import fetch from '@/utils/fetch'
import { ossToken } from '@/api/config'
import global from '@/utils/global'
import { randomString } from '@/utils/index'
export default {
  props: {
    tip: { // placeholder
      type: String,
      default: ''
    },
    imageList: {
      type: Array,
      default: Array
    },
    limitSize: { // 限制图片大小，单位为kb
      type: Number,
      default: Number
    },
    size: { // 375*211，限制图片尺寸
      type: String,
      default: String
    },
    limit: { // 限制上传个数
      type: Number,
      default: 9999
    },
    accept: { // 图片类型
      type: Array,
      default: () => []
    },
    // exitsImages: { // 编辑时回显的图片数组
    //   type: Array,
    //   default: () => []
    // },
    justNeedUrlInList: { // 只需要返回URL地址
      type: Boolean,
      default: false
    },
    limitSizeUnit: { // 限制大小的单位
      type: String,
      default: 'K'
    },
    isUploading: { // 是否正在上传
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      organizeId: null,
      loading: false,
      qiniuUrl: global.qiniuUrl,
      domain: global.domain,
      upToken: {
        token: '',
        key: ''
      },
      uploadVisible: false,
      dialogImageUrl: '',
      dialogVisible: false,
      fileListArr: [],
      fileList: [],
      myFileList: [],
      timer: null,
      clock: null
    }
  },
  watch: {
    imageList(val) {
      this.fileList = val.slice(0)
    }
    // fileList (newVal, oldVal) {
    //   clearTimeout(this.timer)
    //   this.timer = setTimeout(() => {
    //     this.$emit('update:imageList', this.handlerFileList(newVal))
    //   }, 500)
    // }
  },
  created() {
    this.$nextTick(() => {
      this.handleExaimLength(this.imageList)
    })
    ossToken().then(res => {
      this.upToken.token = res.data.uptoken
    })
  },
  methods: {
    // 文件超出个数限制的回调
    exceed() {
      this.$message.error('最多上传' + this.limit + '张')
    },
    resetData() {
      this.fileList = []
    },
    beforeUpload(file) {
      this.upToken.key = `${randomString(16)}_${file.name}`
      const _this = this
      _this.fileListArr.push(file)
      // 限制图片类型
      let validFormat = true
      if (_this.accept && _this.accept.length > 0) {
        const format = file.name.substring(file.name.lastIndexOf('.') + 1, file.name.length).toLocaleLowerCase()
        validFormat = _this.accept.join(',').indexOf(format) > -1
      }
      if (!validFormat) {
        this.$message.error('上传图片格式不正确')
      }
      // 限制图片大小
      let isLtSize = true
      if (this.limitSize) {
        isLtSize = file.size / 1024 < this.limitSize
      }
      if (!isLtSize) {
        if (_this.limitSizeUnit === 'M') {
          this.$message.error('上传图片大小不能超过' + _this.limitSize / 1024 + 'M')
        } else {
          this.$message.error('上传图片大小不能超过' + _this.limitSize + 'K')
        }
      }
      // 校验图片尺寸
      if (_this.size) {
        const isSize = new Promise(function(resolve, reject) {
          const width = _this.size.split('*')[0] - 0
          const height = _this.size.split('*')[1] - 0
          const _URL = window.URL || window.webkitURL
          const img = new Image()
          img.onload = function() {
            const valid = img.width === width && img.height === height
            valid ? resolve() : reject()
          }
          img.src = _URL.createObjectURL(file)
        }).then(() => {
          return file
        }, () => {
          _this.$message.error('图片尺寸限制为' + _this.size)
          return Promise.reject()
        })
        return validFormat && isLtSize && isSize
      } else {
        return validFormat && isLtSize
      }
    },
    handleRemove(file, fileList) {
      this.handleExaimLength(fileList)
      this.fileList = fileList
      this.$emit('update:imageList', this.handlerFileList(fileList))
    },
    handlerFileList(fileList) {
      const list = []
      if (this.justNeedUrlInList) { // 后台只存URL的字符串，不需要其他信息
        fileList.map((item, index) => {
          if (item.response !== undefined) { // 新的上传文件存储拼接的URL
            list.push({ url: this.domain + item.response.key })
          } else {
            list.push({ url: item.url }) // 后台回显的URL
          }
        })
      } else {
        fileList.map((item, index) => {
          list.push({
            suffix: this.fileListArr.filter(value => { return value.uid === item.uid })[0].type,
            fileName: item.name.substr(0, item.name.indexOf('.')),
            url: this.domain + item.response.key
          })
        })
      }
      return list
    },
    handelProgress() {
      this.$emit('update:isUploading', true)
      if (this.clock) {
        clearTimeout(this.clock)
        this.clock = null
      }
      this.clock = setTimeout(() => {
        this.$emit('update:isUploading', false)
        clearTimeout(this.clock)
        this.clock = null
      }, 1500)
    },
    handleSuccess(res, file, fileList) {
      this.handleExaimLength(fileList)
      this.fileList = fileList
      this.$emit('update:imageList', this.handlerFileList(fileList))
    },
    handleExaimLength(array) { // 判断是否要隐藏添加按钮
      const element = document.querySelector('.el-upload--picture-card')
      if (element) {
        if (array.length === this.limit) {
          element.style.display = 'none'
        } else {
          element.style.display = 'inline-block'
        }
      }
    }
  }
}
</script>
<style lang="scss" scoped type="text/scss">
  .upload-all {
    overflow: hidden;
    zoom: 1;
  }
  .up-pic-box{
    ::v-deep .el-upload--picture-card{
      width: 100px;
      height: 100px;
      line-height: 104px;
    }
  }
  .upload-cover {
    line-height: 24px;
    ::v-deep img {
      // margin-left: 60px;
      object-fit: cover;
    }
  }
</style>
