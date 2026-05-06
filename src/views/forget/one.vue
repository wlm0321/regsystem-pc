<template>
  <div class="reg-all">
    <div class="reg-body">
      <ul class="step-nav">
        <li class="step-nav-first on two-step-width">1.发送短信验证码</li>
        <li class="step-nav-last two-step-width">2.重置成功</li>
      </ul>
      <div class="mt30">
        <el-form ref="postForm" :model="postForm" :rules="postFormRules">
          <el-row>
            <el-col :span="6">
              <div class="add-lable">
                <span class="color-red">*</span>手机号码：</div>
            </el-col>
            <el-col :span="6">
              <el-form-item prop="phone">
                <el-input v-model="postForm.phone" placeholder="请输入手机码号" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="6">
              <div class="add-lable">
                <span class="color-red">*</span>短信验证码：</div>
            </el-col>
            <el-col :span="6">
              <el-form-item prop="captcha">
                <el-input v-model="postForm.captcha" placeholder="请输入短信验证码" />
              </el-form-item>
            </el-col>

            <el-col :span="6">
              <button class="next-but ml16 code-but" type="button" :disabled="remain!==60 || getDis" @click="handleGetCode">{{ codeText }}</button>

            </el-col>

          </el-row>

          <el-row>
            <el-col :span="6">
              <div class="add-lable">
                <span class="color-red">*</span>新密码：</div>
            </el-col>
            <el-col :span="6">
              <el-form-item prop="password">
                <el-input v-model="postForm.password" placeholder="请输入新密码" type="password" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="6">
              <div class="add-lable">
                <span class="color-red">*</span>确认新密码：</div>
            </el-col>
            <el-col :span="6">
              <el-form-item prop="confirmPsw">
                <el-input v-model="postForm.confirmPsw" placeholder="确认新密码" type="password" />
              </el-form-item>
            </el-col>

          </el-row>
        </el-form>
        <el-row class="mt30">
          <el-col :span="6">
            <div class="dis-in" />
          </el-col>
          <el-col :span="6">
            <div>
              <button class="next-but" type="button" @click="next">下一步</button>
            </div>
          </el-col>
        </el-row>
      </div>
    </div>
  </div>
</template>

<script>
import {
  getCaptcha
} from '@/api/reg'
import {
  forgetPsw
} from '@/api/forget'
import {
  isvalidatePhone
} from '@/utils/validate'
import md5 from 'js-md5'
export default {
  components: {},
  data() {
    const validatePhone = (rule, value, callback) => {
      if (!isvalidatePhone(value)) {
        callback(new Error('请输入正确的手机号码'))
      } else {
        this.phoneStatus = true
        callback()
      }
    }
    const validatePsw = (rule, value, callback) => {
      if (value.length < 6) {
        callback(new Error('请输入大于6位数的密码'))
      } else {
        callback()
      }
    }
    const validateConPsw = (rule, value, callback) => {
      if (value !== this.postForm.password) {
        callback(new Error('两次输入密码不一致'))
      } else {
        callback()
      }
    }
    return {
      remain: 60,
      codeText: '获取验证码',
      getDis: false,
      postForm: {
        phone: '',
        captcha: '',
        password: '',
        confirmPsw: ''
      },
      postFormRules: {
        phone: [{
          required: true,
          trigger: 'blur',
          validator: validatePhone
        }],
        captcha: [{
          required: true,
          trigger: 'blur',
          message: '请输入短信验证码'
        }],
        password: [{
          required: true,
          trigger: 'blur',
          validator: validatePsw
        }],
        confirmPsw: [{
          required: true,
          trigger: 'blur',
          validator: validateConPsw
        }]
      },
      gt: ''
    }
  },
  created() {},
  mounted() {},
  beforeDestroy() {
    clearInterval(this.gt)
  },
  methods: {
    handleGetCode() {
      this.$refs.postForm.validateField('phone', valid => {
        if (valid === '') {
          this.getDis = true
          getCaptcha({
            type: 102,
            phone: this.postForm.phone
          }).then(res => {
            this.gt = setInterval(() => {
              if (this.remain === 0) {
                this.remain = 60
                this.codeText = '获取验证码'
                clearInterval(this.gt)
              } else {
                this.remain--
                this.getDis = false

                this.codeText = '(' + this.remain + 's)重新获取'
              }
            }, 1000)
          }).catch(() => {
            this.getDis = false
          })
        }
      })
    },
    next() {
      this.$refs.postForm.validate(valid => {
        const obj = {
          ...this.postForm
        }
        obj.password = md5(obj.password).toUpperCase()
        obj.confirmPsw = md5(obj.confirmPsw).toUpperCase()
        obj.username = obj.phone
        delete obj.phone
        if (valid) {
          forgetPsw(obj).then(res => {
            this.$router.push({
              path: '/forget/two'
            })
          })
        }
      })
    }
  }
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

//   .log-back {
//   position: fixed;
//   left: 0;
//   top: 60px;
//   background: url('../../img/login/back.png') no-repeat;
//   background-size: 100% 100%;
//   width: 100%;
//   height: 100%;
//   z-index: -1;
// }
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
