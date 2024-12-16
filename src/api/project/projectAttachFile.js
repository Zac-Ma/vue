import request from '@/utils/request'

// 查询项目档案列表
export function listProjectAttachFile(query) {
  return request({
    url: '/project/projectAttachFile/list',
    method: 'get',
    params: query
  })
}

// 查询项目档案详细
export function getProjectAttachFile(ID) {
  return request({
    url: '/project/projectAttachFile/' + ID,
    method: 'get'
  })
}

// 新增项目档案
export function addProjectAttachFile(data) {
  return request({
    url: '/project/projectAttachFile',
    method: 'post',
    data: data
  })
}

// 修改项目档案
export function updateProjectAttachFile(data) {
  return request({
    url: '/project/projectAttachFile',
    method: 'put',
    data: data
  })
}

// 删除项目档案
export function delProjectAttachFile(ID) {
  return request({
    url: '/project/projectAttachFile/' + ID,
    method: 'delete'
  })
}
