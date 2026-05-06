<template>
  <el-upload
    class="upload-demo"
    :action="qiniuUrl"
    :data="upData"
    :before-upload="beforeUpload"
    :on-change="handleChange"
    :on-preview="handlePreview"
    :on-remove="handleRemove"
    :before-remove="beforeRemove"
    :on-success="handleSuccess"
    :accept="accept"
    :multiple="limit !== 1"
    :limit="limit"
    :on-exceed="handleExceed"
    :file-list="fileList"
    :disabled="disabled"
  >
    <el-button
      v-if="btnShow"
      size="small"
      type="primary"
      icon="el-icon-upload"
    >{{ text }}</el-button>
    <div v-if="all" />
    <div
      v-else
      slot="tip"
      class="el-upload__tip"
    >只能上传{{ accept }}格式的文件 <span v-if="limit !== Infinity">，且不超过{{ size }}MB</span></div>
  </el-upload>
</template>

<script>
import { ossToken } from '@/api/config'
import global from '@/utils/global'

export default {
  components: {},
  props: {
    btnShow: {
      type: Boolean,
      default: true
    },
    text: {
      type: String,
      default: '点击上传'
    },
    accept: {
      type: String,
      default:
        '.doc,.docx,.pdf,.txt,.xls,.xlsx,.ppt,pptx,.png,.jpeg,.jpg,.m3u8,.mp4,.mov,.mp3,.gif.wav'
    },
    // 限制文件数量
    limit: {
      type: Number,
      default: Infinity
    },
    all: {
      type: Boolean,
      default: false
    },
    // 限制文件大小 单位 MB
    size: {
      type: Number,
      default: Infinity
    },
    bindList: {
      type: [Array, String],
      require: true,
      default: function() {
        return []
      }
    },
    fileName: { // 需要返回的文件名
      type: Boolean,
      default: false
    },
    disabled: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      domain: global.domain,
      qiniuUrl: global.qiniuUrl,
      //        tokenUrl: global.tokenUrl,
      upData: {
        key: '',
        token: ''
      },
      fileList: []
    }
  },
  watch: {
    bindList: {
      immediate: true,
      handler(newVal, oldVal) {
        this.fileList = JSON.parse(JSON.stringify(newVal))
      }
    }
  },
  created() {
    ossToken().then(res => {
      this.upData.token = res.data.value
    })
  },
  mounted() {

  },
  methods: {
    beforeUpload(file) {
      console.log(file)
      const spl = file.name.split('.')
      const suffix = ('.' + spl[spl.length - 1]).toLowerCase()
      // this.upData.key = new Date().getTime() + '_' + file.name
      console.log(suffix, spl)
      if (this.fileName) {
        const nameTrim = spl[0].replace(/\s/g, '')
        this.upData.key = nameTrim + '_' + this.$fn.parseTime(new Date().getTime(), '{y}-{m}-{d}-{h}:{i}:{s}') + suffix
      } else {
        this.upData.key = new Date().getTime() + suffix
      }
      const isInSize = file.size / 1024 / 1024 < this.size
      if (!isInSize) {
        this.$message.error(`文件大小不能超过${this.size}MB!`)
      }
      const accept = this.accept.split(',')
      let isSuffix = accept.indexOf(suffix) > -1
      if (this.accept === '*') isSuffix = true
      if (!isSuffix) {
        this.$message.error('文件格式错误！')
      }
      return isInSize && isSuffix
    },
    handleChange(file, fileList) {
      const isAllSuccess = fileList.every(item => item.status === 'success')
      isAllSuccess ? this.handlerFileList(fileList) : null
    },
    handleSuccess(res, file, fileList) { },
    handleRemove(file, fileList) {
      this.handlerFileList(fileList)
    },
    handlePreview(file) { },
    handleExceed(files, fileList) {
      this.$message.warning(
        `当前限制选择${this.limit}个文件，本次选择了 ${
          files.length
        } 个文件，共选择了 ${files.length + fileList.length} 个文件`
      )
    },
    beforeRemove(file, fileList) {
      // return this.$confirm(`确定移除${file.name}？`)
    },
    handlerFileList(fileList) {
      const arr = fileList.map(item => {
        const obj = {}
        obj.name = item.name
        obj.fileSize = item.size || item.fileSize
        const spl = item.name.split('.')
        obj.suffix = spl[spl.length - 1]
        if (item.response) {
          obj.url = this.domain + item.response.key
        } else if (item.url) {
          obj.url = item.url
        } else {
          obj.url = null
        }
        return obj
      })
      console.log(arr)
      this.$emit('update:bindList', arr)
    }
  }
}
</script>

<style lang="scss">
</style>
