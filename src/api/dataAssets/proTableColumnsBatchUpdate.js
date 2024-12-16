import request from '@/utils/request'

// 查询数据字段管理列表
export function listProTableColumns(query) {
  return request({
    url: '/dataAssets/proTableColumns/list',
    method: 'get',
    params: query
  })
}

// 查询数据字段管理详细
export function getProTableColumns(ID) {
  return request({
    url: '/dataAssets/proTableColumns/' + ID,
    method: 'get'
  })
}

// 新增数据字段管理
export function addProTableColumns(data) {
  return request({
    url: '/dataAssets/proTableColumns',
    method: 'post',
    data: data
  })
}

// 修改数据字段管理
export function updateProTableColumns(data) {
  return request({
    url: '/dataAssets/proTableColumns',
    method: 'put',
    data: data
  })
}

// 删除数据字段管理
export function delProTableColumns(ID) {
  return request({
    url: '/dataAssets/proTableColumns/' + ID,
    method: 'delete'
  })
}




// 条件查询
export function queryByMultiple(query,data) {
  return request({
    url: '/dataAssets/proTableColumns/listByMultiple',
    method: 'get',
    params: query,
    data: data
    })
}


// 条件查询
export function queryByMultipleNew(data) {
  return request({
    url: '/dataAssets/proTableColumns/listByMultipleNew',
    method: 'post',
    data: data
    })
}

