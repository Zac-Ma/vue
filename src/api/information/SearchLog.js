import request from '@/utils/request'

// 查询搜索日志记录列表
export function listSearchLog(query) {
  return request({
    url: '/information/SearchLog/list',
    method: 'get',
    params: query
  })
}

// 查询搜索日志记录详细
export function getSearchLog(id) {
  return request({
    url: '/information/SearchLog/' + id,
    method: 'get'
  })
}

// 新增搜索日志记录
export function addSearchLog(data) {
  return request({
    url: '/information/SearchLog',
    method: 'post',
    data: data
  })
}

// 修改搜索日志记录
export function updateSearchLog(data) {
  return request({
    url: '/information/SearchLog',
    method: 'put',
    data: data
  })
}

// 删除搜索日志记录
export function delSearchLog(id) {
  return request({
    url: '/information/SearchLog/' + id,
    method: 'delete'
  })
}
