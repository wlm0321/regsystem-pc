<template>
  <div class="login-container">
    <el-form
      v-if="step === 0"
      ref="loginForm"
      auto-complete="on"
      :model="loginForm"
      :rules="loginRules"
      label-position="left"
      label-width="0px"
      class="card-box login-form"
    >
      <div class="logo text-c" />

      <h3 class="title">欢迎登陆实名制云平台</h3>
      <el-form-item prop="username">
        <span class="user-icon" />
        <el-input
          v-model="loginForm.username"
          name="username"
          type="text"
          auto-complete="on"
          placeholder="账号"
          @keyup.enter.native="handleLogin"
        />
      </el-form-item>
      <el-form-item prop="password">
        <span class="user-icon psw-icon" />
        <el-input
          v-model="loginForm.password"
          name="password"
          type="password"
          auto-complete="on"
          placeholder="密码"
          @keyup.enter.native="handleLogin"
        />
      </el-form-item>
      <div class="text-r font12 color-666" />
      <el-button
        class="mt15 loginBtn"
        :disabled="!loginForm.username || !loginForm.password"
        type="primary"
        :loading="loading"
        @click.native.prevent="handleLogin"
      >
        登录
      </el-button>
    </el-form>
    <!--忘记密码-->
    <div v-if="step === 1" class="login-box forgetBox">
      <h3>忘记密码</h3>
      <el-form
        ref="forgetForm"
        class="forgetForm mt30"
        :rules="forgetFormRules"
        :model="forgetForm"
      >
        <el-form-item prop="username">
          <span class="login-user-box" />
          <el-input v-model="forgetForm.username" :placeholder="'手机号'" />
        </el-form-item>
        <el-row class="pos-r">
          <el-col :span="24">
            <el-form-item prop="captcha">
              <span class="login-code-box fll" />
              <el-input v-model="forgetForm.captcha" class="wth184 fll" :placeholder="'验证码'" />
            </el-form-item>
          </el-col>
          <el-button
            type="primary"
            class="forgetBtn forgetCodeBtn pos-a"
            :class="{disabledBtn: forgetDisabled}"
            @click="getCaptcha(102)"
          >{{ forgetBtnText }}</el-button>
        </el-row>
        <el-button
          type="primary"
          :loading="forgetLoading"
          class="loginBtn mt10"
          :disabled="!forgetForm.username || !forgetForm.captcha"
          @click="checkCodeSubmit"
        >下一步</el-button>
        <p class="text-c mt30">
          <span class="color-blue my-cursor" @click="goBack(0)">去登陆</span>
        </p>
      </el-form>
    </div>

    <!--重置密码-->
    <div v-if="step === 2" class="login-box forgetBox">
      <h3>重置密码</h3>
      <el-form
        ref="resetForm"
        class="forgetForm mt30"
        :model="resetForm"
        :rules="resetFormRules"
      >
        <el-form-item prop="password">
          <span class="login-psw-box fll" />
          <el-input
            v-model="resetForm.password"
            type="password"
            class="fll"
            :placeholder="'设置新密码'"
          />
        </el-form-item>
        <el-form-item prop="confirmPassword">
          <span class="login-psw-box fll" />
          <el-input
            v-model="resetForm.confirmPassword"
            type="password"
            class="fll"
            :placeholder="'确认新密码'"
          />
        </el-form-item>
        <el-button class="loginBtn mt10" type="primary" @click="resetFormSubmit">完成</el-button>
        <p class="text-c mt30"><span class="color-blue my-cursor" @click="goBack(0)">去登陆</span></p>
      </el-form>
    </div>

  </div>
</template>

<script>
import {
  isvalidatePhone
} from '@/utils/validate'
export default {
  data() {
    // const validateUsername = (rule, value, callback) => {
    //   if (!isvalidUsername(value)) {
    //     callback(new Error('请输入正确的用户名'))
    //   } else {
    //     callback()
    //   }
    // }
    const validatePhone = (rule, value, callback) => {
      if (!isvalidatePhone(value)) {
        callback(new Error('请输入正确的手机号'))
      } else {
        callback()
      }
    }
    const validatePass = (rule, value, callback) => {
      if (value.length < 1) {
        callback(new Error('密码不能小于1位'))
      } else {
        callback()
      }
    }
    /* 检查确认密码*/
    const checkConfirmPassword = (rule, value, callback) => {
      if (!value) {
        return callback(new Error('请输入确认密码'))
      }
      if (value !== this.resetForm.password) {
        return callback(new Error('两次密码不一致'))
      }
      callback()
    }

    return {
      resetForm: {
        password: '',
        confirmPassword: ''
      },
      resetFormRules: {
        password: {
          required: true,
          message: '请输入新的密码'
        },
        confirmPassword: {
          required: true,
          validator: checkConfirmPassword
        }
      },
      forgetLoading: false,
      step: 0,
      forgetForm: {
        username: '',
        captcha: ''
      },
      gt: '',
      forgetDisabled: false,
      forgetBtnText: '获取验证码',
      forgetFormRules: {
        username: {
          required: true,
          validator: validatePhone
        },
        captcha: {
          required: true,
          message: '请输入验证码'
        }
      },
      loginForm: {
        username: '',
        password: ''
      },
      loginRules: {
        username: [{
          required: true,
          trigger: 'blur',
          message: '请输入账号'
        }],
        password: [{
          required: true,
          trigger: 'blur',
          validator: validatePass
        }]
      },
      loading: false
    }
  },
  beforeDestroy() {
    clearInterval(this.gt)
  },
  methods: {
    /* 获取验证码*/
    // getCodeFun(params, disabled, btnText) {
    //   if (this[disabled]) {
    //     return false
    //   } else {
    //     var GetCode = '获取验证码'
    //     var ReSend = '重新发送'
    //     getCode(params).then(result => {
    //       let second = 60
    //       this[disabled] = true
    //       this[btnText] = ReSend + '(' + second + ')'
    //       this.gt = setInterval(() => {
    //         second -= 1
    //         if (second < 0) {
    //           this[disabled] = false
    //           this[btnText] = GetCode
    //           clearInterval(this.gt)
    //         } else {
    //           this[disabled] = true
    //           this[btnText] = ReSend + '(' + second + ')'
    //         }
    //       }, 1000)
    //     }).catch(() => {})
    //   }
    // },
    getCaptcha(type) {
      if (type === 101) {
        // 登录
        this.$refs.codeLoginForm.validateField('username', err => {
          if (err) {
            return false
          } else {
            this.getCodeFun({
              type: 101,
              phone: this.codeLoginForm.username
            }, 'disabled', 'btnText')
          }
        })
      }
      if (type === 102) {
        // 忘记密码
        this.$refs.forgetForm.validateField('username', err => {
          if (err) {
            return false
          } else {
            this.getCodeFun({
              type: 102,
              phone: this.forgetForm.username
            }, 'forgetDisabled', 'forgetBtnText')
          }
        })
      }
    },
    /* 验证忘记密码*/
    // checkCodeSubmit() {
    //   this.$refs.forgetForm.validate(valid => {
    //     if (valid) {
    //       checkForgetPassword({
    //         username: this.forgetForm.username,
    //         captcha: this.forgetForm.captcha
    //       }).then(result => {
    //         this.$store.dispatch('SetToken', result.data)
    //         this.step = 2
    //       }).catch(() => {})
    //     } else {
    //       return false
    //     }
    //   })
    // },
    /* 返回*/
    goBack(step) {
      this.step = step
    },
    // /* 重置密码*/
    // resetFormSubmit() {
    //   this.$refs.resetForm.validate(valid => {
    //     if (valid) {
    //       resetPassword(this.resetForm.password).then(result => {
    //         // 重置成功登录
    //         window.location.reload()
    //       }).catch(() => {

    //       })
    //     } else {
    //       return false
    //     }
    //   })
    // },
    // 登陆
    handleLogin() {
      this.$refs.loginForm.validate(valid => {
        if (valid) {
          this.loading = true
          this.$store.dispatch('Login', this.loginForm).then(() => {
            this.loading = false
            location.reload()
          }).catch(() => {
            this.loading = false
          })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    }
  }
}
</script>

<style lang="scss">
@import "src/styles/mixin.scss";

.loginBtn {
  width: 100%;
  height: 48px;
  font-size: 18px
}

.wth370 {
  width: 370px !important;
}

.wth184 {
  width: 184px !important;
}

.forgetBox {
  padding: 0 !important;
  overflow: hidden;

  h3 {
    line-height: 60px;
    text-align: center;
    background: #F9F9F9;
    border-bottom: 1px solid #CCCCCC;
    margin: 0;
  }

  .forgetForm {
    padding-bottom: 30px;
    margin: 0 auto;
    width: 370px;

    .forgetCodeBtn {
      padding: 0 !important;
      width: 90px !important;
      position: absolute;
      right: 0;
    }

    .forgetBtn {
      height: 30px;
      line-height: 30px;
    }
  }
}

.login-box {
  background: #ffffff;
  border: 1px solid #cccccc;
  border-radius: 8px;
  width: 428px;
  position: absolute;
  top: 50%;
  left: 50%;
  margin-top: -193px;
  margin-left: -214px;
  padding: 0 30px;
  box-sizing: border-box;
  box-shadow: 0px 0px 15px 0px rgba(115, 115, 115, 0.20);

  .login-user-box {
    border-top-left-radius: 8px;
    border-bottom-left-radius: 8px;
    background: url("../../img/login/user.png") no-repeat 50% 50%;
    background-size: 16px 16px;
    width: 48px;
    height: 48px;
    float: left;
    // border-right: 1px solid #DEDFDF;
  }

  .login-code-box {
    border-top-left-radius: 8px;
    border-bottom-left-radius: 8px;
    background: url("../../img/login/code.png") no-repeat 50% 50%;
    background-size: 16px 16px;
    width: 48px;
    height: 48px;
    display: inline-block;
    // border-right: 1px solid #DEDFDF;
  }

  .login-psw-box {
    border-top-left-radius: 8px;
    border-bottom-left-radius: 8px;
    background: url("../../img/login/psw.png") no-repeat 50% 50%;
    background-size: 16px 16px;
    width: 48px;
    height: 48px;
    float: left;
  }

  input {
    background: none !important;
    border: 0px;
    -webkit-appearance: none;
    border-radius: 0px;
    padding: 12px 5px 12px 15px;
    height: 48px !important;
    font-size: 14px !important;
    border-top: none !important;
    border-right: none !important;
    border-bottom: none !important;

    &:-webkit-autofill {
      background-color: #ffffff !important;
    }
  }
}

.user-icon {
  display: inline-block;
  width: 48px;
  height: 48px;
  // border-right: 1px solid #dedfdf;
  // background-color: #fafafa;
  // border-top-left-radius: 5px;
  // border-bottom-left-radius: 5px;
  background-position: 50%;
  background-repeat: no-repeat;
  background-size: 16px 16px;
  background-image: url('../../img/login/user.png');
  float: left;

}

.psw-icon {
  background-image: url('../../img/login/psw.png');

}

$bg:#2d3a4b;
$dark_gray:#889aa4;
$light_gray:#eee;

.logo {
  img {
    height: 64px;
    width: 64px;
  }

}

.login-container {
  @include relative;
  height: 100vh;
  background: url('../../img/login-back.png') no-repeat;
  background-size: 100% 100%;

  input:-webkit-autofill {
    // -webkit-box-shadow: 0 0 0px 1000px #293444 inset !important;
    -webkit-text-fill-color: #333 !important;
  }

  input {
    background: transparent;
    border: 0px;
    -webkit-appearance: none;
    border-radius: 0px;
    padding: 12px 0;
    color: #333;
    height: 47px;
  }

  .el-input {
    display: inline-block;
    height: 47px;
    width: 85%;
  }

  .tips {
    font-size: 14px;
    color: #fff;
    margin-bottom: 10px;
  }

  .svg-container {
    padding: 6px 15px 6px 15px;
    color: $dark_gray;
    vertical-align: middle;
    width: 30px;
    display: inline-block;
    border-right: 1px #DEDFDF solid;

    &_login {
      font-size: 20px;
    }
  }

  .title {
    font-size: 20px;
    color: #333;
    margin-top: 20px;
    text-align: center;
  }

  .login-form {
    position: absolute;
    top: 50%;
    left: 50%;
    margin-left: -200px;
    margin-top: -200px;
    width: 400px;
    padding: 40px 30px;
    background: #fff;
    border-radius: 8px;
  }

  .el-form-item {
    border-bottom: 1px solid #DEDFDF;
    background: none;
    border-radius: 5px;
    color: #333;
  }

  .show-pwd {
    position: absolute;
    right: 10px;
    top: 7px;
    font-size: 16px;
    color: $dark_gray;
    cursor: pointer;
  }

  .thirdparty-button {
    position: absolute;
    right: 35px;
    bottom: 28px;
  }
}
</style>
