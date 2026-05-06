import fetch from '@/utils/fetch'
// 参建班组新增
export function teamAdd(param) {
  return fetch({
    url: '/api/home/user/team/add',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 参建班组详情
export function teamInfo(param) {
  return fetch({
    url: '/api/home/user/team/info',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 参建班组编辑
export function teamEdit(param) {
  return fetch({
    url: '/api/home/user/team/edit',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 参建班组归档
export function teamStatus(param) {
  return fetch({
    url: '/api/home/user/team/data/status',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 班组数据上报
export function teamDataReport(param) {
  return fetch({
    url: '/api/home/user/team/data/report',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 项目与班组关系表编辑
export function teamRelationEdit(param) {
  return fetch({
    url: '/api/home/user/team/edit',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 班组删除
export function teamDelete(param) {
  return fetch({
    url: '/api/home/user/team/delete',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 班组人员检查
export function teamCheck(param) {
  return fetch({
    url: '/api/home/user/team/check',
    method: 'post',
    data: {
      ...param
    }
  })
}
// // 班组删除
// export function teamDelete(param) {
//   return fetch({
//     url: '/api/home/admin/team/delete',
//     method: 'post',
//     data: {
//       ...param
//     }
//   })
// }
// 班组人员检查
// export function teamCheck(param) {
//   return fetch({
//     url: '/api/home/admin/team/check',
//     method: 'post',
//     data: {
//       ...param
//     }
//   })
// }
