import request from '@/utils/request'

// 查询搜索内容统计列表
export function listSearchCount(query) {
  return request({
    url: '/information/SearchCount/list',
    method: 'get',
    params: query
  })
}

// 查询搜索内容统计详细
export function getSearchCount(id) {
  return request({
    url: '/information/SearchCount/' + id,
    method: 'get'
  })
}

// 新增搜索内容统计
export function addSearchCount(data) {
  return request({
    url: '/information/SearchCount',
    method: 'post',
    data: data
  })
}

// 修改搜索内容统计
export function updateSearchCount(data) {
  return request({
    url: '/information/SearchCount',
    method: 'put',
    data: data
  })
}

// 删除搜索内容统计
export function delSearchCount(id) {
  return request({
    url: '/information/SearchCount/' + id,
    method: 'delete'
  })
}
