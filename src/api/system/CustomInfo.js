import request from '@/utils/request'

// 查询客户信息列表
export function listCustomInfo(query) {
  return request({
    url: '/system/CustomInfo/list',
    method: 'get',
    params: query
  })
}

// 查询客户信息详细
export function getCustomInfo(ID) {
  return request({
    url: '/system/CustomInfo/' + ID,
    method: 'get'
  })
}

// 新增客户信息
export function addCustomInfo(data) {
  return request({
    url: '/system/CustomInfo',
    method: 'post',
    data: data
  })
}

// 修改客户信息
export function updateCustomInfo(data) {
  return request({
    url: '/system/CustomInfo',
    method: 'put',
    data: data
  })
}

// 删除客户信息
export function delCustomInfo(ID) {
  return request({
    url: '/system/CustomInfo/' + ID,
    method: 'delete'
  })
}
