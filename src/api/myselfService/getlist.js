import request from '@/utils/request'

//获取我的投递记录
export function getlist(params){
    return request({
    url: '/job/put/list',
    method: 'get',
    params:params
  })
}
// 获取我个人基本信息
export function getInfo(id){
  return request({
    url:"/app/user/"+id,
    method: 'GET',
  })
}

//个人中心岗位详情
export function getJob(id,hasCompany){
  return request({
    url:"/job/seeker/list",
    method: 'GET',
     params: { 
      userId: id,
      creditCode:hasCompany
     }
  })
}

//简历实名信息
export function getPerson(id){
  return request({
    url:"/app/user/"+id,
    method: 'GET',
  })
}

//简历基础信息

export function basicInfo(userId,creditCode){
  return request({
    url:"/job/seeker/list",
    params:{
      userId: userId,
      creditCode:creditCode
    },
    method: 'GET',
  })
}


//修改简历
export function modify(params){
  return request({
    url:"/job/seeker/",
    method: 'PUT',
    data: params
  })
}

//岗位管理列表
export function fetchJobList(params){
  return request({
    url:"/job/job/list",
    method: 'get',
   params: params, 
  })
}

//进度修改


export function progress(jobId,needSum,alreadyNum){
  return request({
    url:"/job/job/",
    method: 'put',
   data:{
    jobId:jobId,
    needSum:needSum,
    alreadyNum:alreadyNum
   }
  })
}

//删除岗位
export function jobDelete(jobId){
  return request({
    url:"/job/job/"+jobId,
    method: 'delete',
  })
}

//发布岗位
export function newJob(params){
  return request({
    url:"/job/job/",
    method: 'post',
    data:params
  })
}


//一键结束
export function suspendAll(){
  return request({
    url:"/job/job/endAll",
    method: 'put',
  })
}

//下载模版
export function downLoadTemplate(){
  return request({
    url:"/job/job/downTemplate",
    method: 'get',
  })
}


// 一键发布
export function uploadFile(data) {
  return request({
    url: '/job/job/job/batchImport', 
    method: 'post',
    data,  // 使用 FormData 数据
    headers: {
      // 不手动设置 Content-Type，因为 axios 会自动设置 multipart/form-data
    },
  });
}

//获取收到简历列表 
export function resumeList(params) {
  return request({
    url:"/job/put/listPutJob",
    method: 'get',
    params:params
  })
}

//岗位信息详情回显
export function positionInfo(id) {
  return request({
    url:"/job/job/"+id,
    method: 'get',
   
  })
}

//合作对接 行业专家
export function expertApplication(params) {
  return request({
    url:"/expert/ExpertApplication/list",
    method: 'get',
   params:params,
  })
}


//获取专利
export function patentList(params) {
  return request({
    url:"/company/cooperation/list",
    method: 'get',
   params:params,
  })
}

//获取手机号
export function getPhoneNumber(id) {
  return request({
    url:"/app/user/list",
    method: 'get',
    params: {userId:id},
  })
}

//技术难题
export function difficulty(params) {
  return request({
    url:"/technical/difficulty/list",
    method: 'get',
    params: params,
  })
}

//删除技术难题
export function deletDifficulty(id) {
  return request({
    url:"/technical/difficulty/"+id,
    method: 'delete',
  })
}

//技术难题下架

export function goPublic(data) {
  return request({
    url:"/technical/difficulty/",
    method: 'put',
    data
  })
}

//获取账号列表
export function accountList(params) {
  return request({
    url:"/app/user/list",
    method: 'get',
    params:params
  })
}

//账号管理删除 /app/user/
export function deleteAccount(id) {
  return request({
    url:"/app/user/"+id,
    method: 'delete',
  })
}


//新增管理员 手机号搜索用户
export function newManager(phone) {
  return request({
    url:"/app/user/list",
    method: 'get',
    params: {phone : phone}
  })
}

// 保存修改
export function modifyManager(data) {
  return request({
    url:"/app/user/updateRole",
    method: 'put',
    data
  })
}

// 发布技术难题
export function postDifficult(data) {
  return request({
    url:"/technical/difficulty/",
    method: 'post',
    data
  })
}

//修改技术难题内容回显
export function difficultFill(id) {
  return request({
    url:"/technical/difficulty/"+id,
    method: 'get',
  })
}

//合作对接 专家详情
export function exportInfo(id) {
  return request({
    url:"/expert/ExpertApplication/"+id,
    method: 'get',
  })
}

//合作对接 专利详情
export function patentOperate(params) {
  return request({
    url: "/company/cooperation/list",
    method: 'get',
    params:params
  });
}


//合作对接 专利名称 详情 
export function patentInfo(params) {
  return request({
    url:"/company/patent/list",
    method: 'get',
    params:params
  })
}

// 合作对接 法律列表
export function lawList(id) {
  return request({
    url:"/law/law/list",
    method: 'get',
    params: {companyPatentId:id},
  })
}

// 企业咨询
export function companyRequest(params) {
  return request({
    url:"/company/request/list",
    method: 'get',
    params: params,
  })
}

//企业咨询详情
export function companyRequestInfo(id) {
  return request({
    url:"/company/request/"+id,
    method: 'get',
  })
}

//企业数转
export function DigitalDemand(params) {
  return request({
    url:"/company/DigitalDemand/list",
    method: 'get',
    params: params,
  })
}
//企业数转详情
export function DigitalDemandInfo(id) {
  return request({
    url:"/company/DigitalDemand/"+id,
    method: 'get',
  })
}

//企业数转服务商 详情
export function DigitalNameInfo(creditCode) {
  return request({
    url:"/company/CompanyService/list",
    method: 'get',
    params:{serviceCreditCode:creditCode}
  })
}



//企业融资
export function companyLoan(params) {
  return request({
    url:"/loan/loanOrder/list",
    method: 'get',
    params: params,
  })
}

//企业融资详情
export function companyLoanInfo(id) {
  return request({
    url:"/loan/loanOrder/"+id,
    method: 'get',
  })
}

//企业融资 列表 产品名称 条详情
export function companyLoanListInfo(id) {
  return request({
    url:"/loan/product/"+id,
    method: 'get',
  })
}

//数据列表 等填报列表
export function dataFill(params) {
  return request({
    url:"/template/DataFillingTask/listAll",
    method: 'get',
    params:params
  })
}



//数据填报 上传列表信息
export function uploadData(formData) {
  return request({
    url: "/template/DataFillingTask/batchImportTableInfo",
    method: 'post',
    data: formData, 
    headers: {
      'Content-Type': 'multipart/form-data'
    },
  });
}


//培训咨询
export function trainingList(params) {
  return request({
    url:"/train/consultation/list",
    method: 'get',
    params:params
  })
}
//我的咨询记录 难题咨询
export function problemList(params) {
  return request({
    url:"/technical/consultation/list",
    method: 'get',
    params:params
  })
}
//数据填报 下载日志
export function downloadTracker(params) {
  return request({
    url:"/template/TemplateDownload/add",
    method: 'post',
    data:params
  })
}

//我的申报记录企业
export function claimRecords(params) {
  return request({
    url:"/policy/policyDeclaration/list1",
    method: 'get',
    params:params
  })
}
//我的供需记录列表
export function supplyRecord(params) {
  return request({
    url:"/provide/need/list1",
    method: 'get',
    params:params
  })
}

//我的供需记录列表 详情
export function supplyRecordInfo(id) {
  return request({
    url:"/provide/need/"+id,
    method: 'get',
  })
}

//我的供需记录列表 下架
export function supplyOutList(params) {
  return request({
    url:"/provide/need/edit",
    method: 'put',
    headers: {
      'Content-Type': 'application/json'  
    },
    data:params
  })
}
//我的供需记录列表 删除
export function supplydeleteList(id) {
  return request({
     url: `/provide/need/${id}`,
    method: 'delete',
  })
}
//我的供需记录列表 留言
export function comments(id) {
  return request({
    url: `/provide/record/list`,
    method: 'get',
    params: {provideNeedId:id}
  })
}

//技术难题列表
export function diffcultyList(params) {
  return request({
    url: `/technical/consultation/list`,
    method: 'get',
    params: params
  })
}

//供应信息发布

export function provides(params) {
  return request({
    url: `/provide/need/`,
    method: 'post',
    data: params
  })
}

//产权管理
export function propertyCertificate(params) {
  return request({
    url: `/company/CompanyPropertyRights`,
    method: 'post',
    data: params
  })
}



