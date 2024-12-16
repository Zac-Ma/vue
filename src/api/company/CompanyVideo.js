import request from '@/utils/request'

// 查询企业视频列表
export function listCompanyVideo(query) {
  return request({
    url: '/company/CompanyVideo/list',
    method: 'get',
    params: query
  })
}

// 查询企业视频详细
export function getCompanyVideo(ID) {
  return request({
    url: '/company/CompanyVideo/' + ID,
    method: 'get'
  })
}

// 新增企业视频
export function addCompanyVideo(data) {
  return request({
    url: '/company/CompanyVideo',
    method: 'post',
    data: data
  })
}

// 修改企业视频
export function updateCompanyVideo(data) {
  return request({
    url: '/company/CompanyVideo',
    method: 'put',
    data: data
  })
}

// 删除企业视频
export function delCompanyVideo(ID) {
  return request({
    url: '/company/CompanyVideo/' + ID,
    method: 'delete'
  })
}

// 查询信息列表(根据登录信息的creditCode)
export function listCompanyVideoByCreditCode(query) {
  return request({
    url: '/company/CompanyVideo/listByCreditCode',
    method: 'get',
    params: query
  })
}