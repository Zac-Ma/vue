import request from "@/utils/request";

const prefix = "/api";

//查公司基本信息
export function myCompanyInformation(query) {
  return request({
    url: "/company/CompanyInformation/listByCreditCode",
    method: "get",
    params: query,
  });
}

//查公司统计
export function myCompanyCount(query) {
  return request({
    url: "/company/CompanyInformation/count",
    method: "get",
    params: query,
  });
}


// 查询服务商基本信息列表
export function listCompanyInformation(query) {
  return request({
    url: "/company/CompanyInformation/list",
    method: "get",
    params: query,
  });
}

// 查询企业项目案例信息列表
export function listCompanyProjectCases(query) {
  return request({
    url: "/company/CompanyProjectCases/list",
    method: "get",
    params: query,
  });
}

// 查询企业产品信息列表
export function listCompanyProduct(query) {
  return request({
    url: "/company/CompanyProduct/list",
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
