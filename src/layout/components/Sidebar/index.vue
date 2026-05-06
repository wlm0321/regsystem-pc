<template>
  <div :class="{'has-logo':showLogo}">
    <logo v-if="showLogo && !transitPlatform" :collapse="isCollapse" />
    <el-scrollbar wrap-class="scrollbar-wrapper">
      <template v-if="transitPlatform">
        <el-menu :default-active="activeMenu" :collapse="isCollapse" :text-color="variables.transitMenuText" :unique-opened="true" :active-text-color="variables.transitActiveMenuText" :collapse-transition="false" mode="horizontal">
          <el-col :span="20" class="flex">
            <sidebar-item v-for="route in permission_routers" :key="route.path" :item="route" :base-path="route.path" class="sub-item" />
          </el-col>
          <el-col :span="4">
            <div class="text-r mr5">
              <shop-cart ref="cart" class="shopcart" />
              <el-button class="transit-butDown" @click="_downloadQRCode()"><svg-icon icon-class="xiazai1" class="mr5" font-size="18px" />中天实名制app下载</el-button>
            </div>
          </el-col>
        </el-menu>
      </template>
      <template v-else>
        <el-menu :default-active="activeMenu" :collapse="isCollapse" :background-color="variables.menuBg" :text-color="variables.menuText" :unique-opened="true" :active-text-color="variables.menuActiveText" :collapse-transition="false" mode="vertical">
          <sidebar-item v-for="route in permission_routers" :key="route.path" :item="route" :base-path="route.path" />
        </el-menu>
      </template>
    </el-scrollbar>
    <el-dialog title="提示" :visible.sync="downQRCodeShow" width="20%" center :modal-append-to-body="false" :before-close="beforeDownQRCode" class="qrCodeDialog">
      <div class="qrcode_down">
        <h4 ref="qrOcde_h4" class="mt10 qrOcde_hint ">扫一扫二维码下载【中天实名制APP】</h4>
        <h4 class="qrOcde_hint ">对劳务工人信息进行录入</h4>
        <div id="qrcode" ref="qrcode" class="qrcode_narbar dis-flex-cen" />
      </div>
    </el-dialog>
  </div>
</template>

<script>
import ShopCart from '@/components/shopBall/index.vue'
import { mapGetters } from 'vuex'
import Logo from './Logo'
import SidebarItem from './SidebarItem'
import variables from '@/styles/variables.scss'
import QRCode from 'qrcodejs2' // 引入qrcode

export default {
  components: { SidebarItem, Logo, ShopCart },
  data() {
    return {
      transitPlatform: this.transitPlatform,
      downQRCodeShow: false,
      qrcode: null
    }
  },
  computed: {
    ...mapGetters([
      'sidebar',
      'permission_routers'
    ]),
    routes() {
      return this.$router.options.routes
    },
    activeMenu() {
      const route = this.$route
      const { meta, path } = route
      // if set path, the sidebar will highlight the path you set
      if (meta.activeMenu) {
        return meta.activeMenu
      }
      return path
    },
    showLogo() {
      return this.$store.state.settings.sidebarLogo
    },
    variables() {
      return variables
    },
    isCollapse() {
      return !this.sidebar.opened
    }
  },
  mounted() {
  },
  methods: {
    beforeDownQRCode() {
      this.downQRCodeShow = false
      this.$refs.cart.drop(this.$refs.qrOcde_h4)
    },
    async _downloadQRCode() {
      this.downQRCodeShow = true
      setTimeout(() => {
        this.getQrcode()
      }, 300)
    },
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
    }
  }
}
</script>
<style lang="scss" scoped>
  .sub-item {
  height: 40px;
  box-sizing: border-box;
      overflow: hidden;
  ::v-deep .el-menu-item {
    border: 1px solid #52a2dd;
     border-left: 0;
    box-sizing: border-box;
    height: 40px;
  }
}
.shopcart{
  z-index: 10000000!important;
  position: fixed;
  right: 60px;
  top: 25px ;
}
.transit-butDown{
  background: #EB1E63;
  border: 1px solid #EB1E63;
  color: #fff;
}
</style>
