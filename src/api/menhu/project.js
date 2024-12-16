import request from '@/utils/request'

// const prefix = '/api'

export function searchByCondition (data) {
	return request({
		url: `/company/CompanyProjectCases/anyone/listByMix?pageNum=${data.pageNum}&pageSize=${data.pageSize}`,
		method: 'POST',
		data: data
	})
}


export function UploadCondition (query) {
	return request({
		url: "/system/dict/data/list",
		method: "get",
		params: query,
	  });
}

// 查询企业项目案例信息列表
export function listCompanyProjectCases(query) {
	return request({
	  url: '/company/CompanyProjectCases/list',
	  method: 'get',
	  params: query
	})
  }

  // 查询企业项目案例信息详细
export function getCompanyProjectCases(ID) {
	return request({
	  url: '/company/CompanyProjectCases/' + ID,
	  method: 'get'
	})
  }
  
 //热门搜索
export function hotSearch(query) {
	return request({
	  url: "/company/CompanyProjectCases/hotSearch",
	  method: "get",
	  params: query,
	});
  }
 
 
 



