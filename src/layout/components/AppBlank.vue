<template>
  <div class="app-blank">
    <h3>{{ hint }}</h3>
  </div>
</template>
<script>
export default {
  name: 'AppBlank',
  data() {
    return {
      hint: ''
    }
  },
  mounted() {
    this.delayed()
  },
  methods: {
    delayed() {
      const timer = setTimeout(() => {
        this.hint = '暂无项目'
        clearTimeout(timer)
      }, 1000)
    }
  }
}
</script>
<style lang="scss" scoped>
.app-blank{
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 667px;
  background: #ffffff;
  overflow: hidden;
}
</style>
