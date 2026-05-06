<template>
  <div :class="classObj" class="app-wrapper">
    <div v-if="device==='mobile'&&sidebar.opened" class="drawer-bg" @click="handleClickOutside" />
    <sidebar :class="transitPlatform?'sidebar-platform':'sidebar-container'" />
    <div :class="transitPlatform?'main-platform':'main-container'">
      <div v-if="!transitPlatform" :class="{'fixed-header':fixedHeader}">
        <!-- v-if="isRouterAlive" -->
        <navbar v-if="isRouterAlive" />
      </div>
      <app-main v-if="whetherProject && isRouterAlive" />
      <app-blank v-else />
    </div>
  </div>
</template>

<script>
import { Navbar, Sidebar, AppMain, AppBlank } from './components'
import { setProjectId, getProjectId } from '@/utils/auth'
import ResizeMixin from './mixin/ResizeHandler'
import { userProjects } from '@/api/projectInfo'
export default {
  name: 'Layout',
  components: {
    Navbar,
    Sidebar,
    AppMain,
    AppBlank
  },
  provide() {
    return {
      reload: this.reload
    }
  },
  mixins: [ResizeMixin],
  data() {
    return {
      whetherProject: false,
      isRouterAlive: false
    }
  },
  computed: {
    sidebar() {
      return this.$store.state.app.sidebar
    },
    device() {
      return this.$store.state.app.device
    },
    fixedHeader() {
      return this.$store.state.settings.fixedHeader
    },
    classObj() {
      return {
        hideSidebar: !this.sidebar.opened,
        openSidebar: this.sidebar.opened,
        withoutAnimation: this.sidebar.withoutAnimation,
        mobile: this.device === 'mobile'
      }
    }
  },
  watch: {
    $route: {
      handler(to) {
        if (to.path.includes('operatingSystemManage')) { // 目前需求 隐藏掉系统管理的项目搜索
          this.whetherProject = true
        } else {
          if (!(getProjectId())) {
            this.whetherProject = false
          }
        }
      },
      deep: true,
      immediate: true
    }
  },
  created() {
    this._commonProjects()
  },
  methods: {
    reload() {
      this.isRouterAlive = false
      this.$nextTick(() => {
        this.isRouterAlive = true
      })
    },
    async _commonProjects() { // 项目列表
      const data = await userProjects()
      if (data.code === 20000) {
        if (data.data.array.length > 0) { // 判断有无项目
          this.whetherProject = true
          const projectId = Number(getProjectId()) || data.data.array[0].projectId || this.projectId
          const platform = data.data.array.filter(item => item.projectId === projectId) // 赋值 住建部
          this.$store.dispatch('app/selectProjectId', projectId)
          this.$store.dispatch('app/projectList', platform[0])
          this.$store.dispatch('app/platform', platform[0].platform)
          setProjectId(projectId)
          this.isRouterAlive = true
        } else {
          this.isRouterAlive = true
          this.whetherProject = false
        }
      }
    },
    handleClickOutside() {
      this.$store.dispatch('app/closeSideBar', { withoutAnimation: false })
    }
  }
}
</script>

<style lang="scss" scoped>
@import "~@/styles/mixin.scss";
@import "~@/styles/variables.scss";

.app-wrapper {
  @include clearfix;
  position: relative;
  height: 100%;
  width: 100%;
  &.mobile.openSidebar {
    position: fixed;
    top: 0;
  }
}
.drawer-bg {
  background: #000;
  opacity: 0.3;
  width: 100%;
  top: 0;
  height: 100%;
  position: absolute;
  z-index: 999;
}

.fixed-header {
  position: fixed;
  top: 0;
  right: 0;
  z-index: 9;
  width: calc(100% - #{$sideBarWidth});
  transition: width 0.28s;
}

.hideSidebar .fixed-header {
  width: calc(100% - 54px);
}

.mobile .fixed-header {
  width: 100%;
}
</style>
