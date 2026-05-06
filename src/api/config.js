import fetch from '@/utils/fetch'

export function ossToken() {
  return fetch({
    url: '/api/home/common/oss/token',
    method: 'post'
  })
}
// 获取地区

export function getArea() {
  return fetch({
    url: '/api/home/common/areaTree',
    method: 'post'
  })
}
// 枚举列表 可用值:101:合同期限类型,102:文化程度,103:数据状态,104:工程类型,105:人员证件类型,106:参建单位类型,107:项目状态,108:建筑用途类型,109:实名制平台,110:上报类别,111:上报状态,112:性别,113:工人进退场类型,114:员工状态,115:培训类型,116:工人类型,117:工种类型147:住建平台
export function commonEnums(param) {
  return fetch({
    url: '/api/home/common/enums',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 根据住建部6.4枚举列表 可用值:  201 参建单位类型 | 301, "班组类型" | 401, "工人类型" | 402, "工种类型" | 403, "政治面貌" | 404, "人员证件类型" |  405, "性别" | 406, "文化程度" | 407, "技能等级" | 408, "技能证书" | 409,"民族"
export function enumsForPlatform(param) {
  return fetch({
    url: '/api/home/common/enumsForPlatform',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 项目列表
export function commonProjects(param) {
  return fetch({
    url: '/api/home/common/projects',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 参见单位列表
export function commonLabours(param) {
  return fetch({
    url: '/api/home/common/labours',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 企业列表
export function commonOrganizes(param) {
  return fetch({
    url: '/api/home/common/organizes',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 项目下单位人员树
export function projectLabourStaffTree(param) {
  return fetch({
    url: '/api/home/common/projectLabourStaffTree',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 参见单位班组树列表
export function labourTeamTree(param) {
  return fetch({
    url: '/api/home/common/labour/team/tree',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 员工基础信息列表
export function commonStaffs(param) {
  return fetch({
    url: '/api/home/common/staffs',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 参见单位班组树列表
export function projectTeamTree(param) {
  return fetch({
    url: '/api/home/common/project/labour/team/tree',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 项目考勤报表导出
export function reportExporting(param) {
  return fetch({
    url: '/api/home/user/attendance/record/project/report/exporting',
    method: 'post',
    data: {
      ...param
    }
  })
}

// app下载链接
export function downloadIndex(param) {
  return fetch({
    url: '/api/home/app/index/download',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 住建平台数据结构字段对应表列表 必填字段
export function realNamePlatformFiled(param) {
  return fetch({
    url: '/api/home/user/realNamePlatformFiled/list',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 住建平台配置表详情
export function realNamePlatformConfigInfo(param) {
  return fetch({
    url: '/api/home/user/realNamePlatformConfig/info',
    method: 'post',
    data: {
      ...param
    }
  })
}
