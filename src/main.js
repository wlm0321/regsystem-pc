import Vue from 'vue'
import 'normalize.css/normalize.css' // A modern alternative to CSS resets
import ElementUI from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css'
import '@/styles/index.scss' // global css
import App from './App'
import store from './store'
import router from './router'
import '@/icons' // icon
import '@/permission' // permission control
import globalFn from '@/utils' // 全局方法
import config from '@/utils/config' // 全局方法
// import * as globalUtils from '@/utils'
import components from '@/components'
import * as filters from '@/filters' // 过滤器
import { allEnums } from '@/utils/enums'
import axios from 'axios'
import less from 'less'
import dataV from '@jiaminghi/data-view'
import * as echarts from 'echarts'
import 'animate.css'

import wow from 'wowjs'
import { getTransitPlatform } from '@/utils/auth'
import { getProjectId } from '@/utils/auth'
Vue.prototype.$wow = wow // 暂时没用到
import 'animate.css'
// 这里需要将样式用起来，

// import Vconsole from 'vconsole'
// const vConsole = new Vconsole()
// export default vConsole
Vue.use(less)
Vue.use(echarts)
Vue.prototype.$axios = axios
Vue.prototype.transitPlatform = getTransitPlatform() || ''
Vue.prototype.getProjectId = getProjectId() || ''
window.axios = axios
import * as directives from '@/utils/directives' // 指令
Object.keys(directives).forEach(key => {
  Vue.directive(key, (directives)[key])
})
Vue.prototype.$enums = allEnums
// 注册全局过滤器
Object.keys(filters).forEach(key => {
  Vue.filter(key, filters[key])
})
// Object.keys(globalUtils).forEach(key => {
//   Vue.prototype[key] = globalUtils[key]
// })
Vue.use(dataV)
Vue.prototype.$fn = globalFn
Vue.prototype.$config = config
// 注册全局组件
Object.keys(components).forEach(key => {
  var name = key.replace(/(\w)/, v => v.toUpperCase()) // 首字母大写
  Vue.component(`${name}`, components[key])
})
// if (process.env.NODE_ENV === 'production') {
//   const { mockXHR } = require('../mock')
//   mockXHR()
// }
// set ElementUI lang to EN
// Vue.use(ElementUI, { locale })
// 如果想要中文版 element-ui，按如下方式声明
Vue.use(ElementUI)
Vue.config.productionTip = false
new Vue({
  el: '#app',
  router,
  store,
  render: h => h(App)
})
