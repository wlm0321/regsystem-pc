import router from './router'
import store from './store'
import NProgress from 'nprogress' // Progress 进度条
import 'nprogress/nprogress.css'// Progress 进度条样式
import { getToken, removeToken, getProjectId, getTransitPlatform } from '@/utils/auth' // 验权

router.beforeEach((to, from, next) => {
  NProgress.start()
  if (getToken()) {
    if (to.path === '/login') {
      next({ path: '/' })
    } else if (to.path.indexOf('projectDetail') !== -1) {
      next()
    } else {
      console.log(store.getters.name === '')
      if (store.getters.name === '') {
        store.dispatch('GetInfo').then(resp => {
          store.dispatch('GenerateRoutes', resp.data.source).then(() => {
            router.addRoutes(store.getters.addRouters)
            next({ ...to })
          })
        }).catch(() => {
          removeToken()
          next()
        })
      } else {
        console.log(Number(getProjectId()) === 675, to.path !== '/projectScreen/informationExh')
        if (Number(getProjectId()) === 675 && to.path !== '/projectScreen/informationExh' && !getTransitPlatform()) { // 判断第三方项目且不是中天平台登录的 只允许访问大屏
          // console.log(`/projectScreen/informationExh?projectId=${getProjectId()}`)
          next(`/projectScreen/informationExh`)
        } else {
          next()
        }
      }
    }
  } else {
    if (to.path === '/login') {
      next()
    } else if (to.path.indexOf('scaleResult') !== -1) {
      next()
    } else if (to.path.indexOf('forget') !== -1) {
      next()
    } else if (to.path.indexOf('fileChart') !== -1) {
      next()
    } else if (to.path.indexOf('sso') !== -1 && !!to.query.token) {
      next()
    } else if (to.path.indexOf('third/screen') !== -1 && !!to.query.token) {
      next()
    } else {
      next('/login')
      NProgress.done()
    }
  }
})
router.afterEach(() => {
  NProgress.done() // 结束Progress
})
