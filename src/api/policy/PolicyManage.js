import request from '@/utils/request'

// 查询政策管理列表
export function listPolicyManage(query) {
  return request({
    url: '/policy/PolicyManage/list',
    method: 'get',
    params: query
  })
}

// 查询政策管理详细
export function getPolicyManage(id) {
  return request({
    url: '/policy/PolicyManage/' + id,
    method: 'get'
  })
}

//通过企业名称获取统一信用代码
export function getCreditcodes(userId) {
  return request({
    url: '/system/user/' + userId,
    method: 'get'
  })
}

// 新增政策管理
export function addPolicyManage(data) {
  return request({
    url: '/policy/policyDeclaration/',
    method: 'post',
    data: data
  })
}

// 修改政策管理
export function updatePolicyManage(data) {
  return request({
    url: '/policy/PolicyManage',
    method: 'put',
    data: data
  })
}

// 删除政策管理
export function delPolicyManage(id) {
  return request({
    url: '/policy/PolicyManage/' + id,
    method: 'delete'
  })
}

// 图片上传方法
export function uploadFile(data) {
  return request({
    url: '/common/upload', // 上传接口地址，替换为实际接口
    method: 'post',
    data, // FormData 数据
    headers: {
      'Content-Type': 'multipart/form-data', // 指定内容类型
    },
  });
}
// 上传文件
export function uploadImage(data) {
  return request({
    url: '/oss/upload', // 上传接口地址，替换为实际接口
    method: 'post',
    data, // FormData 数据
    headers: {
      'Content-Type': 'multipart/form-data', // 指定内容类型
    },
    responseType: "json",
  });
}

//政策申报附件
export function fetchPolicyData(policyId) {
  return request({
    url: "/policy/PolicyTemplate/list", 
    method: 'GET',
    params:{ policyId : policyId}
  });
}
//政策项目申报提交
export function submitPolicyData(policyDeclaration) {
  return request({
    url: "/policy/policyDeclaration/add",
    method: 'post',
    data: policyDeclaration,
  });
}
//政策申报 自定义回显
export function defination(deployId) {
  return request({
    url: "/flowable/task/flowFormData",
    method: 'get',
    params: {deployId},
  });
}
//政策申报 自定义提交
export function definationModify(params) {
  return request({
    url: "/flowable/task/nextFlowNodeByStart",
    method: 'post',
    data: params,
  });
}