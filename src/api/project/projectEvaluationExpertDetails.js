import request from '@/utils/request'

// 查询项目专家评估明细列表
export function listProjectEvaluationExpertDetails(query) {
  return request({
    url: '/project/projectEvaluationExpertDetails/list',
    method: 'get',
    params: query
  })
}

// 查询项目专家评估明细详细
export function getProjectEvaluationExpertDetails(ID) {
  return request({
    url: '/project/projectEvaluationExpertDetails/' + ID,
    method: 'get'
  })
}

// 新增项目专家评估明细
export function addProjectEvaluationExpertDetails(data) {
  return request({
    url: '/project/projectEvaluationExpertDetails',
    method: 'post',
    data: data
  })
}

// 修改项目专家评估明细
export function updateProjectEvaluationExpertDetails(data) {
  return request({
    url: '/project/projectEvaluationExpertDetails',
    method: 'put',
    data: data
  })
}

// 删除项目专家评估明细
export function delProjectEvaluationExpertDetails(ID) {
  return request({
    url: '/project/projectEvaluationExpertDetails/' + ID,
    method: 'delete'
  })
}
