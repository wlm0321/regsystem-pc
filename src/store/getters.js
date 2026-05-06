const getters = {
  sidebar: state => state.app.sidebar,
  device: state => state.app.device,
  token: state => state.user.token,
  avatar: state => state.user.avatar,
  name: state => state.user.name,
  userInfo: state => state.user.userInfo,
  projectId: state => state.app.projectId,
  // projectEdit: state => state.app.projectEdit,
  platform: state => state.app.platform,
  navBarProjectList: state => state.app.projectList,
  permission_routers: state => state.permission.routers,
  addRouters: state => state.permission.addRouters
}
export default getters
