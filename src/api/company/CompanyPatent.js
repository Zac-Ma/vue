import request from '@/utils/request'

// 查询专利知识产权信息列表
export function listCompanyPatent(query) {
  return request({
    url: '/company/CompanyPatent/list',
    method: 'get',
    params: query
  })
}

// 查询专利知识产权信息详细
export function getCompanyPatent(ID) {
  return request({
    url: '/company/CompanyPatent/' + ID,
    method: 'get'
  })
}

// 新增专利知识产权信息
export function addCompanyPatent(data) {
  return request({
    url: '/company/CompanyPatent',
    method: 'post',
    data: data
  })
}

// 修改专利知识产权信息
export function updateCompanyPatent(data) {
  return request({
    url: '/company/CompanyPatent',
    method: 'put',
    data: data
  })
}

// 删除专利知识产权信息
export function delCompanyPatent(ID) {
  return request({
    url: '/company/CompanyPatent/' + ID,
    method: 'delete'
  })
}

// 查询信息列表(根据登录信息的creditCode)
export function listCompanyPatentByCreditCode(query) {
  return request({
    url: '/company/CompanyPatent/listByCreditCode',
    method: 'get',
    params: query
  })
}