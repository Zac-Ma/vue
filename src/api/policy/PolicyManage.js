import request from '@/utils/request'

// 查询政策管理列表
export function listPolicyManage(query) {
  return request({
    url: '/policy/PolicyManage/list',
    method: 'get',
    params: query
  })
}

// 查询政策管理详细
export function getPolicyManage(id) {
  return request({
    url: '/policy/PolicyManage/' + id,
    method: 'get'
  })
}

// 新增政策管理
export function addPolicyManage(data) {
  return request({
    url: '/policy/PolicyManage',
    method: 'post',
    data: data
  })
}

// 修改政策管理
export function updatePolicyManage(data) {
  return request({
    url: '/policy/PolicyManage',
    method: 'put',
    data: data
  })
}

// 删除政策管理
export function delPolicyManage(id) {
  return request({
    url: '/policy/PolicyManage/' + id,
    method: 'delete'
  })
}
