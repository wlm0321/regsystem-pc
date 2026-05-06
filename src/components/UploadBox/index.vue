<template>
  <div>
    <div :id="id" :class="{'no-border':disabled}" class="box line-h20 my-cursor text-c">
      <div v-if="!image && !loading" class="up-con">
        <div class="text-c">
          <i class="el-icon-upload color-blue font24 dis-in" />
        </div>
        <div class="text-c mt5 color-blue font12">上传图片</div>
      </div>
      <img v-if="image && !loading" :src="image" class="pic">
      <div v-if="loading" class="text-c loadding">
        <i class="el-icon-loading color-blue font20" />
      </div>
    </div>
    <div id="con" class="dis-n" />
  </div>
</template>

<script>
import {
  qiniu
} from '@/utils/qiniu'
import { ossToken } from '@/api/config'
export default {
  props: {
    id: {
      type: String,
      default: null
    },
    type: {
      type: String,
      default: null
    },
    disabled: {
      type: Boolean,
      default: null
    },
    containerId: {
      type: String,
      default: null
    },
    image: {
      type: String,
      default: null
    }
  },
  data() {
    return {
      pic: '',
      loading: false
    }
  },
  mounted() {
    if (!this.disabled) {
      const btnId = document.getElementById(this.id)
      const containerId = document.getElementById(this.containerId || 'con')
      const filters = [{
        title: 'img',
        extensions: 'bmp,jpg,png,jpeg,tif,gif,pcx,tga,exif,fpx,svg,psd,cdr,pcd,dxf,ufo,eps,ai,raw,WMF,webp'
      }]
      ossToken().then(res => {
        qiniu(btnId, containerId, filters, (res, file) => {
          this.$emit('success', res)
          this.pic = res
          this.$emit('update:image', res)
          this.loading = false
        }, (up, err) => {
          this.$emit('error')
        }, () => {
          this.$emit('add')
          this.loading = false
        }, (up, file) => {
          this.$emit('progress', file)
          this.loading = true
        }, (up, err) => {
          this.$emit('before', up)
          this.loading = false
        }, res.data.value)
      })
    }
  }
}
</script>

<style lang="scss" scoped>
@import "src/styles/mixin.scss";

.box {
  border: 1px $theme dashed;
  height: 100px;
  width: 150px;
  display: inline-block;

  .loadding {
    padding-top: 35px;
  }

  .pic {
    height: 100%;
    width: auto;
    display: inline-block;
    max-width: 100%;
  }

  .up-con {
    padding-top: 20px;
  }
}
</style>
