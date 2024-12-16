import request from '@/utils/request'

// 查询政策申请列表
export function listPolicyDeclaration(query) {
  return request({
    url: '/policy/policyDeclaration/list',
    method: 'get',
    params: query
  })
}

// 查询政策申请详细
export function getPolicyDeclaration(id) {
  return request({
    url: '/policy/policyDeclaration/' + id,
    method: 'get'
  })
}

// 新增政策申请
export function addPolicyDeclaration(data) {
  return request({
    url: '/policy/policyDeclaration',
    method: 'post',
    data: data
  })
}

// 修改政策申请
export function updatePolicyDeclaration(data) {
  return request({
    url: '/policy/policyDeclaration',
    method: 'put',
    data: data
  })
}

// 删除政策申请
export function delPolicyDeclaration(id) {
  return request({
    url: '/policy/policyDeclaration/' + id,
    method: 'delete'
  })
}
