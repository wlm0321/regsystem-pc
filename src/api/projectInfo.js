import fetch from '@/utils/fetch'
// 项目新增
export function projectAdd(param) {
  return fetch({
    url: '/api/home/user/project/add',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 项目编辑
export function projectEdit(param) {
  return fetch({
    url: '/api/home/user/project/edit',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 项目详情
export function projectInfo(param) {
  return fetch({
    url: '/api/home/user/project/info',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 用户有权限的项目列表
export function userProjects(param) {
  return fetch({
    url: '/api/home/user/project/userProjects',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 实名制上报信息 编辑
export function editPlatform(param) {
  return fetch({
    url: '/api/home/user/project/editPlatform',
    method: 'post',
    data: {
      ...param
    }
  })
}
