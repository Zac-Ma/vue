import request from '@/utils/request'

// 查询发票明细列表
export function listInvoiceItem(query) {
  return request({
    url: '/contract/invoiceItem/list',
    method: 'get',
    params: query
  })
}

// 查询发票明细详细
export function getInvoiceItem(id) {
  return request({
    url: '/contract/invoiceItem/' + id,
    method: 'get'
  })
}

// 新增发票明细
export function addInvoiceItem(data) {
  return request({
    url: '/contract/invoiceItem',
    method: 'post',
    data: data
  })
}

// 修改发票明细
export function updateInvoiceItem(data) {
  return request({
    url: '/contract/invoiceItem',
    method: 'put',
    data: data
  })
}

// 删除发票明细
export function delInvoiceItem(id) {
  return request({
    url: '/contract/invoiceItem/' + id,
    method: 'delete'
  })
}
