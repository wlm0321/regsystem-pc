import fetch from '@/utils/fetch'

export function forgetPsw(param) {
  return fetch({
    url: '/person/password/forget',
    method: 'post',
    data: {
      ...param
    }
  })
}
