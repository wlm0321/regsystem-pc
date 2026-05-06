import fetch from '@/utils/fetch'
// 应用新增
export function organizeAdd(param) {
  return fetch({
    url: '/api/community/organize/add',
    method: 'post',
    data: {
      ...param
    }
  })
}

// 应用编辑
export function organizeEdit(param) {
  return fetch({
    url: '/api/community/organize/edit',
    method: 'post',
    data: {
      ...param
    }
  })
}

// 应用删除
export function organizeDelete(param) {
  return fetch({
    url: '/api/community/organize/delete',
    method: 'post',
    data: {
      ...param
    }
  })
}

// 应用详情
export function organizeInfo(param) {
  return fetch({
    url: '/api/community/organize/info',
    method: 'post',
    data: {
      ...param
    }
  })
}

// 方案列表
export function organizeSchemeList(param) {
  return fetch({
    url: '/api/user/organize/schemeList',
    method: 'post',
    data: {
      ...param
    }
  })
}
