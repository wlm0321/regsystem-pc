import fetch from '@/utils/fetch'
// 设备新增
export function equipmentAdd(param) {
  return fetch({
    url: '/api/home/user/equipment/add',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 设备编辑
export function equipmentEdit(param) {
  return fetch({
    url: '/api/home/user/equipment/edit',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 设备删除
export function equipmentDelete(param) {
  return fetch({
    url: '/api/home/user/equipment/delete',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 设备删除
export function equipmentinfo(param) {
  return fetch({
    url: '/api/home/user/equipment/info',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 设备授权
export function equipmentAuthorization(param) {
  return fetch({
    url: '/api/home/user/equipment/authorization',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 设备批量授权
export function equipmentBatchAuthorization(param) {
  return fetch({
    url: '/api/home/user/equipment/batch/authorization',
    method: 'post',
    data: {
      ...param
    }
  })
}
