import request from '@/utils/request'

// 查询企业解决方案信息列表
export function listCompanySolution(query) {
  return request({
    url: '/company/CompanySolution/list',
    method: 'get',
    params: query
  })
}

// 查询企业解决方案信息详细
export function getCompanySolution(ID) {
  return request({
    url: '/company/CompanySolution/' + ID,
    method: 'get'
  })
}

// 新增企业解决方案信息
export function addCompanySolution(data) {
  return request({
    url: '/company/CompanySolution',
    method: 'post',
    data: data
  })
}

// 修改企业解决方案信息
export function updateCompanySolution(data) {
  return request({
    url: '/company/CompanySolution',
    method: 'put',
    data: data
  })
}

// 删除企业解决方案信息
export function delCompanySolution(ID) {
  return request({
    url: '/company/CompanySolution/' + ID,
    method: 'delete'
  })
}

// 查询信息列表(根据登录信息的creditCode)
export function listCompanySolutionByCreditCode(query) {
  return request({
    url: '/company/CompanySolution/listByCreditCode',
    method: 'get',
    params: query
  })
}