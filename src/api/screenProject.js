import fetch from '@/utils/fetch'
// 大屏实时考勤人员变动情况
export function screenRealTimeList(param) {
  return fetch({
    url: '/api/home/user/screen/realTime/list',
    method: 'post',
    data: {
      ...param
    }
  })
}

// 大屏工种考勤情况
export function screenWorkTypeList(param) {
  return fetch({
    url: '/api/home/user/screen/project/workType/list',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 大屏班组考勤情况
export function screenTeamList(param) {
  return fetch({
    url: '/api/home/user/screen/project/team/list',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 大屏实时考勤人员变动情况
export function screenReportList(param) {
  return fetch({
    url: '/api/home/user/screen/project/report/list',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 大屏实时大屏人员籍贯统计
export function screenPlaceStatisticList(param) {
  return fetch({
    url: '/api/home/user/screen/project/staff/placeStatistic',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 大屏项目考勤汇总
export function screenStatisticList(param) {
  return fetch({
    url: '/api/home/user/screen/project/statistic',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 大屏人员年龄段统计
export function screenAgeStatisticList(param) {
  return fetch({
    url: '/api/home/user/screen/project/staff/ageStatistic',
    method: 'post',
    data: {
      ...param
    }
  })
}
