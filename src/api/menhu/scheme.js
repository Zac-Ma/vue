import request from "@/utils/request";

// const prefix = '/api'

export function searchByCondition(data) {
  return request({
    url: `/company/CompanySolution/anyone/listByMix?pageNum=${data.pageNum}&pageSize=${data.pageSize}`,
    method: "POST",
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

// 查询企业解决方案信息列表
export function listCompanySolution(query) {
  return request({
    url: "/company/CompanySolution/list",
    method: "get",
    params: query,
  });
}

// 查询企业解决方案信息详细
export function getCompanySolution(ID) {
  return request({
    url: "/company/CompanySolution/" + ID,
    method: "get",
  });
}

//热门搜索
export function hotSearch(query) {
  return request({
    url: "/company/CompanySolution/hotSearch",
    method: "get",
    params: query,
  });
}