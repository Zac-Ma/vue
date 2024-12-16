import request from '@/utils/request'

// 查询项目评估指标分类管理列表
export function listProjectEvaluationIndicatorType(query) {
  return request({
    url: '/project/projectEvaluationIndicatorType/list',
    method: 'get',
    params: query
  })
}

// 查询项目评估指标分类管理详细
export function getProjectEvaluationIndicatorType(ID) {
  return request({
    url: '/project/projectEvaluationIndicatorType/' + ID,
    method: 'get'
  })
}

// 新增项目评估指标分类管理
export function addProjectEvaluationIndicatorType(data) {
  return request({
    url: '/project/projectEvaluationIndicatorType',
    method: 'post',
    data: data
  })
}

// 修改项目评估指标分类管理
export function updateProjectEvaluationIndicatorType(data) {
  return request({
    url: '/project/projectEvaluationIndicatorType',
    method: 'put',
    data: data
  })
}

// 删除项目评估指标分类管理
export function delProjectEvaluationIndicatorType(ID) {
  return request({
    url: '/project/projectEvaluationIndicatorType/' + ID,
    method: 'delete'
  })
}
