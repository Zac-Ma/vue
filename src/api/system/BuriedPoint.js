import request from '@/utils/request'

// 查询埋点信息列表
export function listBuriedPoint(query) {
  return request({
    url: '/system/BuriedPoint/list',
    method: 'get',
    params: query
  })
}

// 查询埋点信息详细
export function getBuriedPoint(id) {
  return request({
    url: '/system/BuriedPoint/' + id,
    method: 'get'
  })
}

// 新增埋点信息
export function addBuriedPoint(data) {
  return request({
    url: '/system/BuriedPoint',
    method: 'post',
    data: data
  })
}

// 修改埋点信息
export function updateBuriedPoint(data) {
  return request({
    url: '/system/BuriedPoint',
    method: 'put',
    data: data
  })
}

// 删除埋点信息
export function delBuriedPoint(id) {
  return request({
    url: '/system/BuriedPoint/' + id,
    method: 'delete'
  })
}
