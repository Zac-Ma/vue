import request from '@/utils/request'

// 查询投资计划管理列表
export function listProjectInvestPlan(query) {
  return request({
    url: '/project/projectInvestPlan/list',
    method: 'get',
    params: query
  })
}

// 查询投资计划管理详细
export function getProjectInvestPlan(ID) {
  return request({
    url: '/project/projectInvestPlan/' + ID,
    method: 'get'
  })
}

// 新增投资计划管理
export function addProjectInvestPlan(data) {
  return request({
    url: '/project/projectInvestPlan',
    method: 'post',
    data: data
  })
}

// 修改投资计划管理
export function updateProjectInvestPlan(data) {
  return request({
    url: '/project/projectInvestPlan',
    method: 'put',
    data: data
  })
}

// 删除投资计划管理
export function delProjectInvestPlan(ID) {
  return request({
    url: '/project/projectInvestPlan/' + ID,
    method: 'delete'
  })
}
