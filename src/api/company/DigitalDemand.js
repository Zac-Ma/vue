import request from '@/utils/request'

// 查询数字化需求列表
export function listDigitalDemand(query) {
  return request({
    url: '/company/DigitalDemand/list',
    method: 'get',
    params: query
  })
}

// 查询数字化需求详细
export function getDigitalDemand(ID) {
  return request({
    url: '/company/DigitalDemand/' + ID,
    method: 'get'
  })
}

// 新增数字化需求
export function addDigitalDemand(data) {
  return request({
    url: '/company/DigitalDemand',
    method: 'post',
    data: data
  })
}

// 修改数字化需求
export function updateDigitalDemand(data) {
  return request({
    url: '/company/DigitalDemand',
    method: 'put',
    data: data
  })
}

// 删除数字化需求
export function delDigitalDemand(ID) {
  return request({
    url: '/company/DigitalDemand/' + ID,
    method: 'delete'
  })
}


// 制造企业的查询需求列表
export function listDigitalDemandByCreditCode(query) {
  return request({
    url: '/company/DigitalDemand/listByCreditCode',
    method: 'get',
    params: query
  })
}

// 服务商的查询需求列表
export function listDigitalDemandByService(query) {
  return request({
    url: '/company/DigitalDemand/listByServiceCreditCode',
    method: 'get',
    params: query
  })
}