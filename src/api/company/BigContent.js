import request from '@/utils/request'

// 查询大内容存储列表
export function listBigContent(query) {
  return request({
    url: '/company/BigContent/list',
    method: 'get',
    params: query
  })
}

// 查询大内容存储详细
export function getBigContent(id) {
  return request({
    url: '/company/BigContent/' + id,
    method: 'get'
  })
}

// 新增大内容存储
export function addBigContent(data) {
  return request({
    url: '/company/BigContent',
    method: 'post',
    data: data
  })
}

// 修改大内容存储
export function updateBigContent(data) {
  return request({
    url: '/company/BigContent',
    method: 'put',
    data: data
  })
}

// 删除大内容存储
export function delBigContent(id) {
  return request({
    url: '/company/BigContent/' + id,
    method: 'delete'
  })
}
