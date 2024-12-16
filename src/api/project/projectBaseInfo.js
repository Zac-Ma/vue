import request from '@/utils/request'

// 查询项目管理列表
export function listProjectBaseInfo(query) {
  return request({
    url: '/project/projectBaseInfo/list',
    method: 'get',
    params: query
  })
}

// 查询项目管理详细
export function getProjectBaseInfo(ID) {
  return request({
    url: '/project/projectBaseInfo/' + ID,
    method: 'get'
  })
}

// 新增项目管理
export function addProjectBaseInfo(data) {
  return request({
    url: '/project/projectBaseInfo',
    method: 'post',
    data: data
  })
}

// 修改项目管理
export function updateProjectBaseInfo(data) {
  return request({
    url: '/project/projectBaseInfo',
    method: 'put',
    data: data
  })
}

// 删除项目管理
export function delProjectBaseInfo(ID) {
  return request({
    url: '/project/projectBaseInfo/' + ID,
    method: 'delete'
  })
}
