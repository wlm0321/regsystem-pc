<template>
  <div :class="transitPlatform?'mt39 transit-right':'app-right'">
    <section class="app-main">
      <transition name="fade-transform" mode="out-in">
        <router-view :key="key" />
      </transition>
    </section>
  </div>

</template>

<script>
export default {
  name: 'AppMain',
  data() {
    return {
      transitPlatform: this.transitPlatform
    }
  },
  computed: {
    key() {
      return this.$route.path
    }
  }
}
</script>

<style scoped>
.app-main {
  /*50 = navbar  */
  min-height: calc(100vh - 50px);
  width: 100%;
  position: relative;
  overflow: hidden;
}
.fixed-header + .app-main {
  padding-top: 50px;
}
</style>

<style lang="scss">
// fix css style bug in open el-dialog
.el-popup-parent--hidden {
  .fixed-header {
    padding-right: 15px;
  }
}
.app-right {
  min-width: 1150px;
  padding: 10px;
  background: #eff3f6;
}
.transit-right {
  // min-width: 1150px;
  background: #eff3f6;
  // margin-top: -1px;
}
.app-main {
  min-height: 667px;
  background: #ffffff;
  border-radius: 4px;
  padding: 0px;
  overflow: hidden;
}
</style>
