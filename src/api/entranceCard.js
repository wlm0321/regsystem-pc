import fetch from '@/utils/fetch'
// 员工ic卡绑定
export function entranceCardBind(param) {
  return fetch({
    url: '/api/home/user/staff/entrance/card/bind',
    method: 'post',
    data: {
      ...param
    }
  })
}
