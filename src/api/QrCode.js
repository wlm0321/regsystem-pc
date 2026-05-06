import fetch from '@/utils/fetch'
// 项目二维码编辑
export function qRCodeRecordEdit(param) {
  return fetch({
    url: '/api/home/user/qRCodeRecord/edit',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 项目二维码创建
export function qRCodeRecordAdd(param) {
  return fetch({
    url: '/api/home/user/qRCodeRecord/add',
    method: 'post',
    data: {
      ...param
    }
  })
}
