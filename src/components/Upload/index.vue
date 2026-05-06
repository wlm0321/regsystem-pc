<template>
  <div class="upload-cover">
    <div v-if="!multiple" class="upload-single">
      <el-upload
        ref="upload"
        class="avatar-uploader"
        :class="{hide:hideUploadEdit}"
        :limit="limit"
        :action="qiniuUrl"
        list-type="picture-card"
        :file-list="urlList"
        :accept="accept"
        :on-change="handleEditChange"
        :data="upData"
        :on-remove="handleRemove"
        :on-success="handleSuccess"
        :before-upload="beforeUpload"
        :on-preview="handlePreview"
      >
        <!-- <img v-if="url" :src="url" class="avatar"> -->
        <i class="el-icon-plus avatar-uploader-icon" />
      </el-upload>
    </div>
    <div v-else class="upload-multiple">
      <el-upload
        ref="upload"
        :action="qiniuUrl"
        :accept="accept"
        list-type="picture-card"
        multiple
        :on-change="handleEditChange"
        :class="{hide:hideUploadEdit}"
        :limit="limit"
        :file-list="fileList"
        :data="upData"
        :on-remove="handleRemove"
        :on-success="handleSuccess"
        :on-preview="handlePreview"
        :on-exceed="handleExceed"
        :before-upload="beforeUpload"
      >
        <i class="el-icon-plus" />
      </el-upload>
    </div>
    <el-dialog title="预览" :append-to-body="true" :visible.sync="dialogVisible">
      <img width="100%" :src="dialogImageUrl" alt="">
    </el-dialog>
  </div>
</template>
<script>
import { ossToken } from '@/api/config'
export default {
  props: {
    // 绑定的数据列表
    list: {
      type: Array,
      default: Array
    },
    url: {
      type: String,
      default: ''
    },
    accept: {
      type: String,
      default: '.bmp, .gif, .jpg, .jpeg, .png'
    },
    // 文件大小限制 单位：MB
    size: {
      type: Number,
      default: 5
    },
    // 文件数量限制
    limit: {
      type: Number,
      default: Infinity
    },
    multiple: { // 是否多选
      type: Boolean,
      default: false
    },
    onSuccess: {
      type: Function,
      default: Function
    }
  },
  data() {
    return {
      qiniuUrl: this.$config.QI_NIU_URL,
      domain: this.$config.QI_NIU_DOMAIN,
      upData: {
        key: '',
        token: ''
      },
      hideUploadEdit: false,
      uploadVisible: false,
      dialogImageUrl: '',
      dialogVisible: false,
      urlList: [],
      fileList: []
    }
  },
  watch: {
    list: function(newVal, oldVal) {
      // console.log(newVal, oldVal)
      this.fileList = JSON.parse(JSON.stringify(newVal))
      this.handleEditChange(newVal, this.fileList)
    }
    // fileList(newVal, oldVal) {
    //   this.$emit('update:bindList', newVal)
    // }

  },
  created() {
    if (this.multiple) {
      this.fileList = JSON.parse(JSON.stringify(this.list))
      console.log(this.fileList)
      if (this.fileList && this.fileList.length) {
        this.handleEditChange({}, this.fileList)
      }
    }
    if (!!this.url && this.url !== '') {
      const urlList = []
      const obj = {}
      obj.url = this.url
      urlList.push(obj)
      this.urlList = urlList
      if (this.urlList && this.urlList.length) {
        this.handleEditChange({}, this.urlList)
      }
    }
    ossToken().then(res => {
      this.upData.token = res.data.value
    })
  },
  methods: {
    click() {
      this.$refs['upload'].$children[1].$refs.input.click()
    },
    handleEditChange(file, fileList) {
      this.hideUploadEdit = fileList.length >= this.limit
    },
    beforeUpload(file) {
      this.upData.key = new Date().getTime() + '_' + file.name
      const isInSize = file.size / 1024 / 1024 < this.size
      if (!isInSize) {
        this.$message.error(`文件大小不能超过${this.size}MB!`)
      }
      return isInSize
    },

    handleExceed(files, fileList) {
      this.$message.warning(`当前限制选择${this.limit}个图片，本次选择了 ${files.length} 个图片，共选择了 ${files.length + fileList.length} 个图片`)
    },

    handleSuccess(res, file, fileList) {
      // if (this.multiple) {
      //   this.handlerFileList(fileList)
      // } else {
      //   this.handlerFile(fileList)
      // }
      this.handlerFileList(fileList)
      if (this.onSuccess) {
        this.onSuccess()
      }
    },
    handleRemove(file, fileList) {
      this.handlerFileList(fileList)
    },
    handlePreview(file) {
      this.dialogImageUrl = file.url
      this.dialogVisible = true
      // console.log(this.dialogVisible)
    },
    // 多图处理
    handlerFileList(fileList) {
      this.handleEditChange({}, fileList)
      let url = ''
      const arr = fileList.map(item => {
        const obj = {}
        obj.name = item.name
        if (item.response) {
          obj.url = this.domain + item.response.key
          url = obj.url
        } else if (item.url) {
          obj.url = item.url
        } else {
          obj.url = null
        }
        return obj
      })
      if (this.multiple) {
        this.$emit('update:list', arr)
      } else {
        this.$emit('update:url', url)
      }
    }
    // 单图处理
    // handlerFile(res) {
    //   let url
    //   res.map(item => {
    //     const obj = {}
    //     obj.name = item.name
    //     if (item.response) {
    //       obj.url = this.domain + item.response.key
    //       url = obj.url
    //     } else if (item.url) {
    //       obj.url = item.url
    //     } else {
    //       obj.url = null
    //     }
    //     return obj
    //   })
    //   this.$emit('update:url', url)
    // }
  }
}
</script>
<style lang="scss" scoped>
::v-deep .upload-single {
  .avatar-uploader .el-upload {
    border: 1px dashed #d9d9d9;
    display: inline-block;
    border-radius: 4px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
  }

  .avatar-uploader .el-upload:hover {
    border-color: #409eff;
  }
  .avatar-uploader-icon {
    font-size: 28px;
    color: #8c939d;
    width: 128px;
    height: 128px;
    line-height: 128px;
    text-align: center;
  }
  .avatar {
    width: 128px;
    height: 128px;
    display: block;
  }
}
::v-deep  .hide .el-upload--picture-card {
  display: none !important;
}
.upload-multiple {
}
</style>
