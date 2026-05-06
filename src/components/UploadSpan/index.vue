<template>
  <div class="dis-in">
    <span :id="id">
      <slot />
    </span>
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
    containerId: {
      type: String,
      default: null
    },
    filters: {
      type: Array,
      default: null
    }
  },
  created() {},
  mounted() {
    const btnId = document.getElementById(this.id)
    const containerId = document.getElementById(this.containerId || 'con')
    ossToken().then(res => {
      qiniu(btnId, containerId, this.filters, (res, file) => {
        this.$emit('success', res, file)
      }, (up, err) => {
        this.$emit('error')
      }, (up, files) => {
        this.$emit('add', up)
      }, (up, file) => {
        this.$emit('progress', file)
      }, (up, file) => {
        this.$emit('before', up)
      }, res.data.value)
    })
  }
}
</script>

<style rel="stylesheet/scss" lang="scss" scoped>

</style>
