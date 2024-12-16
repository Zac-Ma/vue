import request from '@/utils/request'

// 查询数据编目列表
export function listProTableList(query) {
  return request({
    url: '/dataAssets/proTableList/list',
    method: 'get',
    params: query
  })
}

// 查询数据编目详细
export function getProTableList(ID) {
  return request({
    url: '/dataAssets/proTableList/' + ID,
    method: 'get'
  })
}

// 新增数据编目
export function addProTableList(data) {
  return request({
    url: '/dataAssets/proTableList',
    method: 'post',
    data: data
  })
}

// 修改数据编目
export function updateProTableList(data) {
  return request({
    url: '/dataAssets/proTableList',
    method: 'put',
    data: data
  })
}

// 删除数据编目
export function delProTableList(ID) {
  return request({
    url: '/dataAssets/proTableList/' + ID,
    method: 'delete'
  })
}
