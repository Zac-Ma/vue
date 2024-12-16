import request from "@/utils/request";

// const prefix = '/api'

// export function searchByCondition(data) {
//   return request({
//     url: `/company/CompanyProjectCases/anyone/listByMix?pageNum=${data.pageNum}&pageSize=${data.pageSize}`,
//     method: "POST",
//     data: data,
//   });
// }

export function searchByCondition(data) {
  return request({
    url: `/company/CompanyProduct/anyone/listByMix?pageNum=${data.pageNum}&pageSize=${data.pageSize}`,
    method: "post",
    data: data,
  });
}

export function UploadCondition(query) {
  return request({
    url: "/system/dict/data/list",
    method: "get",
    params: query,
  });
}


// 查询企业产品信息列表
export function listCompanyProduct(query) {
  return request({
    url: '/company/CompanyProduct/list',
    method: 'get',
    params: query
  })
}

// 查询企业产品信息详细
export function getCompanyProduct(ID) {
  return request({
    url: '/company/CompanyProduct/' + ID,
    method: 'get'
  })
}

//热门搜索
export function hotSearch(query) {
  return request({
    url: "/company/CompanyProduct/hotSearch",
    method: "get",
    params: query,
  });
}

