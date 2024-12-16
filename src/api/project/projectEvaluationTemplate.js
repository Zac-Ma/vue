import request from '@/utils/request'

// 查询项目评估模板管理列表
export function listProjectEvaluationTemplate(query) {
  return request({
    url: '/project/projectEvaluationTemplate/list',
    method: 'get',
    params: query
  })
}

// 查询项目评估模板管理详细
export function getProjectEvaluationTemplate(ID) {
  return request({
    url: '/project/projectEvaluationTemplate/' + ID,
    method: 'get'
  })
}

// 新增项目评估模板管理
export function addProjectEvaluationTemplate(data) {
  return request({
    url: '/project/projectEvaluationTemplate',
    method: 'post',
    data: data
  })
}

// 修改项目评估模板管理
export function updateProjectEvaluationTemplate(data) {
  return request({
    url: '/project/projectEvaluationTemplate',
    method: 'put',
    data: data
  })
}

// 删除项目评估模板管理
export function delProjectEvaluationTemplate(ID) {
  return request({
    url: '/project/projectEvaluationTemplate/' + ID,
    method: 'delete'
  })
}
