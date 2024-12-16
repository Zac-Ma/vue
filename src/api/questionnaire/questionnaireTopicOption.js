import request from '@/utils/request'

// 查询问卷调查题目选项列表
export function listQuestionnaireTopicOption(query) {
  return request({
    url: '/questionnaire/questionnaireTopicOption/list',
    method: 'get',
    params: query
  })
}

// 查询问卷调查题目选项详细
export function getQuestionnaireTopicOption(ID) {
  return request({
    url: '/questionnaire/questionnaireTopicOption/' + ID,
    method: 'get'
  })
}

// 新增问卷调查题目选项
export function addQuestionnaireTopicOption(data) {
  return request({
    url: '/questionnaire/questionnaireTopicOption',
    method: 'post',
    data: data
  })
}

// 修改问卷调查题目选项
export function updateQuestionnaireTopicOption(data) {
  return request({
    url: '/questionnaire/questionnaireTopicOption',
    method: 'put',
    data: data
  })
}

// 删除问卷调查题目选项
export function delQuestionnaireTopicOption(ID) {
  return request({
    url: '/questionnaire/questionnaireTopicOption/' + ID,
    method: 'delete'
  })
}
