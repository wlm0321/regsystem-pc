<!--
 * @Author: wangliming 962157073@qq.com
 * @Date: 2022-03-28 18:30:41
 * @LastEditors: wangliming 962157073@qq.com
 * @LastEditTime: 2023-06-20 09:47:30
 * @Description:
 * @FilePath: \regsystem-pc\src\views\sso\management\list.vue
 *
-->
<template>
  <div class="sso" />
</template>
<script>
import {
  setToken
} from '@/utils/auth'
export default {
  data() {
    return {

    }
  },
  mounted() {
    if (this.$route.query.token) {
      this.ssh()
    }
  },
  methods: {
    ssh() {
      setToken(this.$route.query.token)
      const postData = {
        token: this.$route.query.token
      }
      this.$store.dispatch('tmpTokenLogin', postData).then(() => {
        this.$router.push({
          path: '/projectScreen/informationExh'
          // query: {
          //   projectId: 675
          // }
        })
        // set
      }).catch(() => {
        this.loading = false
      })
    }
  }
}
</script>
