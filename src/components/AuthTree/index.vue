<template>
  <el-tree
    ref="tree"
    :data="treeData"
    show-checkbox
    node-key="accessId"
    :props="defaultProps"
    default-expand-all
    :default-checked-keys="defaultCheckedKeys"
  />
</template>

<script>
export default {
  components: {

  },
  props: {
    treeData: {

    },
    defaultCheckedKeys: {
      default: []
    }
  },
  data() {
    return {
      defaultProps: {
        children: 'children',
        label: 'name'
      }
    }
  },
  computed: {
    tree() {
      return this.$refs.tree
    }
  },
  created() {},
  mounted() {},
  methods: {
    handleGetHalfCheckedKeys() {
      return this.tree.getHalfCheckedKeys()
    },
    handleGetCheckedKeys() {
      return this.tree.getCheckedKeys()
    },
    handleSetCheckedKeys(array) {
      this.tree.setCheckedKeys(array)
    }
  }
}
</script>

<style rel="stylesheet/scss" lang="scss" scoped>

</style>
