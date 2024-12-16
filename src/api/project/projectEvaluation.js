import request from '@/utils/request'

// 查询项目评估列表
export function listProjectEvaluation(query) {
  return request({
    url: '/project/projectEvaluation/list',
    method: 'get',
    params: query
  })
}

// 查询项目评估详细
export function getProjectEvaluation(ID) {
  return request({
    url: '/project/projectEvaluation/' + ID,
    method: 'get'
  })
}

// 新增项目评估
export function addProjectEvaluation(data) {
  return request({
    url: '/project/projectEvaluation',
    method: 'post',
    data: data
  })
}

// 修改项目评估
export function updateProjectEvaluation(data) {
  return request({
    url: '/project/projectEvaluation',
    method: 'put',
    data: data
  })
}

// 删除项目评估
export function delProjectEvaluation(ID) {
  return request({
    url: '/project/projectEvaluation/' + ID,
    method: 'delete'
  })
}
