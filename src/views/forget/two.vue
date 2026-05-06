<template>
  <div class="reg-all">
    <div class="reg-body mt30">
      <ul class="step-nav">
        <li class="step-nav-first on two-step-width">1.发送短信验证码</li>
        <li class="step-nav-last two-step-width on">2.重置成功</li>
      </ul>
      <div class="text-c suc-row clearfix">
        <i class="el-icon-circle-check-outline color-the suc-icon fll" />
        <span class="scu-text dis-in fll">恭喜您，密码重置成功！</span>
      </div>
      <div class="mt30 text-c bot-row">
        <router-link :to="'/login'">
          <button class="next-but" type="button">去登录</button>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  components: {},
  data() {
    return {}
  },
  created() {},
  mounted() {},
  methods: {}
}
</script>

<style lang="scss" scoped>
@import "src/styles/mixin.scss";

.log-top {
  height: 62px;
  width: 100%;
  background: #ffffff;

  .top-body {
    width: 1200px;
    margin: 0 auto;
    line-height: 60px;

    .logo {
      width: auto;
      height: 32px;
      margin-top: 15px;
    }

    .top-but {
      @include but;
      width: 110px;
      height: 34px;
      margin-top: 14px;
      cursor: pointer;
      border-radius: 4px;

      img {
        width: 16px;
        height: 16px;
        float: left;
        margin-left: 10px;
      }

      span {
        float: left;
        margin-left: 5px;
        font-size: 12px;
        margin-top: 2px;
      }
    }
  }
}

.suc-row {
  margin-top: 100px;
}

.suc-icon {
  font-size: 80px;
  margin-left: 400px;
  margin-right: 20px;
}

.scu-text {
  line-height: 80px;
}

.reg-all {
  min-width: 1200px;
  height: 100vh;
  padding-top: 60px;
  background: url('../../img/login-back.png') no-repeat;

  .next-but {
    @include but;
    width: 134px;
    height: 34px;
    border-radius: 4px;
    cursor: pointer;
  }

  .code-but {
    margin-top: 3px;
  }

  .code-img {
    width: 80px;
    height: 40px;
    margin-left: 16px;
  }

  .reg-body {
    width: 1200px;
    margin: 0 auto;
    background: #ffffff;
    border: 1px solid #dedede;
    border-radius: 4px;
    padding: 30px;
  }

  .back {
    position: fixed;
    left: 0;
    top: 0;
    background: #e7e8eb;
    width: 100%;
    height: 100%;
    z-index: -1;
  }

  .reg-top {
    height: 60px;

    .top-body {
      width: 1200px;
      margin: 0 auto;

      .head-title {
        display: inline-block;
        border-left: 1px solid #ccc;
        padding-left: 10px;
        margin-top: 14px;
        height: 32px;
        line-height: 32px;
      }
    }

    .logo {
      width: auto;
      height: 32px;
      margin-top: 15px;
    }
  }
}
</style>
