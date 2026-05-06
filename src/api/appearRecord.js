import fetch from '@/utils/fetch'
// 上报记录详情
export function reportRecordInfo(param) {
  return fetch({
    url: '/api/home/user/reportRecord/info',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 重新上报
export function reportRecordAgainReport(param) {
  return fetch({
    url: '/api/home/user/reportRecord/againReport',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 重新上报
export function realTimeImport(param) {
  return fetch({
    url: '/api/home/user/attendance/record/realTime/import',
    method: 'post',
    data: {
      ...param
    }
  })
}
