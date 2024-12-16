import request from '@/utils/request'

// 查询调查问卷题目列表
export function listQuestionnaire_topic(query) {
  return request({
    url: '/questionnaire/questionnaire_topic/list',
    method: 'get',
    params: query
  })
}

// 查询调查问卷题目详细
export function getQuestionnaire_topic(ID) {
  return request({
    url: '/questionnaire/questionnaire_topic/' + ID,
    method: 'get'
  })
}

// 新增调查问卷题目
export function addQuestionnaire_topic(data) {
  return request({
    url: '/questionnaire/questionnaire_topic',
    method: 'post',
    data: data
  })
}

// 修改调查问卷题目
export function updateQuestionnaire_topic(data) {
  return request({
    url: '/questionnaire/questionnaire_topic',
    method: 'put',
    data: data
  })
}

// 删除调查问卷题目
export function delQuestionnaire_topic(ID) {
  return request({
    url: '/questionnaire/questionnaire_topic/' + ID,
    method: 'delete'
  })
}

 
// 查询调查问卷题目列表和问题选项列表union
export function listQuestionnaireTopicUnionOption(query) {
  return request({
    url: '/questionnaire/questionnaire_topic/listUnionOption',
    method: 'get',
    params: query
  })
}


// // 查询调查问卷题目列表和问题选项列表union
export function listQuestionnaireTopicUnionOptionPage(query) {
  return request({
    url: '/questionnaire/questionnaire_topic/listUnionOptionTreePage',
    method: 'get',
    params: query
  })
}



// // 查询调查问卷题目列表和问题选项列表union ,返回所有分页数组
export function listQuestionnaireTopicUnionOptionAPage(query) {
  return request({
    url: '/questionnaire/questionnaire_topic/listUnionOptionTreeAllPage',
    method: 'get',
    params: query
  })
}