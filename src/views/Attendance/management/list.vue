<template>
  <div class="Attendance">
    <tabs :tabs-list="AttendanceTabs" :active-name.sync="activeName">
      <template slot-scope="scope">
        <equipmentManage v-if="scope.slotName==='1'" />
        <AttendanceRecord v-if="scope.slotName==='2'" />
      </template>
    </tabs>
    <!-- <el-tabs v-model="tabs" type="card" @tab-click="handleTabClick">
      <el-tab-pane v-for="(item,index) in AttendanceTabs" :key="index+'AttendanceTabs'" :label="item.label" :name="item.name" />
    </el-tabs>
    <AttendanceStatistics v-if="showItem([1])" />
    <AttendanceRecord v-if="showItem([2])" /> -->
  </div>
</template>
<script>
import equipmentManage from '@/views/equipmentManage/management/list.vue'
import AttendanceRecord from './components/attendanceRecord.vue'
// import { commonLabours } from '@/api/config'
// import { teamAdd } from '@/api/participatingGroup'
export default {
  components: {
    equipmentManage,
    AttendanceRecord
  },
  data() {
    return {
      AttendanceTabs: [
        { label: '考勤设备', name: '1' },
        { label: '考勤数据', name: '2' }
      ],
      activeName: '1'
    }
  },
  computed: {
    showItem: () => {
      return function(arr) {
        return arr.indexOf(parseInt(this.activeName)) > -1
      }
    }
  },
  mounted() {

  },
  methods: {
    handleTabClick(val) {

    },

    search() {
      this.$refs.table.pageNum = 1
      this.$refs.table.fetchData()
    },
    pageReset() {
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
.Attendance {
  .line-but {
    min-width: auto;
    padding: 0;
    border: 0;
  }
}
</style>
