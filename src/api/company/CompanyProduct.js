import request from '@/utils/request'

// 查询企业产品信息列表
export function listCompanyProduct(query) {
  return request({
    url: '/company/CompanyProduct/list',
    method: 'get',
    params: query
  })
}

// 查询企业产品信息详细
export function getCompanyProduct(ID) {
  return request({
    url: '/company/CompanyProduct/' + ID,
    method: 'get'
  })
}

// 新增企业产品信息
export function addCompanyProduct(data) {
  return request({
    url: '/company/CompanyProduct',
    method: 'post',
    data: data
  })
}

// 修改企业产品信息
export function updateCompanyProduct(data) {
  return request({
    url: '/company/CompanyProduct',
    method: 'put',
    data: data
  })
}

// 删除企业产品信息
export function delCompanyProduct(ID) {
  return request({
    url: '/company/CompanyProduct/' + ID,
    method: 'delete'
  })
}

// 查询企业产品信息列表(根据登录信息的creditCode)
export function listCompanyProductByCreditCode(query) {
  return request({
    url: '/company/CompanyProduct/listByCreditCode',
    method: 'get',
    params: query
  })
}
