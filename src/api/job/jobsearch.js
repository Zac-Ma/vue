import request from '@/utils/request'
//请求工作列表
export function getlist(query){
    return request({
    url: '/job/job/list',
    method: 'get',
    params: query
  })
}

//岗位详情
export function getjobDetails(jobId){
  return request({
    url: '/job/job/'+jobId,
    method: 'get',
  })
}

// 获取专家列表
export function getExperts(params){
  return request({
    url:"application/expert/list",
    method:"GET",
    params:params
  })
}

//获取简历列表
export function getResumes(params){
  return request({
    url:"job/seeker/getRecommendationSeekerList",
    method:"GET",
    params:params
  })
}

// 获取详情弹框数据
export function getJobDetails(jobSeekerId){
  return request({
    url:"job/seeker/"+jobSeekerId,
    method:"GET",
  })
}

//获取专家详情页面
export function getExpertDetail(id){
  return request({
    url:"/application/expert/"+id,
    method:"GET",
  })
}

//专利首页列表数据
export function getPatent(params){
  return request({
    url:"/company/patent/list",
    method:"GET",
    params
  }).then(res => {
    return res // 或 res.data
  })
}
//专利详情
export function getPatenInfo(id){
  return request({
    url:"/company/patent/"+id,
    method:"GET",
  })
}

//专利合作
export function getPatentCoperation(params){
  return request({
    url:"/company/cooperation/",
    method:"post",
    data:params,
  })
}

//专家合作
export function getExpertCoperation(params){
  return request({
    url:"/expert/ExpertApplication/",
    method:"post",
    data:params,
  })
}


// 获取金融服务列表

export function getBusinessList(params){
  return request({
    url:"/loan/product/list",
    method:"GET",
    params
  })
}
//金融服务 筛选条件的银行列表

export function bankList(params){
  return request({
    url:"/loan/bank/list",
    method:"GET",
    params
  })
}




//获取job立即应聘
export function getJob(params){
  return request({
    url:"/job/put/",
    method:"post",
    data: params,
  })
}

//获取立即应聘人数
export function getJobNumbers(params){
  return request({
    url:"/job/put/list",
    method:"get",
    params: params,
  })
}

//数转服务数案例
export function cases(params){
  return request({
    url:"/company/CompanyProjectCases/anyone/listByMix",
    method:"post",
    data:params,
  })
}
//数转产品 
export function products(params){
  return request({
    url:"/company/CompanyProduct/anyone/listByMix",
    method:"post",
    data:params,
  })
}
//服务商列表
export function providers(params) {
  return request({
    url:"/company/CompanyInformation/anyone/listByMix",
    method:"post",
    data:params
  })
}

//技术难题--列表

export function difficulties(params) {
  return request({
    url:"/technical/difficulty/list",
    method:"get",
    params: params,
  })
}

//合作咨询
export function consultations(params) {
  return request({
    url:"/technical/consultation/",
    method:"post",
    data: params,
  })
}

//数转案列详情
export function casesInfo(id) {
  return request({
    url:"/company/CompanyProjectCases/"+ id,
    method:"get",
  })
}

//上传文件接口
export function uploadfile(file) {
  return request({
    url:"/common/upload",
    method:"post",
    data:file,
    headers: {
      'Content-Type': 'multipart/form-data'
        },

  })
}

//产品咨询详情
export function  productInfo(id) {
  return request({
    url:"/loan/product/"+id,
    method:"get",
  })
}

//金融产品新增
export function  productFill(params) {
  return request({
    url:"/loan/loanOrder",
    method:"post",
    data:params,
  })
}

//服务咨询的"服务商信息"
export function  providerInfo(id) {
  return request({
    url:"/company/CompanyService/list",
    method:"get",
    params:{creditCode:id},
  })
}

//数转服务提交
export function  providerSubmit(params) {
  return request({
    url:"/company/DigitalDemand/",
    method:"post",
    data:params,
  })
}

//数转产品
export function digitalInfo(id) {
  return request({
    url:"/company/CompanyProduct/"+ id,
    method:"get",
  })
}

//数转服务商详情
export function servicerInfo(id) {
  return request({
    url:"/company/CompanyService/"+ id,
    method:"get",
  })
}


//企业诊断列表
export function enterpriseDiagnosis(params){
  return request({
    url:"/questionnaire/questionnaire/list",
    method:"get",
    params
  })
}

//地址三级联动
export function address(){
  return request({
    url:"/loan/addressType/list",
    method:"get",
  })
}