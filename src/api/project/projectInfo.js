import request from '@/utils/request'

// 查询项目分类管理列表
export function listProjectInfo(query) {
  return request({
    url: '/project/projectInfo/list',
    method: 'get',
    params: query
  })
}

// 查询项目分类管理详细
export function getProjectInfo(ID) {
  return request({
    url: '/project/projectInfo/' + ID,
    method: 'get'
  })
}

// 新增项目分类管理
export function addProjectInfo(data) {
  return request({
    url: '/project/projectInfo',
    method: 'post',
    data: data
  })
}

// 修改项目分类管理
export function updateProjectInfo(data) {
  return request({
    url: '/project/projectInfo',
    method: 'put',
    data: data
  })
}

// 删除项目分类管理
export function delProjectInfo(ID) {
  return request({
    url: '/project/projectInfo/' + ID,
    method: 'delete'
  })
}
