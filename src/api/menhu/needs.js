import request from "@/utils/request";

const prefix = "/api";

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
    url: '/company/DigitalDemand',
    method: 'post',
    data: data
  })
}