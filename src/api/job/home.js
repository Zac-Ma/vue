import request from '@/utils/request'

//视频轮播
export function getVideo(){
    return request({
        url: '/IndustrialParks/charm/list',
        method: 'GET',
    })
}

//视频右边的园区活动

export function getActivity(){
    return request({
        url: '/industrialParks/activity/list',
        method: 'GET',
    })
}

//个人服务大厅列表

export function getList(type){
    return request({
        url: '/policy/PolicyManage/listPublishStatus',
        method: 'GET',
        params:{support:type}
    })
}

//大标题数据
export function getBanner(){
    return request({
        url: '/metricsKpi/kpi/list',
        method:"GET"
    })
}

//获取产业资讯列表

export function getNews(){
    return request({
        url:"/information/News/list",
        method:"GET",
        params: { classifyId : "产业资讯"  }
    })
}

//获取培训信息列表

export function getTraining() {
    return request({
        url:"/train/information/list",
        method:"GET"
    })
}

//招聘活动列表
export function hireActivity(params) {
    return request({
        url:"/job/job/companyRelease",
        method:"GET",
        params:params
    })
}
//招聘活动列表详情
export function hireActivityInfo(params) {
    return request({
        url:"/job/job/list",
        method:"GET",
        params:params
    })
}

//企业诉求
export function demandInfo(params) {
    return request({
        url:"/company/request/",
        method:"post",
        data:params
    })
}
//获取企业诉求信息 
export function demandBasicInfo(creditCode) {
    return request({
        url:"/company/CompanyInformation/list",
        method:"get",
        params: { creditCode }
    })
}
//获取园区信息
export function packInfo(id) {
    return request({
        url:"/IndustrialParks/IndustrialParks/"+id,
        method:"GET",
    })
}

//供需交流列表 出售信息
export function communicationInfo(params) {
    return request({
        url:"/provide/need/list",
        method:"GET",
        params: params
    })
}
//供需交流详情
export function communicationDetails(id) {
    return request({
        url:"/provide/need/"+id,
        method:"GET",
    })
}
//供需交流我感兴趣
export function interest(params) {
    return request({
        url:"/provide/record/",
        method:"post",
        data:params
    })
}

//培训机构列表
export function trainingList(params) {
    return request({
        url:"/train/institution/list",
        method:"get",
        data:params
    })
}

// 获取字典值
export function getDict() {
    return request({
        url: "/system/dict/data/type/intent_train",
        method: "GET",
    });
}

//培训咨询
export function consultation(data) {
    return request({
        url: "/train/consultation/",
        method: "post",
        data:data
    });
}

//重点企业列表

export function emphasisCompany(){
    return request({
        url:"/emphasisCompany/EmphasisCompany/getCompanyTypeList",
        method:"get"
    })
}