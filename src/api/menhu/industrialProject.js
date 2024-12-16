import request from "@/utils/request";

// 查询项目分类管理列表
export function listProjectInfo(query) {
  return request({
    url: "/project/projectInfo/list",
    method: "get",
    params: query,
  });
}

// 查询项目分类管理详细
export function getProjectInfo(ID) {
  return request({
    url: "/project/projectInfo/" + ID,
    method: "get",
  });
}

// 查询项目管理列表
export function listProjectBaseInfo(query) {
  return request({
    url: "/project/projectBaseInfo/list",
    method: "get",
    params: query,
  });
}

// 查询项目管理详细
export function getProjectBaseInfo(ID) {
  return request({
    url: "/project/projectBaseInfo/" + ID,
    method: "get",
  });
}

// 新增项目管理
export function addProjectBaseInfo(data) {
  return request({
    url: "/project/projectBaseInfo",
    method: "post",
    data: data,
  });
}

// 修改项目管理
export function updateProjectBaseInfo(data) {
  return request({
    url: "/project/projectBaseInfo",
    method: "put",
    data: data,
  });
}

// 查询项目标签列表
export function listProjectCompanyLabel(query) {
  return request({
    url: "/project/projectCompanyLabel/list",
    method: "get",
    params: query,
  });
}

// 查询项目标签详细
export function getProjectCompanyLabel(ID) {
  return request({
    url: "/project/projectCompanyLabel/" + ID,
    method: "get",
  });
}
// 新增项目标签
export function addProjectCompanyLabel(data) {
  return request({
    url: "/project/projectCompanyLabel",
    method: "post",
    data: data,
  });
}

// 修改项目标签
export function updateProjectCompanyLabel(data) {
  return request({
    url: "/project/projectCompanyLabel",
    method: "put",
    data: data,
  });
}

// 查询项目档案列表
export function listProjectAttachFile(query) {
  return request({
    url: "/project/projectAttachFile/list",
    method: "get",
    params: query,
  });
}

// 查询项目档案详细
export function getProjectAttachFile(ID) {
  return request({
    url: "/project/projectAttachFile/" + ID,
    method: "get",
  });
}

// 新增项目档案
export function addProjectAttachFile(data) {
  return request({
    url: "/project/projectAttachFile",
    method: "post",
    data: data,
  });
}

// 删除项目档案
export function delProjectAttachFile(ID) {
  return request({
    url: "/project/projectAttachFile/" + ID,
    method: "delete",
  });
}

// 删除项目档案(根据路径)
export function delProjectAttachFileByUrl(filePath) {
  return request({
    url: "/project/projectAttachFile/ByFilePath" + filePath,
    method: "delete",
  });
}
