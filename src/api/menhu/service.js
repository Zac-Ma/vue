import request from "@/utils/request";

// const prefix = '/api'

export function searchByCondition(data) {
  return request({
    url: `/company/CompanyInformation/anyone/listByMix?pageNum=${data.pageNum}&pageSize=${data.pageSize}`,
    method: "POST",
    data: data,
  });
}

//热门搜索
export function hotSearch(query) {
  return request({
    url: "/company/CompanyInformation/hotSearch",
    method: "get",
    params: query,
  });
}


export function UploadCondition(query) {
  return request({
    url: "/system/dict/data/list",
    method: "get",
    params: query,
  });
}

// 查询服务商基本信息详细
export function getCompanyInformation(ID) {
  return request({
    url: '/company/CompanyInformation/' + ID,
    method: 'get'
  })
}

// 查询企业产品信息列表
export function listCompanyProduct(query) {
  return request({
    url: '/company/CompanyProduct/list',
    method: 'get',
    params: query
  })
}

// 查询企业解决方案信息列表
export function listCompanySolution(query) {
  return request({
    url: '/company/CompanySolution/list',
    method: 'get',
    params: query
  })
}

// 查询企业项目案例信息列表
export function listCompanyProjectCases(query) {
  return request({
    url: '/company/CompanyProjectCases/list',
    method: 'get',
    params: query
  })
}

// 查询企业视频列表
export function listCompanyVideo(query) {
  return request({
    url: '/company/CompanyVideo/list',
    method: 'get',
    params: query
  })
}