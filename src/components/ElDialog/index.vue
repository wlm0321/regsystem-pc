<template>
  <div class="dialog">
    <el-dialog
      :title="dialogTitle"
      :visible.sync="dialogFromVisible"
      :width="dialogWidth"
      :class="dialogClass"
      :close-on-click-modal="modalClose"
      style="height:1080px"
      :append-to-body="true"
      class="deviceDialog trans_origin trans_tionEi"
      @close="closeDialog"
    >
      <slot name="main" />
      <template slot="footer">
        <slot name="footer" />
      </template>

    </el-dialog>
  </div>

</template>
<script>
export default {
  name: 'Dialog',
  components: {},
  props: {
    modalClose: {
      type: Boolean,
      default: true
    },
    dialogTitle: {
      type: String,
      default: ''
    },
    dialogWidth: {
      type: String,
      default: '20%'
    },
    dialogShow: {
      type: Boolean,
      default: false
    },
    dialogClass: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      transScale: 1,
      dialogFromVisible: this.dialogShow
    }
  },
  watch: {
    dialogShow: {
      handler(val) {
        this.dialogFromVisible = val
      },
      immediate: true

    }

  },
  created() {},
  mounted() {
    // this.init()
  },
  methods: {
    init() {
      this.initScreen()
      const cancalDebounce = this.$fn.debounce(this.initScreen, 500)
      window.addEventListener('resize', cancalDebounce)
    },
    initScreen() {
      console.log(this.$fn.initScreen())
      this.transScale = this.$fn.initScreen()
    },
    closeDialog(val) {
      this.$emit('dialogShowChange', false)
    }
  }
}
</script>
<style lang='scss' scoped>
 .recordDiaShow {
  ::v-deep  .el-dialog__footer {
    padding: 10px 10px 10px 0;
  }
}
</style>
