<template>
  <el-tabs v-model="tabs_activeName" class="tabs_box" :type="type" :class="{once:once,borderRd0:transitPlatform}" @tab-click="handleClick">
    <el-tab-pane v-for="(tabsI,tabsJ) in tabsList" :key="tabsJ" class="tab_pane" :name="tabsI.name" :label="tabsI.label">
      <div slot="label" class="label_div">
        <span class="label_span">{{ tabsI.label }}</span>
      </div>
      <slot v-if="isRefresh && tabs_activeName=== tabsI.name" :slotName="tabsI.name" />
    </el-tab-pane>
  </el-tabs>
</template>
<script>
export default {
  props: {
    activeName: {
      type: String || Number,
      default: 0
    },
    type: {
      type: String,
      default: 'border-card'
    },
    tabsList: {
      type: Array,
      default: function() {
        return []
      }
    },
    once: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      isRefresh: true,
      transitPlatform: this.transitPlatform,
      tabs_activeName: this.activeName
    }
  },

  methods: {
    handleClick(tab, event) {
      this.isRefresh = false
      this.$nextTick(() => {
        this.isRefresh = true
      })
      this.$emit('changeName', tab)
      this.$emit('update:activeName', tab.name)
    }
  }
}
</script>
<style lang="less" scoped>
@deep: ~"::v-deep";
.tabs_box {
  border-radius: 8px 8px 0px 0px;
  height: 100%;
  @{deep} .el-tabs__item {
    height: 30px;
    min-width: 100px;
    color: #fff;
    background: #5fa2dd;
    border: 1px solid #ececec;
    margin-top: 0;
  }
  @{deep} .el-tabs__header .is-active {
    color: #fff !important;
    background: #477ba6 !important;
    border: 1px solid #ececec !important;
  }
  @{deep} .el-tabs__item.is-active:after {
    height: 0px !important;
    top: 0px !important;
  }
  .label_div {
    text-align: center;
    .label_span {
      font-size: 16px;
    }
  }
  @{deep} .el-tabs__item:not(.is-disabled):hover {
    color: #fff !important;
  }
}

@{deep} .el-tabs--border-card {
  border-left: 0;
}
@{deep} .el-tabs__header {
  height: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #5fa2dd;
  border-radius: 8px 8px 0px 0px;
  .el-tabs__item:first-child {
    margin-left: 0;
  }
}
.once {
  @{deep} .el-tabs__header {
    display: flex;
    justify-content: left !important;
  }
  @{deep} .el-tabs__header .is-active {
    color: #fff !important;
    background: transparent !important;
    border: 0 !important;
  }
}
.borderRd0 {
  border: 0;
  border-radius:0;
  @{deep} .el-tabs__header  {
  border-radius: 0;
}
}
</style>
