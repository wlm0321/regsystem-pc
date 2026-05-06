<template>
  <div class="sso" />
</template>
<script>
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
      // const token = encodeURIComponent('4zYxdnzcxCE0alqH+yV+hg==')
      const postData = {
        token: this.$route.query.token,
        projectId: this.$route.query.projectId
      }
      this.$store.dispatch('SshLogin', postData).then(() => {
        this.$router.push({
          path: '/'
        })
      }).catch(() => {
        this.loading = false
      })
    }
  }
}
</script>
