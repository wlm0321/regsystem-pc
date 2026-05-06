import fetch from '@/utils/fetch'
// 员工新增
export function staffAdd(param) {
  return fetch({
    url: '/api/home/user/staff/add',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 员工编辑
export function staffEdit(param) {
  return fetch({
    url: '/api/home/user/staff/edit',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 员工详情
export function staffInfo(param) {
  return fetch({
    url: '/api/home/user/staff/info',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 员工调配
export function staffAllocate(param) {
  return fetch({
    url: '/api/home/user/staff/allocate',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 员工删除
export function staffDelete(param) {
  return fetch({
    url: '/api/home/user/staff/delete',
    method: 'post',
    data: {
      ...param
    }
  })
}

// 员工批量调配
export function staffBatchAllocate(param) {
  return fetch({
    url: '/api/home/user/staff/batch/allocate',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 员工批量离职
export function staffBatchStaffStatus(param) {
  return fetch({
    url: '/api/home/user/staff/batch/staffStatus',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 员工批量离职
export function staffStaffStatus(param) {
  return fetch({
    url: '/api/home/user/staff/staffStatus',
    method: 'post',
    data: {
      ...param
    }
  })
}

// 员工批量授权
export function staffBatchBind(param) {
  return fetch({
    url: '/api/home/user/staff/batch/bind',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 员工授权
export function staffBind(param) {
  return fetch({
    url: '/api/home/user/staff/bind',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 员工批量数据上报
export function staffBatchReport(param) {
  return fetch({
    url: '/api/home/user/staff/batch/data/report',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 员工数据上报
export function staffReport(param) {
  return fetch({
    url: '/api/home/user/staff/data/report',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 员工ic卡绑定
export function staffEntranceCard(param) {
  return fetch({
    url: '/api/home/user/staff/entrance/card/bind',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 员工ic卡绑定
export function staffExport(param) {
  return fetch({
    url: '/api/home/user/staff/export',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 数据同步
export function synchronization(param) {
  return fetch({
    url: '/api/home/user/staff/data/synchronization',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 授权详情列表
export function authorizationInfo(param) {
  return fetch({
    url: '/api/home/user/staff/authorization/info',
    method: 'post',
    data: {
      ...param
    }
  })
}

// 人员库列表
export function personList(param) {
  return fetch({
    url: '/api/home/user/person/list',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 体检记录详情
export function healthRecordInfo(param) {
  return fetch({
    url: '/api/home/user/staff/healthRecord/info',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 第三方同步接口
export function projectDataSync(param) {
  return fetch({
    url: '/api/home/user/project/dataSync',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 员工导入
export function staffImportStaff(param) {
  return fetch({
    url: '/api/home/user/staff/importStaff',
    method: 'post',
    data: {
      ...param
    }
  })
}
