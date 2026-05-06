import fetch from '@/utils/fetch'
// 项目考勤报表导出 日考勤
export function dailyExport(param) {
  return fetch({
    url: '/api/home/user/attendance/record/daily/export',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 实时考勤记录导出  导出考勤明细
export function realTimeExport(param) {
  return fetch({
    url: '/api/home/user/attendance/record/realTime/export',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 住建考勤导入
export function realTimeImportPlatform(param) {
  return fetch({
    url: '/api/home/user/attendance/record/realTime/import/platform',
    method: 'post',
    data: {
      ...param
    }
  })
}
