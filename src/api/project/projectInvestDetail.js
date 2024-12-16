import request from '@/utils/request'

// 查询投资过程管理列表
export function listProjectInvestDetail(query) {
  return request({
    url: '/project/projectInvestDetail/list',
    method: 'get',
    params: query
  })
}

// 查询投资过程管理详细
export function getProjectInvestDetail(ID) {
  return request({
    url: '/project/projectInvestDetail/' + ID,
    method: 'get'
  })
}

// 新增投资过程管理
export function addProjectInvestDetail(data) {
  return request({
    url: '/project/projectInvestDetail',
    method: 'post',
    data: data
  })
}

// 修改投资过程管理
export function updateProjectInvestDetail(data) {
  return request({
    url: '/project/projectInvestDetail',
    method: 'put',
    data: data
  })
}

// 删除投资过程管理
export function delProjectInvestDetail(ID) {
  return request({
    url: '/project/projectInvestDetail/' + ID,
    method: 'delete'
  })
}
