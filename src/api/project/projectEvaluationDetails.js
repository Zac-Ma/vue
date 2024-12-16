import request from '@/utils/request'

// 查询项目评估指标详情列表
export function listProjectEvaluationDetails(query) {
  return request({
    url: '/project/projectEvaluationDetails/list',
    method: 'get',
    params: query
  })
}

// 查询项目评估指标详情详细
export function getProjectEvaluationDetails(ID) {
  return request({
    url: '/project/projectEvaluationDetails/' + ID,
    method: 'get'
  })
}

// 新增项目评估指标详情
export function addProjectEvaluationDetails(data) {
  return request({
    url: '/project/projectEvaluationDetails',
    method: 'post',
    data: data
  })
}

// 修改项目评估指标详情
export function updateProjectEvaluationDetails(data) {
  return request({
    url: '/project/projectEvaluationDetails',
    method: 'put',
    data: data
  })
}

// 删除项目评估指标详情
export function delProjectEvaluationDetails(ID) {
  return request({
    url: '/project/projectEvaluationDetails/' + ID,
    method: 'delete'
  })
}
