<template>
  <div class="essentialInfor">
    <tabs :tabs-list="tabsList" :active-name.sync="activeName" @changeName="changeName">
      <template slot-scope="scope">
        <div v-if="!transitPlatform">
          <projectInfo v-if="scope.slotName==='1'" />
          <repMessage v-if="scope.slotName==='2'" />
          <QrCode v-if="scope.slotName==='3'" />
          <screen v-if="scope.slotName==='4'" ref="screenBox" />
        </div>
        <div v-if="transitPlatform">
          <projectInfo v-if="scope.slotName==='1'" />
          <repMessage v-if="scope.slotName==='2'" />
          <stfeTrin v-if="scope.slotName==='3'" />
        </div>
      </template>
    </tabs>
  </div>
</template>
<script>
import projectInfo from '@/views/projectInfo/message/projectDetails.vue'
import repMessage from '@/views/systemRepManage/management/message.vue'
import screen from './screen.vue'
import QrCode from './QrCode.vue'
import stfeTrin from '@/views/safetyTrain/train/list.vue'
export default {
  components: {
    projectInfo,
    repMessage,
    QrCode,
    screen,
    stfeTrin
  },
  data() {
    return {
      transitPlatform: this.transitPlatform,
      activeName: '1',
      tabsList: [
        { name: '1', label: '项目基本信息' },
        { name: '2', label: '实名制上报信息' },
        { name: '3', label: '信息采集二维码' },
        { name: '4', label: '项目大屏' }
      ]
    }
  },
  computed: {
    showItem: () => {
      return function(arr) {
        return arr.indexOf((this.activeName)) > -1
      }
    }
  },
  created() {
    this.checkTransit()
  },
  mounted() {

  },
  methods: {
    checkTransit() {
      if (this.transitPlatform) {
        this.tabsList = [
          { name: '1', label: '项目信息录入' },
          { name: '2', label: '实名制上报' },
          { name: '3', label: '安全培训上报' }
        ]
      } else {
        this.tabsList = [
          { name: '1', label: '项目基本信息' },
          { name: '2', label: '实名制上报信息' },
          { name: '3', label: '信息采集二维码' },
          { name: '4', label: '项目大屏' }
        ]
      }
    },
    changeName(val) {
      if (val.name === '4') {
        const time = setTimeout(() => {
          this.$refs.screenBox.goScreen()
          clearTimeout(time)
        }, 500)
      }
    }
  }
}
</script>
