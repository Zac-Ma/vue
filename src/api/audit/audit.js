import request from '@/utils/request'

// 查询服务商基本信息列表
export function listCompanyInformation(query) {
  return request({
    url: '/company/CompanyInformation/list',
    method: 'get',
    params: query
  })
}

// 查询服务商基本信息详细
export function getCompanyInformation(ID) {
  return request({
    url: '/company/CompanyInformation/' + ID,
    method: 'get'
  })
}

// 新增服务商基本信息
export function addCompanyInformation(data) {
  return request({
    url: '/company/CompanyInformation',
    method: 'post',
    data: data
  })
}

// 修改服务商基本信息
export function updateCompanyInformation(data) {
  return request({
    url: '/company/CompanyInformation',
    method: 'put',
    data: data
  })
}

// 删除服务商基本信息
export function delCompanyInformation(ID) {
  return request({
    url: '/company/CompanyInformation/' + ID,
    method: 'delete'
  })
}


// 批量审批
export function bulkApprovalCompany(data) {
  return request({
    url: '/company/CompanyInformation/audit',
    method: 'post',
    data: data
  })
}