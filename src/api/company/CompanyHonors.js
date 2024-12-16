import request from '@/utils/request'

// 查询公司荣誉列表
export function listCompanyHonors(query) {
  return request({
    url: '/company/CompanyHonors/list',
    method: 'get',
    params: query
  })
}

// 查询公司荣誉详细
export function getCompanyHonors(ID) {
  return request({
    url: '/company/CompanyHonors/' + ID,
    method: 'get'
  })
}

// 新增公司荣誉
export function addCompanyHonors(data) {
  return request({
    url: '/company/CompanyHonors',
    method: 'post',
    data: data
  })
}

// 修改公司荣誉
export function updateCompanyHonors(data) {
  return request({
    url: '/company/CompanyHonors',
    method: 'put',
    data: data
  })
}

// 删除公司荣誉
export function delCompanyHonors(ID) {
  return request({
    url: '/company/CompanyHonors/' + ID,
    method: 'delete'
  })
}

// 查询信息列表(根据登录信息的creditCode)
export function listCompanyHonorsByCreditCode(query) {
  return request({
    url: '/company/CompanyHonors/listByCreditCode',
    method: 'get',
    params: query
  })
}