import request from '@/utils/request'

// 查询建设进度管理列表
export function listProjectConstructDetail(query) {
  return request({
    url: '/project/projectConstructDetail/list',
    method: 'get',
    params: query
  })
}

// 查询建设进度管理详细
export function getProjectConstructDetail(ID) {
  return request({
    url: '/project/projectConstructDetail/' + ID,
    method: 'get'
  })
}

// 新增建设进度管理
export function addProjectConstructDetail(data) {
  return request({
    url: '/project/projectConstructDetail',
    method: 'post',
    data: data
  })
}

// 修改建设进度管理
export function updateProjectConstructDetail(data) {
  return request({
    url: '/project/projectConstructDetail',
    method: 'put',
    data: data
  })
}

// 删除建设进度管理
export function delProjectConstructDetail(ID) {
  return request({
    url: '/project/projectConstructDetail/' + ID,
    method: 'delete'
  })
}
