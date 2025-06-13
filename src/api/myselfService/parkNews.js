import request from '@/utils/request'

// 园区魅力
export function getActivity(params) {
  return request({
    url: "/IndustrialParks/charm/list",
    method: "GET",
    params: params, // 正确传递参数
  });
}
//园区活动
export function fetchData(params) {
  return request({
    url: "/industrialParks/activity/list",
    method: "GET",
    params: params, // 正确传递参数
  });
}
//产业资讯
export function fetchNews(params) {
  return request({
    url: "/information/News/list",
    method: "GET",
    params: { ...params, classifyId: "产业资讯" }, // 合并分页参数和固定参数
  });
}
//培训信息
export function fetchTrainingData(params) {
  return request({
    url: "/train/information/list",
    method: "GET",
    params: params,
  });
}
//通知公告

export function fetchInformation(params) {
  return request({
    url: "/information/News/list",
    method: "GET",
    params: { ...params, classifyId: "通知公告" }, // 合并分页参数和固定参数
  });
}

//园区魅力详情
export function activityDetails(id) {
  return request({
    url: "/IndustrialParks/charm/"+id,
    method: "get",
  });
}

//园区魅力详情 下面的最新视频
export function newestVideo() {
  return request({
    url: "/IndustrialParks/charm/list",
    method: "get",
  });
}

//园区活动立刻报名
export function enroll(params) {
  return request({
    url: "/industrialParks/enroll/",
    method: "post",
    data: params
  });
}

// 园区活动列表详情

export function details(id) {
  return request({
    url: "/industrialParks/activity/"+id,
    method: "get",
  });
}

//咨询详情
export function contacts(id) {
  return request({
    url: "/information/News/"+id,
    method: "get",
  });
}

//培训详情
export function training(id) {
  return request({
    url: "/train/information/"+id,
    method: "get",
  });
}
//获取字典值
export function getDictValue() {
  return request({
    url: "system/dict/data/type/house_type",
    method: "get",
  });
}
//获取可租房源
export function fetchRentalHouses(params) {
  return request({
    url: "/IndustrialParks/PlantHouses/list",
    method: "get",
    params: params,
  });
}

//获取企业任务
export function fetchEnterpriseTask(params) {
  return request({
    url: "/company/CompanyActivity/getCompanyActivityList",
    method: "get",
    params
  });
}

//企业任务完成
export function completeTask(params) {
  return request({
    url: "/company/CompanyActivityMiddle",
    method: "put",
    data: params
  });
}