import request from "@/utils/request";

// const prefix = '/api'

export function searchByCondition(data) {
  return request({
    url: `/company/DigitalDemand/anyone/listByMix?pageNum=${data.pageNum}&pageSize=${data.pageSize}`,
    method: "POST",
    data: data,
  });
}

//热门搜索
export function hotSearch(query) {
  return request({
    url: "/company/DigitalDemand/hotSearch",
    method: "get",
    params: query,
  });
}

// 查询服务商基本信息详细
export function getCompanyInformation(ID) {
  return request({
    url: "/company/CompanyInformation/" + ID,
    method: "get",
  });
}

//根据统一社会信用代码查公司基本信息
export function companyInformation(query) {
  return request({
    url: "/company/CompanyInformation/list",
    method: "get",
    params: query,
  });
}

//提交需求
export function addDigitalDemand(data) {
  return request({
    url: "/company/DigitalDemand",
    method: "post",
    data: data,
  });
}

// 查询数字化需求详细
export function getDigitalDemand(ID) {
  return request({
    url: "/company/DigitalDemand/" + ID,
    method: "get",
  });
}

//提交回复
export function addComment(data) {
  return request({
    url: "/application/comment",
    method: "post",
    data: data,
  });
}