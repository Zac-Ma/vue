import request from '@/utils/request'

// 查询项目标签列表
export function listProjectCompanyLabel(query) {
  return request({
    url: '/project/projectCompanyLabel/list',
    method: 'get',
    params: query
  })
}

// 查询项目标签详细
export function getProjectCompanyLabel(ID) {
  return request({
    url: '/project/projectCompanyLabel/' + ID,
    method: 'get'
  })
}

// 新增项目标签
export function addProjectCompanyLabel(data) {
  return request({
    url: '/project/projectCompanyLabel',
    method: 'post',
    data: data
  })
}

// 修改项目标签
export function updateProjectCompanyLabel(data) {
  return request({
    url: '/project/projectCompanyLabel',
    method: 'put',
    data: data
  })
}

// 删除项目标签
export function delProjectCompanyLabel(ID) {
  return request({
    url: '/project/projectCompanyLabel/' + ID,
    method: 'delete'
  })
}
