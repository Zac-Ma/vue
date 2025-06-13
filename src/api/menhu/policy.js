import request from "@/utils/request";


export function searchByCondition(data) {
  return request({
    url: `/policy/PolicyManage/anyone/listByMix?pageNum=${data.pageNum}&pageSize=${data.pageSize}`,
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


// 查询政策管理详细
export function getPolicyManage(id) {
  return request({
    url: '/policy/PolicyManage/' + id,
    method: 'get'
  })
}

//热门搜索
export function hotSearch(query) {
  return request({
    url: "/policy/PolicyManage/hotSearch",
    method: "get",
    params: query,
  });
}


export function download(query) {
  return request({
    url: `/common/download`,
    method: "get",
    params: query,
  });
}

// 政策详情 申报条件
export function claim(id) {
  return request({
    url: `/policy/template/list`,
    method: "get",
    params: {id:id},
  });
}
