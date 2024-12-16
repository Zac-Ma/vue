import request from '@/utils/request'

// 查询建设计划管理列表
export function listProjectConstructPlan(query) {
  return request({
    url: '/project/projectConstructPlan/list',
    method: 'get',
    params: query
  })
}

// 查询建设计划管理详细
export function getProjectConstructPlan(ID) {
  return request({
    url: '/project/projectConstructPlan/' + ID,
    method: 'get'
  })
}

// 新增建设计划管理
export function addProjectConstructPlan(data) {
  return request({
    url: '/project/projectConstructPlan',
    method: 'post',
    data: data
  })
}

// 修改建设计划管理
export function updateProjectConstructPlan(data) {
  return request({
    url: '/project/projectConstructPlan',
    method: 'put',
    data: data
  })
}

// 删除建设计划管理
export function delProjectConstructPlan(ID) {
  return request({
    url: '/project/projectConstructPlan/' + ID,
    method: 'delete'
  })
}
