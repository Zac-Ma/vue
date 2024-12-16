import request from '@/utils/request'

// 查询软件著作权信息列表
export function listCompanyCopyrights(query) {
  return request({
    url: '/company/CompanyCopyrights/list',
    method: 'get',
    params: query
  })
}

// 查询软件著作权信息详细
export function getCompanyCopyrights(ID) {
  return request({
    url: '/company/CompanyCopyrights/' + ID,
    method: 'get'
  })
}

// 新增软件著作权信息
export function addCompanyCopyrights(data) {
  return request({
    url: '/company/CompanyCopyrights',
    method: 'post',
    data: data
  })
}

// 修改软件著作权信息
export function updateCompanyCopyrights(data) {
  return request({
    url: '/company/CompanyCopyrights',
    method: 'put',
    data: data
  })
}

// 删除软件著作权信息
export function delCompanyCopyrights(ID) {
  return request({
    url: '/company/CompanyCopyrights/' + ID,
    method: 'delete'
  })
}

// 查询信息列表(根据登录信息的creditCode)
export function listCompanyCopyrightsByCreditCode(query) {
  return request({
    url: '/company/CompanyCopyrights/listByCreditCode',
    method: 'get',
    params: query
  })
}