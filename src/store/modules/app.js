import Cookies from 'js-cookie'
import { getProjectId } from '@/utils/auth'
const state = {
  sidebar: {
    opened: Cookies.get('sidebarStatus') ? !!+Cookies.get('sidebarStatus') : true,
    withoutAnimation: false
  },
  device: 'desktop',
  projectId: getProjectId() || '',
  platform: '', //  101:杭州住建部,102:北京住建部
  projectList: [] // 项目信息
}
const mutations = {
  TOGGLE_SIDEBAR: state => {
    state.sidebar.opened = !state.sidebar.opened
    state.sidebar.withoutAnimation = false
    if (state.sidebar.opened) {
      Cookies.set('sidebarStatus', 1)
    } else {
      Cookies.set('sidebarStatus', 0)
    }
  },
  SELECT_PROJECTID: (state, projectId) => {
    state.projectId = projectId
  },
  CLOSE_SIDEBAR: (state, withoutAnimation) => {
    Cookies.set('sidebarStatus', 0)
    state.sidebar.opened = false
    state.sidebar.withoutAnimation = withoutAnimation
  },
  TOGGLE_DEVICE: (state, device) => {
    state.device = device
  },
  PLATFORM: (state, platform) => {
    state.platform = platform
  },
  PROJECTLIST: (state, projectList) => {
    state.projectList = projectList
  }
}

const actions = {
  selectProjectId({ commit }, projectId) {
    commit('SELECT_PROJECTID', projectId)
  },
  toggleSideBar({ commit }) {
    commit('TOGGLE_SIDEBAR')
  },
  closeSideBar({ commit }, { withoutAnimation }) {
    commit('CLOSE_SIDEBAR', withoutAnimation)
  },
  toggleDevice({ commit }, device) {
    commit('TOGGLE_DEVICE', device)
  },
  platform({ commit }, platform) {
    commit('PLATFORM', platform)
  },
  projectList({ commit }, projectList) {
    commit('PROJECTLIST', projectList)
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}
