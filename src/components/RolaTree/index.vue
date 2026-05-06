<template>
  <div class="rola-tree-box">
    <el-checkbox v-if="showAllChecked" v-model="isCheckedAll" :disabled="checkDisabled" :indeterminate="indeterminate" @change="checkedAllHandler">
      分配所有功能
    </el-checkbox>
    <el-tree
      ref="functionTree"
      :props="props"
      class="role-tree mt20"
      :data="treeData"
      show-checkbox
      :check-strictly="checkStrictly"
      :node-key="nodeKey"
      :default-expand-all="defaultExpandAll"
      :expand-on-click-node="true"
      @check-change="handleChange"
    >
      <span slot-scope="{ node }" class="custom-tree-node">
        <span class="c-333">{{ node.label }}</span>
      </span>
    </el-tree>
  </div>
</template>
<script>
import fetch from '@/utils/fetch'
export default {
  props: {
    props: {
      type: Object
    },
    api: {
      type: String,
      required: true
    },
    checkDisabled: {
      type: Boolean,
      default: false
    },
    checkStrictly: { // 在显示复选框的情况下，是否严格的遵循父子不互相关联的做法
      type: Boolean,
      default: true
    },
    nodeKey: { // 每个树节点用来作为唯一标识的属性，整棵树应该是唯一的
      type: String,
      default: 'code'
    },
    defaultExpandAll: { // 是否默认展开所有节点
      type: Boolean,
      default: false
    },
    params: {
      type: Object
    },
    bindKeys: {
      type: Array,
      requried: true
    },
    disabled: {
      type: Boolean,
      defaul: false
    },
    showAllChecked: {
      type: Boolean,
      default: true
    },
    checkedCode: { // 默认选中值
      type: Array
    }
  },

  data() {
    return {
      treeData: [],
      functionCheckedKeysCopy: [], // 所有选中的key值备份
      functionCheckedKeys: [], // 所有选中的key值
      functionAllKey: [], // 所有的key值
      // 全选
      isCheckedAll: false,
      indeterminate: false
    }
  },
  created() {
  },
  methods: {
    fetchData(keys) {
      return new Promise((resolve, reject) => {
        fetch({
          url: this.api,
          method: 'post',
          data: {
            ...this.params
          }
        }).then(result => {
          if (this.disabled) {
            this.treeData = this.filterFunction(result.data.array, this.bindKeys)
          } else {
            this.treeData = result.data.array || []
          }
          this._setFunctionKey(this.treeData)
          // 初始化时设置全选状态
          this.$nextTick(() => {
            this.isCheckedAll = this.bindKeys.length === this.functionAllKey.length
          })
          this.setData([...(keys || []), ...(this.checkedCode || [])])
          resolve()
        }).catch(() => {
          reject()
        })
      })
    },
    // 递归获取功能Id
    _setFunctionKey(arr) {
      arr.map(item => {
        this.functionAllKey.push(item[this.nodeKey])
        if (item.children) {
          this._setFunctionKey(item.children)
        }
      })
    },
    setData(keys) {
      this.$refs.functionTree.setCheckedKeys([...keys, ...(this.checkedCode || [])])
    },
    handleChange(item, checked, children) {
      this.functionCheckedKeysCopy = this.$refs.functionTree.getCheckedKeys()
      this.functionCheckedKeysCopy.map(value => {
        if (value.length > 3) {
          this.functionCheckedKeysCopy.push(value.substr(0, 3))
          if (value.length > 6) {
            this.functionCheckedKeysCopy.push(value.substr(0, 6))
            if (value.length > 9) {
              this.functionCheckedKeysCopy.push(value.substr(0, 9))
            }
          }
        }
      })
      this.$refs.functionTree.setCheckedKeys(this.functionCheckedKeysCopy)
      this.functionCheckedKeys = this.$refs.functionTree.getCheckedKeys()
      this.$emit('update:bindKeys', this.functionCheckedKeys)
      if (this.functionCheckedKeys.length >= this.functionAllKey.length) {
        // 全选
        this.isCheckedAll = true
        this.indeterminate = false
      } else {
        this.isCheckedAll = false
        this.indeterminate = true
      }
    },
    checkedAllHandler(checked) {
      if (checked) {
        this.$refs.functionTree.setCheckedKeys(this.functionAllKey)
      } else {
        this.$refs.functionTree.setCheckedKeys((this.checkedCode || []))
      }
    },
    filterFunction(arr, accessCode) {
      return arr.filter(item => {
        if (item.children) {
          item.children = this.filterFunction(item.children, accessCode)
        }
        return accessCode.indexOf(item[this.nodeKey]) > -1
      })
    }
  }
}

</script>
