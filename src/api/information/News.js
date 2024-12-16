import request from '@/utils/request'

// 查询新闻信息列表
export function listNews(query) {
  return request({
    url: '/information/News/list',
    method: 'get',
    params: query
  })
}

// 查询新闻信息详细
export function getNews(ID) {
  return request({
    url: '/information/News/' + ID,
    method: 'get'
  })
}

// 新增新闻信息
export function addNews(data) {
  return request({
    url: '/information/News',
    method: 'post',
    data: data
  })
}

// 修改新闻信息
export function updateNews(data) {
  return request({
    url: '/information/News',
    method: 'put',
    data: data
  })
}

// 删除新闻信息
export function delNews(ID) {
  return request({
    url: '/information/News/' + ID,
    method: 'delete'
  })
}
