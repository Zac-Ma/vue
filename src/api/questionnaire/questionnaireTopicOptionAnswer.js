import request from '@/utils/request'

// 查询问卷答题列表
export function listQuestionnaireTopicOptionAnswer(query) {
  return request({
    url: '/questionnaire/questionnaireTopicOptionAnswer/list',
    method: 'get',
    params: query
  })
}

// 查询问卷答题详细
export function getQuestionnaireTopicOptionAnswer(ID) {
  return request({
    url: '/questionnaire/questionnaireTopicOptionAnswer/' + ID,
    method: 'get'
  })
}

// 新增问卷答题
export function addQuestionnaireTopicOptionAnswer(data) {
  return request({
    url: '/questionnaire/questionnaireTopicOptionAnswer',
    method: 'post',
    data: data
  })
}

// 修改问卷答题
export function updateQuestionnaireTopicOptionAnswer(data) {
  return request({
    url: '/questionnaire/questionnaireTopicOptionAnswer',
    method: 'put',
    data: data
  })
}

// 删除问卷答题
export function delQuestionnaireTopicOptionAnswer(ID) {
  return request({
    url: '/questionnaire/questionnaireTopicOptionAnswer/' + ID,
    method: 'delete'
  })
}
