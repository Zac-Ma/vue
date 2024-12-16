import request from '@/utils/request'

// 查询企业经营情况信息列表
export function listCompanyOperate(query) {
  return request({
    url: '/company/CompanyOperate/list',
    method: 'get',
    params: query
  })
}

// 查询企业经营情况信息详细
export function getCompanyOperate(ID) {
  return request({
    url: '/company/CompanyOperate/' + ID,
    method: 'get'
  })
}

// 新增企业经营情况信息
export function addCompanyOperate(data) {
  return request({
    url: '/company/CompanyOperate',
    method: 'post',
    data: data
  })
}

// 修改企业经营情况信息
export function updateCompanyOperate(data) {
  return request({
    url: '/company/CompanyOperate',
    method: 'put',
    data: data
  })
}

// 删除企业经营情况信息
export function delCompanyOperate(ID) {
  return request({
    url: '/company/CompanyOperate/' + ID,
    method: 'delete'
  })
}

// 查询信息列表(根据登录信息的creditCode)
export function listCompanyOperateByCreditCode(query) {
  return request({
    url: '/company/CompanyOperate/listByCreditCode',
    method: 'get',
    params: query
  })
}