<template>
  <div class="screen" />
</template>
<script>
import { mapGetters } from 'vuex'
export default {
  data() {
    return {
    }
  },
  computed: {
    ...mapGetters([
      'projectId'
    ])
  },
  mounted() {
    // this.goScreen()
  },
  methods: {
    goScreen() {
      const newHref = this.$router.resolve({
        path: '/projectScreen/informationExh',
        query: {
          projectId: this.projectId
        }
      })
      window.open(newHref.href, '_blank')
    }
  }
}
</script>
<style lang="scss" scoped>
  .screen{
    width: 100%;
    height: 100%;
  }
</style>

