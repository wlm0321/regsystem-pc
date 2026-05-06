<template>
  <div class="teamGroup">
    <tabs :tabs-list="tabsList" :active-name.sync="activeName">
      <template slot-scope="scope">
        <participatingUnit v-if="scope.slotName==='1'" />
        <participatingGroup v-if="scope.slotName==='2'" />
      </template>
    </tabs>
  </div>
</template>
<script>
import participatingUnit from '@/views/participatingUnit/management/list.vue'
import participatingGroup from '@/views/participatingGroup/management/list.vue'
export default {
  components: {
    participatingUnit,
    participatingGroup
  },
  data() {
    return {
      activeName: '1',
      transitPlatform: this.transitPlatform,
      tabsList: [
        { name: '1', label: this.transitPlatform ? '参建单位' : '劳务公司' },
        { name: '2', label: '劳务班组' }
      ]
    }
  },
  methods: {

  }
}
</script>
<style lang="scss">
.teamGroup {
  width: 100%;
}
</style>
