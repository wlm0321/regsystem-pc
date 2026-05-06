<!--通用选择弹窗-->
<template>
  <el-button v-bind="$attrs" :loading="loading" @click="handleClick">
    <slot />
  </el-button>
</template>

<script>
export default {
  props: {
    onClick: {
      type: Function,
      default: null
    }
  },
  data() {
    return {
      loading: false
    }
  },
  created() {},
  mounted() {},
  methods: {
    handleClick(e) {
      e.preventDefault()
      this.loading = true
      try {
        // @ts-ignore
        this.onClick().finally(() => {
          this.loading = false
        })
      } catch (err) {
        console.warn(err)
        this.loading = false
      }
    }
  }
}
</script>

<style rel="stylesheet/scss" lang="scss" scoped>

</style>
