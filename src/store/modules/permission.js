import {
  asyncRoutes,
  constantRoutes
} from '@/router/index'
import asyncTranstRoutes from '@/router/components/transitPlatform'
import { getTransitPlatform } from '@/utils/auth'
import store from '@/store'
/**
 * 通过meta.role判断是否与当前用户权限匹配
 * @param roles
 * @param route
 */
function hasPremission(route, roles) { // roles-路由 meta.code数组
  if (route.meta && route.meta.code) {
    // 需要权限
    // return roles.indexOf(route.meta.code) >= 0
    // if(typeof route.meta.code === 'string'){
    //   if(roles.indexOf(route.meta.code) !=-1 && ){ // 存在code

    //   }
    // }
    if (roles.includes('101') && store.getters.userInfo.origin !== 1 && route.path.includes('/operatingSystemManage')) { // 只有admin能看到系统管理吗
      return false
    }
    return typeof route.meta.code === 'string'
      ? roles.indexOf(route.meta.code) >= 0
      : roles.some(code => route.meta.code.indexOf(code) >= 0)
  } else {
    return true
  }
}

/**
 * 递归过滤异步路由表，返回符合用户角色权限的路由表
 * @param asyncRoutes
 * @param asyncTranstRoutes
 * @param roles
 */
function filterAsyncRouter(asyncRoutes, roles) {
  const accessedRouters = asyncRoutes.filter(route => {
    if (hasPremission(route, roles)) { // 有权限
      if (route.children && route.children.length > 0) {
        route.children = filterAsyncRouter(route.children, roles)
      }
      return true
    }
    return false
  })
  return accessedRouters
}

const permission = {
  state: {
    routers: constantRoutes,
    addRouters: [],
    accessCodes: []
  },
  mutations: {
    SET_ROUTERS: (state, routers) => {
      state.addRouters = routers
      state.routers = constantRoutes.concat(routers)
    },
    SET_ACCESSCODES: (state, data) => {
      state.accessCodes = data
    }
  },
  actions: {
    GenerateRoutes({
      commit
    }, data) {
      return new Promise(resolve => {
        const permissionList = []
        // console.log(data)
        if (data) {
          let dataList = []
          if (Object.prototype.toString.call(data) === '[object Number]') {
            dataList.push(data.toString())
          } else {
            dataList = data
          }
          // console.log(dataList)
          dataList.map(v => {
            permissionList.push(v)
          })
          commit('SET_ACCESSCODES', data) // data ==accessCodes // 存权限code
        }
        let routes = null
        if (getTransitPlatform()) {
          routes = asyncTranstRoutes
        } else {
          routes = asyncRoutes
        }
        const route = routes
        const accessedRouters = filterAsyncRouter(route, permissionList)
        // if (getTransitPlatform()) {
        //   accessedRouters[0].redirect = accessedRouters[1].redirect
        // } else {
        //   accessedRouters[0].redirect = accessedRouters[1].children[0].redirect
        // }
        accessedRouters[0].redirect = accessedRouters[1].children[0].redirect ? accessedRouters[1].children[0].redirect : accessedRouters[1].redirect // 后者 中天平台登录transitPlatform
        // console.log(accessedRouters[0].redirect)
        // console.log(accessedRouters)
        commit('SET_ROUTERS', accessedRouters)
        resolve()
      })
    }
  }
}
export default permission
