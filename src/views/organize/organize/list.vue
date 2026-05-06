<template>
  <div class="pd30">
    <div class="clearfix">
      <el-button type="primary" class="flr" @click="add">
        添加机构
      </el-button>
    </div>
    <el-form ref="searchForm" class="el-row mt20" label-width="80px">
      <el-form-item class="el-col-8" align="left" label="创建时间">
        <el-date-picker
          v-model="timerange"
          type="daterange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          @change="dateChange"
        />
      </el-form-item>
      <el-form-item class="el-col-8" align="left" label="机构名称">
        <el-input
          v-model="sParam.name"
          size="small"
          placeholder="请输入"
          @keyup.enter.native="search()"
        />
      </el-form-item>
      <el-form-item class="el-col el-col-8">
        <el-button type="primary" size="small" @click="search">查询</el-button>
        <el-button size="small" @click="reset">重置</el-button>
      </el-form-item>
    </el-form>
    <table-list
      ref="table"
      api="/api/community/organize/list"
      :search-param="sParam"
      :keep-alive="true"
    >
      <el-table-column :label="'CODE'">
        <template slot-scope="scope">
          {{ scope.row.code }}
        </template>
      </el-table-column>
      <el-table-column :label="'机构名称'">
        <template slot-scope="scope">
          {{ scope.row.name }}
        </template>
      </el-table-column>
      <el-table-column :label="'地区'">
        <template slot-scope="scope">
          {{ scope.row.city }}
        </template>
      </el-table-column>
      <el-table-column :label="'所属街道'">
        <template slot-scope="scope">
          {{ scope.row.address }}
        </template>
      </el-table-column>
      <el-table-column :label="'联系人'">
        <template slot-scope="scope">
          {{ scope.row.contactName }}
        </template>
      </el-table-column>
      <el-table-column :label="'手机号'">
        <template slot-scope="scope">
          {{ scope.row.phone }}
        </template>
      </el-table-column>
      <el-table-column :label="'操作'" width="300">
        <template slot-scope="scope">
          <span class="opr-btn" @click="edit(scope.row.organizeId)">付费</span>
          <span class="opr-btn" @click="edit(scope.row.organizeId)">审核</span>
          <span class="opr-btn" @click="edit(scope.row.organizeId)">重置</span>
          <span class="opr-btn" @click="edit(scope.row.organizeId)">停用</span>

          <span class="opr-btn" @click="edit(scope.row.organizeId)">编辑</span>
          <span class="opr-btn" @click="del(scope.row.organizeId)">删除</span>
        </template>
      </el-table-column>
    </table-list>
  </div>
</template>

<script>
import { organizeDelete } from '@/api/organize'
export default {
  components: {},
  data() {
    return {
      sParam: {
        name: '',
        fromTime: '',
        toTime: ''
      },
      timerange: []
    }
  },
  created() {},
  mounted() {},
  methods: {
    dateChange(val) {
      this.sParam.fromTime = Date.parse(val[0])
      this.sParam.toTime = Date.parse(val[1])
    },
    add() {
      this.$router.push({
        path: '/organize/organize/add'
      })
    },
    edit(id) {
      this.$router.push({
        path: '/organize/organize/edit',
        query: {
          id: id
        }
      })
    },
    del(id) {
      this.$confirm('确定删除该机构吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消'
      }).then(() => {
        organizeDelete({
          organizeId: id
        }).then(res => {
          this.$message({
            type: 'success',
            message: '删除成功！'
          })
          this.search()
        })
      }).catch(() => {})
    },
    reset() {
      this.timerange = []
      this.$fn.resetVal(this.sParam)
      this.search()
    },
    search() {
      this.$refs.table.search()
    },
    pageReset() {
      this.$refs.table.fetchData()
    }
  }
}
</script>

<style lang="scss" scoped>
</style>
