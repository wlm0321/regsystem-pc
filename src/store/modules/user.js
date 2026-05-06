import {
  login,
  logout,
  getInfo,
  ssoLogin,
  tmpToken
} from '@/api/login'
import md5 from 'js-md5'
import Vue from 'vue'
import { setProjectId, setPersonnelFirstHint } from '@/utils/auth'
//  getPersonnelFirstHint
import {
  getToken,
  removeToken,
  setToken,
  removeProjectId,
  setTransitPlatform,
  removeTransitPlatform
} from '@/utils/auth'
const user = {
  state: {
    token: getToken(),
    name: '',
    avatar: '',
    email: '',
    roles: [],
    roleName: '',
    rootId: '',
    userInfo: ''
  },
  mutations: {
    SET_TOKEN: (state, token) => {
      state.token = token
    },
    SET_USERINFO: (state, data) => {
      state.userInfo = data
    },
    SET_NAME: (state, name) => {
      state.name = name
    },
    SET_MOBILE: (state, mobile) => {
      state.mobile = mobile
    },
    SET_EMAIL: (state, email) => {
      state.email = email
    },
    SET_ROLE_NAME: (state, roleName) => {
      state.roleName = roleName
    },
    SET_AVATAR: (state, avatar) => {
      state.avatar = avatar
    },
    SET_ROLES: (state, roles) => {
      state.roles = roles
    },
    SET_ROOTID: (state, data) => {
      state.rootId = data
    }
  },

  actions: {
    SshLogin({
      commit
    }, userInfo) { // 免登录
      return new Promise((resolve, reject) => {
        // const token = decodeURIComponent(userInfo.token)
        ssoLogin(userInfo).then(response => {
          commit('SET_USERINFO', response.data)
          commit('SET_TOKEN', response.data.token)
          this.dispatch('app/selectProjectId', response.data.projectId)
          setPersonnelFirstHint(1)
          setTransitPlatform(response.data.token) // 中天平台的token
          Vue.prototype.transitPlatform = response.data.token
          Vue.prototype.getProjectId = response.data.projectId
          setProjectId(response.data.projectId)
          setToken(response.data.token)
          resolve()
        }).catch(error => {
          reject(error)
        })
      })
    },
    tmpTokenLogin({
      commit
    }, userInfo) { // 免登录
      return new Promise((resolve, reject) => {
        // const token = decodeURIComponent(userInfo.token)
        tmpToken(userInfo).then(response => {
          commit('SET_TOKEN', response.data.token)
          this.dispatch('app/selectProjectId', 675)
          Vue.prototype.transitPlatform = response.data.token
          Vue.prototype.getProjectId = 675
          setProjectId(675)
          setToken(response.data.token)
          resolve()
        }).catch(error => {
          reject(error)
        })
      })
    },
    // 登录
    Login({
      commit
    }, userInfo) {
      const username = userInfo.username.trim()
      return new Promise((resolve, reject) => {
        login(username, md5(userInfo.password).toUpperCase()).then(response => {
          commit('SET_USERINFO', response.data)
          commit('SET_TOKEN', response.data.token)
          setToken(response.data.token)
          // if (!getPersonnelFirstHint()) {
          //   setPersonnelFirstHint(1) // 用户第一次登陆网页端时，弹窗提示需要下载app来进行人员录入，第二次不会进行提示。 2、二维码会收缩到左上角头像下方的位置
          // }
          setPersonnelFirstHint(1)
          removeTransitPlatform()
          resolve()
        }).catch(error => {
          reject(error)
        })
      })
    },
    // 获取用户信息
    GetInfo({
      commit,
      state
    }) {
      return new Promise((resolve, reject) => {
        getInfo().then(response => {
          const data = response.data
          commit('SET_NAME', data.username)
          commit('SET_USERINFO', response.data)
          commit('SET_TOKEN', response.data.token)
          resolve(response)
        }).catch(error => {
          reject(error)
        })
      })
    },

    // 登出
    LogOut({
      commit,
      state
    }) {
      return new Promise((resolve, reject) => {
        logout().then(() => {
          // commit('SET_TOKEN', '')
          commit('SET_NAME', '')
          removeToken()
          removeProjectId()
          resolve()
        }).catch(error => {
          reject(error)
        })
      })
    },

    // 前端 登出
    FedLogOut({
      commit
    }) {
      return new Promise(resolve => {
        commit('SET_NAME', '')
        removeToken()
        resolve()
      })
    }
  }
}

export default user
