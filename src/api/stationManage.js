import fetch from '@/utils/fetch'
// 岗位表编辑
export function userJobRecordEdit(param) {
  return fetch({
    url: '/api/home/userJobRecord/edit',
    method: 'post',
    data: {
      ...param
    }
  })
}

