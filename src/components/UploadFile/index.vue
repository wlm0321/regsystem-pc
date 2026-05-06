<template>
  <!-- <div class="box line-h20 my-cursor text-c" :id="this.id" :class="{'no-border':disabled,'avatar-box':avatar}">
    <div v-if="!bindPic && !loading" class="up-con">
      <div class="text-c">
        <img src="../../img/common/down.png" class="down dis-in">

      </div>
      <div class="text-c mt5 color-the font12">上传图片</div>
    </div>

    <img v-if="bindPic && !loading" :src="bindPic" class="pic">
    <div class="text-c loadding" v-if="loading">
      <i class="el-icon-loading color-blue font20"></i>
    </div>
    <div id="con" class="dis-n"></div>

  </div> -->
  <el-row>
    <el-col v-if="text" :span="20">
      <div class="up-input font12 color-999">
        {{ text }}
      </div>
    </el-col>
    <el-col :span="4">
      <el-button :id="id" type="primary">
        浏览
      </el-button>
      <div id="con" class="dis-n" />
    </el-col>
  </el-row>
</template>

<script>
import {
  qiniu
} from '@/utils/qiniu'
export default {
  components: {

  },
  props: {
    id: String,
    type: String,
    disabled: Boolean,
    containerId: String,
    bindKey: {
      type: String
    },
    avatar: {
      type: Boolean,
      default: false
    },
    filters: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      text: ''
    }
  },
  created() {},
  mounted() {
    if (!this.disabled) {
      const btnId = document.getElementById(this.id)
      const containerId = document.getElementById(this.containerId || 'con')
      let filters
      if (this.filters.length !== 0) {
        filters = this.filters
      } else {
        if (this.type === 'img') {
          filters = [{
            title: 'img',
            extensions: 'bmp,jpg,png,tif,gif,pcx,tga,exif,fpx,svg,psd,cdr,pcd,dxf,ufo,eps,ai,raw,WMF,webp'
          }]
        } else {
          filters = []
        }
      }

      qiniu(btnId, containerId, filters, (res, file) => {
        this.$emit('success', res)
        this.text = file.name
        this.$emit('update:bindKey', res)
      }, () => {
        this.text = ''
        this.$emit('add')
      }, (up, file) => {
        this.$emit('progress', file)
        console.info(file)
        this.text = '正在上传中' + file.percent + '%...'
        // this.text = file.name
      }, (up, err) => {
        this.$emit('err', up)
        this.text = '上传出错！'
      })
    }
  },
  methods: {

  }
}

</script>

<style rel="stylesheet/scss" lang="scss" scoped>
  @import "src/styles/mixin.scss";

  .up-input {
    height: 30px;
    line-height: 30px;
    border: 1px #DBDBDB solid;
    padding: 0 10px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

</style>
