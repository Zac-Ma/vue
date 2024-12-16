import request from "@/utils/request";

const prefix = "/api";

//热门搜索
export function hotSearch(query) {
  return request({
    url: "/company/CompanyInformation/hotSearch",
    method: "get",
    params: query,
  });
}


export function company(data) {
  return request({
    url: `/company/CompanyInformation/anyone/listByMix?pageNum=${data.pageNum}&pageSize=${data.pageSize}`,
    method: "POST",
    data: data,
  });
}

export function CompanyProduct(data) {
  return request({
    url: `/company/CompanyProduct/anyone/listByMix?pageNum=${data.pageNum}&pageSize=${data.pageSize}`,
    method: "post",
    data: data,
  });
}

export function CompanySolution(data) {
  return request({
    url: `/company/CompanySolution/anyone/listByMix?pageNum=${data.pageNum}&pageSize=${data.pageSize}`,
    method: "POST",
    data: data,
  });
}

export function CompanyProjectCases (data) {
	return request({
		url: `/company/CompanyProjectCases/anyone/listByMix?pageNum=${data.pageNum}&pageSize=${data.pageSize}`,
		method: 'POST',
		data: data
	})
}

export function PolicyManage(data) {
  return request({
    url: `/policy/PolicyManage/anyone/listByMix?pageNum=${data.pageNum}&pageSize=${data.pageSize}`,
    method: "post",
    data: data,
  });
}

export function News(data) {
  return request({
    url: `/information/News/anyone/listByMix?pageNum=${data.pageNum}&pageSize=${data.pageSize}`,
    method: "post",
    data: data,
  });
}

// 查询会议信息列表
export function listMeetingLive(query) {
  return request({
    url: '/information/MeetingLive/list',
    method: 'get',
    params: query
  })
}

//查询网站头部尾部数据
export function headerAndFootData(query) {
  return request({
    url: '/application/portal/list',
    method: 'get',
    params: query
  })
}