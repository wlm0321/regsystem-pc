import fetch from '@/utils/fetch'
// 参建单位新增
export function labourAdd(param) {
  return fetch({
    url: '/api/home/user/labour/add',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 参建单位编辑
export function labourEdit(param) {
  return fetch({
    url: '/api/home/user/labour/edit',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 参建单位详情
export function labourInfo(param) {
  return fetch({
    url: '/api/home/user/labour/info',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 参建单位归档
export function labourStatus(param) {
  return fetch({
    url: '/api/home/user/labour/data/status',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 参建单位数据上报
export function labourReport(param) {
  return fetch({
    url: '/api/home/user/labour/data/report',
    method: 'post',
    data: {
      ...param
    }
  })
}
