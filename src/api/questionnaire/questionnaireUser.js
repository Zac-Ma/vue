import request from '@/utils/request'

// 查询用户回答列表
export function listQuestionnaireUser(query) {
  return request({
    url: '/questionnaire/questionnaireUser/list',
    method: 'get',
    params: query
  })
}

// 查询用户回答详细
export function getQuestionnaireUser(ID) {
  return request({
    url: '/questionnaire/questionnaireUser/' + ID,
    method: 'get'
  })
}

// 新增用户回答
export function addQuestionnaireUser(data) {
  return request({
    url: '/questionnaire/questionnaireUser',
    method: 'post',
    data: data
  })
}

// 修改用户回答
export function updateQuestionnaireUser(data) {
  return request({
    url: '/questionnaire/questionnaireUser',
    method: 'put',
    data: data
  })
}

// 删除用户回答
export function delQuestionnaireUser(ID) {
  return request({
    url: '/questionnaire/questionnaireUser/' + ID,
    method: 'delete'
  })
}
