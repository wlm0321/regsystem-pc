import fetch from '@/utils/fetch'
// 企业新增
export function organizeAdd(param) {
  return fetch({
    url: '/api/home/user/organize/add',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 企业详情
export function organizeInfo(param) {
  return fetch({
    url: '/api/home/user/organize/info',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 企业编辑
export function organizeEdit(param) {
  return fetch({
    url: '/api/home/user/organize/edit',
    method: 'post',
    data: {
      ...param
    }
  })
}
