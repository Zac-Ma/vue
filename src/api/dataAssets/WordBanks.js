import request from '@/utils/request'

// 查询词库管理列表
export function listWordBanks(query) {
  return request({
    url: '/dataAssets/WordBanks/list',
    method: 'get',
    params: query
  })
}

// 查询词库管理详细
export function getWordBanks(ID) {
  return request({
    url: '/dataAssets/WordBanks/' + ID,
    method: 'get'
  })
}

// 新增词库管理
export function addWordBanks(data) {
  return request({
    url: '/dataAssets/WordBanks',
    method: 'post',
    data: data
  })
}

// 修改词库管理
export function updateWordBanks(data) {
  return request({
    url: '/dataAssets/WordBanks',
    method: 'put',
    data: data
  })
}

// 删除词库管理
export function delWordBanks(ID) {
  return request({
    url: '/dataAssets/WordBanks/' + ID,
    method: 'delete'
  })
}
