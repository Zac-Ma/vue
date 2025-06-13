import request from '@/utils/request'

//建党要闻
export function getPartyList(params){
    return request({
    url: '/information/News/list',
    method: 'get',
    params:{
        ...params,
        classifyId : "党建要闻" 
    }
  })
}

//线上展厅

export function getOnline(params){
    return request({
    url: '/onlineHall/onlineExhibitionHall/list',
    method: 'get',
    params
  })
}

//党务指南

export function getGuide(params){
    return request({
    url: '/information/News/list',
    method: 'get',
    params:{
        ...params,
        classifyId : "党务指南"
    }
  })
}

//资料库

export function getLibary(params){
    return request({
    url: '/political/repository/list',
    method: 'get',
    params
  })
}

//党建要闻详情
export function contacts(id){
    return request({
    url: '/information/News/'+id,
    method: 'get',
    params:{
        classifyId : "党建要闻"
    }
  })
}

//线上展厅基本信息
export function activityDetails(id){
    return request({
    url: '/onlineHall/onlineExhibitionHall/'+id,
    method: 'get',
  })
}

//线上展厅最新视频
export function newestVideo(){
    return request({
    url: '/IndustrialParks/charm/list',
    method: 'get',
  })
}


//党务指南详情
export function guideDetails(id){
    return request({
    url: '/information/News/'+id,
    method: 'get',
    params:{
        classifyId : "党务指南"
    }
  })
}

//资料库详情

export function libaryDetails(id){
    return request({
    url: '/political/repository/'+id,
    method: 'get',
  })
}

//党员活动

export function partyMemberActivity(params){
  return request({
    url: "/industrialParks/activity/list",
    method:"get",
    params
  })
}


