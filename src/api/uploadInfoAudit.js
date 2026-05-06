import fetch from '@/utils/fetch'
// 临时工表详情
export function temporaryStaffInfo(param) {
  return fetch({
    url: '/api/home/user/temporaryStaff/info',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 临时工表编辑
export function temporaryStaffEdit(param) {
  return fetch({
    url: '/api/home/user/temporaryStaff/edit',
    method: 'post',
    data: {
      ...param
    }
  })
}
