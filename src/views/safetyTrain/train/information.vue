<template>
  <div class="personnel">
    <tabs :tabs-list="tabsList" :active-name.sync="activeName" :once="true">
      <template slot-scope="scope">
        <stfeTrin v-if="scope.slotName==='1'" />
      </template>
    </tabs>
  </div>
</template>
<script>
import stfeTrin from './list.vue'
export default {
  components: {
    stfeTrin
  },
  data() {
    return {
      activeName: '1',
      tabsList: [
        { name: '1', label: '安全培训信息' }
      ]
    }
  }
}
</script>
