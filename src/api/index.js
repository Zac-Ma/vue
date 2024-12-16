import request from '@/utils/request'



// 获取短信验证码
export function countyCountList(query) {
  return request({
    url: '/project/projectBaseInfo/countyCountList',
    method: 'get',
    params: query
  })
}
