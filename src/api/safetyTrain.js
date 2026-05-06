import fetch from '@/utils/fetch'
// 安全培训新增
export function trainingAdd(param) {
  return fetch({
    url: '/api/home/user/training/add',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 安全培训编辑
export function trainingEdit(param) {
  return fetch({
    url: '/api/home/user/training/edit',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 安全培训详情
export function trainingInfo(param) {
  return fetch({
    url: '/api/home/user/training/info',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 安全培训归档
export function trainingArchive(param) {
  return fetch({
    url: '/api/home/user/training/archive',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 安全培训上报
export function trainingReport(param) {
  return fetch({
    url: '/api/home/user/training/report',
    method: 'post',
    data: {
      ...param
    }
  })
}
