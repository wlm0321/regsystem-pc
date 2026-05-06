<template>
  <div class="navbar">
    <hamburger :is-active="sidebar.opened" class="hamburger-container" @toggleClick="toggleSideBar" />
    <div class="right-menu">
      <!-- 2.14 需求变动 取消面包屑 改为下拉框 -->
      <!-- <breadcrumb class="breadcrumb-container" /> -->
      <div v-if="whetherProject" class="breadcrumb-container flex_aiCen">
        <el-select ref="project" v-model="NarProjectId" filterable popper-class="app-select" 调配至:popper-append-to-body="true" placeholder="请选择所属项目" class="mw300 nav_select" @change="changeProject">
          <el-option v-for="(proI,k) in projectIdList" :key="k+'projectIdList'" :label="proI.name" :value="proI.projectId" />
        </el-select>
      </div>
      <shop-cart ref="cart" class="shopcart" />
      <el-button type="primary" class="but-naver but mr10" size="small" @click="_downloadQRCode()">
        <svg-icon icon-class="xiazai1" class="mr5" font-size="16px" /><span>中天实名制app下载 </span>
      </el-button>
      <el-dropdown class="avatar-container" trigger="click">
        <div class="avatar-wrapper">
          <img src="../../img/navbar/avatar.png" class="user-avatar">
          <i class="el-icon-caret-bottom" />
        </div>
        <el-dropdown-menu slot="dropdown" class="user-dropdown">
          <router-link to="/">
            <el-dropdown-item>
              首页
            </el-dropdown-item>
          </router-link>
          <el-dropdown-item divided @click.native="changePsw">
            <span style="display:block;">修改密码</span>
          </el-dropdown-item>
          <el-dropdown-item divided @click.native="logout">
            <span style="display:block;">退出登录</span>
          </el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
    </div>

    <el-dialog width="500px" :visible="visible" :title="title" :close-on-click-modal="false" @close="close">
      <div>
        <el-form ref="form" :rules="rules" label-width="80px" style="padding: 0 30px" :model="formData">
          <el-form-item label="旧密码" prop="oldPassword">
            <el-input v-model="formData.oldPassword" v-trim type="password" placeholder="请输入" />
          </el-form-item>

          <el-form-item label="新密码" prop="password">
            <el-input v-model="formData.password" v-trim type="password" placeholder="请输入" />
          </el-form-item>

          <el-form-item label="确认密码" prop="comfirmPsw">
            <el-input v-model="formData.comfirmPsw" type="password" placeholder="请输入" />
          </el-form-item>
        </el-form>

        <div slot="footer" class="dialog-footer">
          <el-button size="small" @click="close">
            取消
          </el-button>
          <button-async type="primary" size="small" :on-click="submit">
            确定
          </button-async>
        </div>
      </div>
    </el-dialog>
    <el-dialog title="提示" :visible.sync="downQRCodeShow" width="20%" center :before-close="beforeDownQRCode" class="qrCodeDialog">
      <div class="qrcode_down">
        <h4 ref="qrOcde_h4" class="mt10 qrOcde_hint ">扫一扫二维码下载【中天实名制APP】</h4>
        <h4 class="qrOcde_hint ">对劳务工人信息进行录入</h4>
        <!-- <el-image
          v-if="qrCodeImgShow"
          style="width: 200px; height: 200px"
          :src="qrCodeImg"
          fit="cover"
        /> -->
        <div id="qrcode" ref="qrcode" class="qrcode_narbar dis-flex-cen" />
      </div>
    </el-dialog>
  </div>
</template>

<script>
import ShopCart from '@/components/shopBall/index.vue'
import { mapGetters } from 'vuex'
// import { downloadQRCode } from '@/api/config'
import Hamburger from '@/components/Hamburger'
import { getProjectId, setProjectId } from '@/utils/auth'
import { authResetPassword } from '@/api/auth'
import md5 from 'js-md5'
import { userProjects } from '@/api/projectInfo'
import QRCode from 'qrcodejs2' // 引入qrcode
export default {
  name: 'Qrcode',
  components: {
    // Breadcrumb,
    Hamburger,
    ShopCart
  },
  inject: ['reload'],
  data() {
    const validatePsw = (rule, value, callback) => {
      if (value.length < 4) {
        callback(new Error('请输入大于4位数的密码'))
      } else {
        callback()
      }
    }
    const validateConPsw = (rule, value, callback) => {
      if (value !== this.formData.password) {
        callback(new Error('两次输入密码不一致'))
      } else {
        callback()
      }
    }
    return {
      visible: false,
      whetherProject: false,
      NarProjectId: '', // 项目选择
      projectIdList: [],
      rules: {
        oldPassword: { required: true, message: '请输入' },
        password: {
          required: true,
          trigger: 'blur',
          validator: validatePsw
        },
        comfirmPsw: {
          required: true,
          trigger: 'blur',
          validator: validateConPsw
        }
      },
      formData: {
        oldPassword: '',
        password: '',
        comfirmPsw: ''
      },
      downQRCodeShow: false,
      title: '修改密码',
      qrcode: null
    }
  },
  computed: {
    ...mapGetters([
      'sidebar'
    ]),
    projectId: {
      get() {
        return this.$store.getters.projectId
      },
      set(newValue) {
        return this.$store.dispatch('app/selectProjectId', newValue)
      }
    }
  },
  watch: {
    $route: {
      handler(to) {
        if (to.path.includes('operatingSystemManage')) { // 目前需求 隐藏掉系统管理的项目搜索
          this.whetherProject = false
        } else {
          if (!(getProjectId())) {
            this.whetherProject = false
          } else {
            this.whetherProject = true
          }
        }
      },
      deep: true,
      immediate: true
    }
  },
  mounted() {
    this._commonProjects()
  },
  methods: {
    getQrcode() {
      const isTest = process.env.NODE_ENV === 'development'
      let url = null
      if (isTest) {
        url = 'http://testrealname.zhihanyun.com/download.html'
      } else {
        url = 'http://realname.zhihanyun.com/download.html'
      }
      if (!this.qrcode) { // 防止 无限生成二维码
        this.qrcode = new QRCode('qrcode', {
          width: 150,
          height: 150,
          text: url, // 需要二维码跳转的地址
          colorDark: 'black', // 前景色
          colorLight: '#fff' // 背景色
        })
      }
      //    qrcode.clear() // 清除二维码
      // qrcode.makeCode('http://www.4399.com') //生成另一个新的二维码
    },
    async _downloadQRCode() {
      this.downQRCodeShow = true
      setTimeout(() => {
        this.getQrcode()
      }, 300)
    },
    beforeDownQRCode() {
      this.downQRCodeShow = false
      // this.qrcode.clear()
      // this.qrcode = null
      this.$refs.cart.drop(this.$refs.qrOcde_h4)
    },
    changeProject(val, bol) { // 刷新 系统管理切换 项目切换 一开始进来不刷新
      const platform = this.projectIdList.filter(item => item.projectId === val) // 赋值 住建部
      this.$store.dispatch('app/selectProjectId', val)
      this.$store.dispatch('app/projectList', platform[0])
      // console.log(platform[0])
      this.$store.dispatch('app/platform', platform[0].platform)
      setProjectId(val)
      // window.location.reload()
      if (!bol) {
        this.reload()
      }
    },
    async _commonProjects() { // 项目列表
      const data = await userProjects()
      if (data.code === 20000) {
        if (data.data.array.length > 0) { // 判断有无项目
          // this.whetherProject = true
          if (this.$route.path.includes('operatingSystemManage')) { // 添加项目时刷新 搜索条件 重新判断
            this.whetherProject = false
          } else {
            this.whetherProject = true
          }
          // console.log(data.data.array)
          this.projectIdList = data.data.array
          this.$nextTick(() => {
            // console.log((getProjectId()), this.projectId, this.getProjectId)
            this.NarProjectId = Number(getProjectId()) || Number(this.projectId) || Number(this.getProjectId)
            this.changeProject(this.NarProjectId, true)
            // console.log(this.NarProjectId)
          })
        } else {
          this.whetherProject = false
        }
      }
    },
    toggleSideBar() {
      this.$store.dispatch('app/toggleSideBar')
    },
    logout() {
      this.$store.dispatch('LogOut').then(() => {
        location.reload() // 为了重新实例化vue-router对象 避免bug
      })
    },
    changePsw() {
      this.visible = true
      this.formData = {
        oldPassword: '',
        password: '',
        comfirmPsw: ''
      }
    },
    close() {
      this.visible = false
    },
    submit() {
      let promise
      this.$refs.form.validate(valid => {
        if (valid) {
          promise = new Promise((resolve, reject) => {
            (async() => {
              try {
                const post = this.$fn.deepClone(this.formData)
                post.oldPassword = md5(post.oldPassword).toUpperCase()
                post.password = md5(post.password).toUpperCase()
                await authResetPassword(post)
                this.$message({
                  type: 'success',
                  message: '修改成功！'
                })
              } catch {
                reject(new Error('Server return error message'))
                return
              }
              resolve(true)
              this.close()
            })()
          }).catch(() => { })
        }
      })
      return promise
    }
  }
}
</script>

<style lang="scss" scoped>
@import "~@/styles/variables.scss";
.shopcart {
  z-index: 10000000 !important;
  position: fixed;
  right: 60px;
  top: 25px;
}
.mt10 {
  margin-top: 10px;
}
.mt_10 {
  margin-top: -10px;
}
.navbar {
  height: 50px;
  // overflow: hidden;
  background: $navBar;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);

  .dialog-footer {
    padding-left: 110px;
  }
  .mw300 {
    min-width: 300px;
  }
  .nav_select {
    ::v-deep .el-input__inner {
      // border-radius: 4px;
      background: #344663;
      border: #344663;
      font-size: 13px;
      color: #fff;
      text-align: right;
    }
  }
  .hamburger-container {
    line-height: 46px;
    height: 100%;
    float: left;
    cursor: pointer;
    transition: background 0.3s;
    -webkit-tap-highlight-color: transparent;

    &:hover {
      background: rgba(0, 0, 0, 0.025);
    }
  }

  .breadcrumb-container {
    float: left;
  }
  .leiHei50 {
    height: 100%;
    line-height: 50px;
  }
  .right-menu {
    position: relative;
    float: right;
    height: 100%;
    // line-height: 50px;
    display: flex;
    align-items: center;
    justify-content: center;
    &:focus {
      outline: none;
    }

    .right-menu-item {
      position: relative;
      display: inline-block;
      padding: 0 8px;
      height: 100%;
      font-size: 18px;
      color: #5a5e66;
      vertical-align: text-bottom;

      &.hover-effect {
        cursor: pointer;
        transition: background 0.3s;

        &:hover {
          background: rgba(0, 0, 0, 0.025);
        }
      }
    }

    .avatar-container {
      margin-right: 30px;

      .avatar-wrapper {
        margin-top: 5px;
        position: relative;

        .user-avatar {
          cursor: pointer;
          width: 40px;
          height: 40px;
          border-radius: 50%;
        }

        .el-icon-caret-bottom {
          cursor: pointer;
          position: absolute;
          right: -20px;
          top: 25px;
          font-size: 12px;
        }
      }
    }
  }
}
</style>
