import request from '@/utils/request'

// 查询企业项目案例信息列表
export function listCompanyProjectCases(query) {
  return request({
    url: '/company/CompanyProjectCases/list',
    method: 'get',
    params: query
  })
}

// 查询企业项目案例信息详细
export function getCompanyProjectCases(ID) {
  return request({
    url: '/company/CompanyProjectCases/' + ID,
    method: 'get'
  })
}

// 新增企业项目案例信息
export function addCompanyProjectCases(data) {
  return request({
    url: '/company/CompanyProjectCases',
    method: 'post',
    data: data
  })
}

// 修改企业项目案例信息
export function updateCompanyProjectCases(data) {
  return request({
    url: '/company/CompanyProjectCases',
    method: 'put',
    data: data
  })
}

// 删除企业项目案例信息
export function delCompanyProjectCases(ID) {
  return request({
    url: '/company/CompanyProjectCases/' + ID,
    method: 'delete'
  })
}

// 查询信息列表(根据登录信息的creditCode)
export function listCompanyProjectCasesByCreditCode(query) {
  return request({
    url: '/company/CompanyProjectCases/listByCreditCode',
    method: 'get',
    params: query
  })
}