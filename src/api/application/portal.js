import request from '@/utils/request'

// 查询门户参数配置列表
export function listPortal(query) {
  return request({
    url: '/application/portal/list',
    method: 'get',
    params: query
  })
}

// 查询门户参数配置详细
export function getPortal(configId) {
  return request({
    url: '/application/portal/' + configId,
    method: 'get'
  })
}

// 新增门户参数配置
export function addPortal(data) {
  return request({
    url: '/application/portal',
    method: 'post',
    data: data
  })
}

// 修改门户参数配置
export function updatePortal(data) {
  return request({
    url: '/application/portal',
    method: 'put',
    data: data
  })
}

// 删除门户参数配置
export function delPortal(configId) {
  return request({
    url: '/application/portal/' + configId,
    method: 'delete'
  })
}
