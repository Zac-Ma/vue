import request from '@/utils/request'

// 查询资质信息列表
export function listCompanyQualification(query) {
  return request({
    url: '/company/CompanyQualification/list',
    method: 'get',
    params: query
  })
}

// 查询资质信息详细
export function getCompanyQualification(ID) {
  return request({
    url: '/company/CompanyQualification/' + ID,
    method: 'get'
  })
}

// 新增资质信息
export function addCompanyQualification(data) {
  return request({
    url: '/company/CompanyQualification',
    method: 'post',
    data: data
  })
}

// 修改资质信息
export function updateCompanyQualification(data) {
  return request({
    url: '/company/CompanyQualification',
    method: 'put',
    data: data
  })
}

// 删除资质信息
export function delCompanyQualification(ID) {
  return request({
    url: '/company/CompanyQualification/' + ID,
    method: 'delete'
  })
}

// 查询信息列表(根据登录信息的creditCode)
export function listCompanyQualificationByCreditCode(query) {
  return request({
    url: '/company/CompanyQualification/listByCreditCode',
    method: 'get',
    params: query
  })
}