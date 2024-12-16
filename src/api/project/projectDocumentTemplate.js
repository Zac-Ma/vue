import request from '@/utils/request'

// 查询项目文档模板列表
export function listProjectDocumentTemplate(query) {
  return request({
    url: '/project/projectDocumentTemplate/list',
    method: 'get',
    params: query
  })
}

// 查询项目文档模板详细
export function getProjectDocumentTemplate(ID) {
  return request({
    url: '/project/projectDocumentTemplate/' + ID,
    method: 'get'
  })
}

// 新增项目文档模板
export function addProjectDocumentTemplate(data) {
  return request({
    url: '/project/projectDocumentTemplate',
    method: 'post',
    data: data
  })
}

// 修改项目文档模板
export function updateProjectDocumentTemplate(data) {
  return request({
    url: '/project/projectDocumentTemplate',
    method: 'put',
    data: data
  })
}

// 删除项目文档模板
export function delProjectDocumentTemplate(ID) {
  return request({
    url: '/project/projectDocumentTemplate/' + ID,
    method: 'delete'
  })
}
