import request from '@/utils/request'

// 查询应用管理列表
export function listApplicationMenu(query) {
  return request({
    url: '/application/applicationMenu/list',
    method: 'get',
    params: query
  })
}

// 查询应用管理详细
export function getApplicationMenu(ID) {
  return request({
    url: '/application/applicationMenu/' + ID,
    method: 'get'
  })
}

// 查询菜单下拉树结构
export function treeselect() {
  return request({
    url: '/application/applicationMenu/treeselect',
    method: 'get'
  })
}

// 新增应用管理
export function addApplicationMenu(data) {
  return request({
    url: '/application/applicationMenu',
    method: 'post',
    data: data
  })
}

// 修改应用管理
export function updateApplicationMenu(data) {
  return request({
    url: '/application/applicationMenu',
    method: 'put',
    data: data
  })
}

// 删除应用管理
export function delApplicationMenu(ID) {
  return request({
    url: '/application/applicationMenu/' + ID,
    method: 'delete'
  })
}
