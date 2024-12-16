import request from "@/utils/request";

export function searchByCondition(data) {
  return request({
    url: `/information/News/anyone/listByMix?pageNum=${data.pageNum}&pageSize=${data.pageSize}`,
    method: "post",
    data: data,
  });
}

// 查询新闻信息列表
export function listNews(query) {
  return request({
    url: '/information/News/list',
    method: 'get',
    params: query
  })
}

// 查询新闻信息详细
export function getNews(ID) {
  return request({
    url: '/information/News/' + ID,
    method: 'get'
  })
}

//热门搜索
export function hotSearch(query) {
  return request({
    url: "/information/News/hotSearch",
    method: "get",
    params: query,
  });
}


