<template>
  <div class="personnel">
    <tabs :tabs-list="tabsList" :active-name.sync="activeName">
      <template slot-scope="scope">
        <div v-if="!transitPlatform">
          <information v-if="scope.slotName==='1'" />
          <uploadInfoAudit v-if="scope.slotName==='2'" />
          <entranceCard v-if="scope.slotName==='3'" />
        </div>
        <div v-if="transitPlatform">
          <information v-if="scope.slotName==='1'" />
          <uploadInfoAudit v-if="scope.slotName==='2'" />
          <QrCode v-if="scope.slotName==='3'" />
          <entranceCard v-if="scope.slotName==='4'" />
        </div>

      </template>

    </tabs>
  </div>
</template>

<script>
import information from './information.vue'
import entranceCard from './entranceCard.vue'
import QrCode from '@/views/projectInfo/message/QrCode.vue'
import uploadInfoAudit from './uploadInfoAudit.vue'
export default {
  components: { information, entranceCard, uploadInfoAudit, QrCode },

  data() {
    return {
      activeName: '1',
      transitPlatform: this.transitPlatform,
      tabsList: [
        { name: '1', label: '工人信息' },
        { name: '2', label: '零星用工信息' },
        { name: '3', label: '门禁卡信息' }
      ]
    }
  },
  computed: {
    showItem: () => {
      return function(arr) {
        return arr.indexOf(parseInt(this.activeName)) > -1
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
          { name: '1', label: '劳务工人' },
          { name: '2', label: '零星用工' },
          { name: '3', label: '零星用工采集二维码' },
          { name: '4', label: '门禁卡信息' }
        ]
      } else {
        this.tabsList = [
          { name: '1', label: '工人信息' },
          { name: '2', label: '零星用工信息' },
          { name: '3', label: '门禁卡信息' }
        ]
      }
    }

  }
}
</script>

<style lang="scss" scoped>
.personnel {
  .person-pic {
    width: 30px;
    height: auto;
  }
  .butPuls {
    width: 50px;
  }
  .img_inlineBlock {
    display: inline-block;
    // padding: 0 10px
  }
}

.up-box-pic {
  width: 150px;
  height: 100px;
}
</style>
