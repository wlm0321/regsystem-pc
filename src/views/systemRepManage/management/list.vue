<template>
  <div class="systemRepManage ">
    <el-row class="mt20">
      <el-form ref="systemRepManageForm" label-width="100px" :model="systemRepManageForm">
        <el-col :span="6">
          <el-form-item label="上报平台" prop="intro">
            <el-input v-model="systemRepManageForm.intro" class="w200" placeholder="请输入上报平台" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-button type="primary" size="small" class=" but-search but" @click="search">
            <svg-icon icon-class="sousuo" class="mr5 " font-size="16px" />查询
          </el-button>
          <el-button size="small" class=" but-reset but" @click="reset('systemRepManageForm')">
            <svg-icon icon-class="reset" class="mr5" font-size="16px" />重置
          </el-button>
        </el-col>
      </el-form>
    </el-row>
    <!-- <el-row>
      <div class="dis-flex-bet">
        <div class="text-l" />
        <div class="text-r">
          <el-button type="primary" size="small" class=" but-search but" @click="search">
            <svg-icon icon-class="sousuo" class="mr5 " font-size="16px" />查询
          </el-button>
          <el-button size="small" class=" but-reset but" @click="reset('systemRepManageForm')">
            <svg-icon icon-class="reset" class="mr5" font-size="16px" />重置
          </el-button>
        </div>
      </div>
    </el-row> -->
    <table-list ref="table" class="mt20" api="/api/home/user/platform/list" :search-param="systemRepManageForm" :keep-alive="true">
      <el-table-column :label="'序号'">
        <template slot-scope="scope">
          {{ scope.row.sequence }}
        </template>
      </el-table-column>
      <el-table-column :label="'平台名称'">
        <template slot-scope="scope">
          {{ scope.row.intro }}
        </template>
      </el-table-column>
      <el-table-column :label="'平台地址'">
        <template slot-scope="scope">
          {{ scope.row.url }}
        </template>
      </el-table-column>
    </table-list>
  </div>
</template>
<script>
export default {
  data() {
    return {
      systemRepManageForm: {
        intro: ''
      },
      butDis: false
    }
  },
  mounted() {
  },
  methods: {
    search() {
      this.$refs.table.pageNum = 1
      this.$refs.table.fetchData()
    },
    reset(formName) {
      this.$refs[formName].resetFields()
      this.search()
    }
  }
}
</script>
<style lang="scss" scoped>
.systemRepManage {
  .line-but {
    min-width: auto;
    padding: 0;
    border: 0;
  }
}
</style>
