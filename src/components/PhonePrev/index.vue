<template>
  <div class="phone-box">
    <div v-html="value" />
  </div>
</template>

<script>
export default {
  components: {

  },
  props: {
    value: {

    }
  },
  data() {
    return {

    }
  },
  created() {
    console.info(this.value)
  },
  mounted() {},
  methods: {}
}
</script>

<style lang="scss">
.phone-box {
  blockquote {
    background: #FFFFFF;
    padding: 15px 15px 20px 23px;
    font-size: 16px;
    line-height: 16px;
    margin: 15px 0 0 0;
    position: relative;

    &:before {
      position: absolute;
      content: '';
      left: 15px;
      top: 15px;
      width: 2px;
      height: 16px;
      background: #F87A52;
    }
  }

  ul {
    padding: 0 15px 15px 15px;
    line-height: 22px;
    font-size: 14px;
    background: #ffffff;

    li {
      min-height: 22px;
    }
  }
}
</style>

<style lang="scss" scoped>
.phone-box {
  width: 375px;
  height: 400px;
  overflow: auto;
  border: 1px solid #999999;
  background: #EDEDED;

}
</style>
