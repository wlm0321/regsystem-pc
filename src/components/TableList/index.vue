<template>
  <div class="table-wrap" :style="{height:tableHeight+'px'}">
    <div ref="elTable" class="table_div">
      <el-table
        v-loading.target="listLoading"
        stripe
        fit
        border
        highlight-current-row
        :element-loading-text="'加载中...'"
        :row-class-name="rowClass"
        :data.sync="list"
        :cell-style="{textAlign:cellStyle}"
        :header-cell-style="{textAlign: headerCellStyle}"
        @selection-change="handleSelectionChange"
        @cell-click="handleRowClick"
      >
        <slot />
      </el-table>
      <div slot="page" class="page">
        <el-pagination layout="prev, pager, next" :total="total" :current-page="pageNum" :page-size="pageSize" @current-change="handleCurrentChange" />
      </div>
    </div>
  </div>

</template>

<script>
import { getProjectId } from '@/utils/auth'
import fetch from '@/utils/fetch'
// import {
//   getToken
// } from '@/utils/auth'

export default {
  props: {
    api: {
      type: String,
      default: null
    },
    searchParam: {
      type: Object,
      default: null
    },
    inlineEdit: {
      type: Boolean,
      default: null
    },
    projectId: {
      type: Boolean,
      default: false
    },
    drop: {
      type: Boolean,
      default: null
    },
    rowClass: {
      type: String,
      default: null
    },
    keepAlive: {
      type: Boolean,
      default: null
    },
    cellStyle: {
      type: String,
      default: 'center'
    },
    headerCellStyle: {
      type: String,
      default: 'center'
    },
    pageSize: {
      type: Number,
      default: 10
    }
  },
  data() {
    return {
      list: [],
      listLoading: true,
      pageNum: 1,
      // pageSize: 10,
      total: 1,
      tableHeight: null,
      isCreatedFetch: false // 是否通过created 获取数据
    }
  },
  created() {
    this.fetchData(this.searchParam)
    this.isCreatedFetch = true
  },
  activated() {
    if (this.isCreatedFetch) {
      this.isCreatedFetch = false
    } else if (this.keepAlive) {
      this.fetchData(this.searchParam)
    }
  },
  mounted() {
    // this.getElTableHeight()
    // console.log(this.$refs.elTable.$el.offsetHeight, this.$refs, 1)
  },
  methods: {
    getElTableHeight() {
      if (this.$refs.elTable) {
        console.log(this.$refs.elTable.offsetHeight, this.$refs.elTable.offsetHeight, this.$refs, 1)
        this.tableHeight = this.$refs.elTable.clientHeight || this.$refs.elTable.offsetHeight
      }
    },
    changeFun(index) {
      this.list[index].edit = true
    },
    fetchData(searchParam) {
      this.listLoading = true
      // const token = getToken()
      const postData = searchParam || this.searchParam
      if (this.projectId) {
        // console.log(getProjectId(), this.projectId)
        postData.projectId = getProjectId() || this.projectId || ''
      }
      fetch({
        url: this.api,
        method: 'post',
        data: {
          page: this.pageNum,
          size: this.pageSize,
          ...postData
        }
      }).then(response => {
        this.total = response.data.totalSize
        this.pageSize = response.data.size

        if (response.data.totalPage < this.pageNum) {
          this.pageNum = response.data.totalPage
          this.fetchData()
          return
        }
        if (this.inlineEdit === 'true') {
          if (response.data.array != null) {
            this.list = response.data.array.map(v => {
              v.edit = false
              return v
            })
          } else {
            this.list = response.data.array
          }
        } else {
          this.list = response.data.array
        }
        this.listLoading = false
        // setTimeout(() => {
        //   this.getElTableHeight()
        // }, 2000)
        this.$nextTick(() => {
          this.getElTableHeight()
        })
        this.$emit('list-done')
      })
    },
    handleCurrentChange(val) {
      this.$emit('page-change')
      this.pageNum = val
      this.fetchData()
    },
    search() {
      this.pageNum = 1
      this.fetchData(this.searchParam)
    },
    handleRowClick(val, event) {
      if (event.type !== 'selection') {
        this.$emit('row-click', val)
      }
    },
    handleSelectionChange(val) {
      this.$emit('section-change', val)
    }
  }
}
</script>

<style lang="less" scoped>
@deep: ~"::v-deep";
.table-wrap {
  position: relative;
}
@{deep}.table_div {
  position: absolute;
  width: 100%;
  left: 0;
  .el-table__header,.el-table__body {
    width: 100%!important;
  }
}
</style>
