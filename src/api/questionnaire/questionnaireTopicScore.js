import request from '@/utils/request'

// 查询问卷评分列表
export function listQuestionnaireTopicScore(query) {
  return request({
    url: '/questionnaire/questionnaireTopicScore/list',
    method: 'get',
    params: query
  })
}

// 查询问卷评分详细
export function getQuestionnaireTopicScore(ID) {
  return request({
    url: '/questionnaire/questionnaireTopicScore/' + ID,
    method: 'get'
  })
}

// 新增问卷评分
export function addQuestionnaireTopicScore(data) {
  return request({
    url: '/questionnaire/questionnaireTopicScore',
    method: 'post',
    data: data
  })
}

// 修改问卷评分
export function updateQuestionnaireTopicScore(data) {
  return request({
    url: '/questionnaire/questionnaireTopicScore',
    method: 'put',
    data: data
  })
}

// 删除问卷评分
export function delQuestionnaireTopicScore(ID) {
  return request({
    url: '/questionnaire/questionnaireTopicScore/' + ID,
    method: 'delete'
  })
}






// 查询标准答案和评分管理列表
export function listQuestionnaireStandardAnswer(query) {
  return request({
    url: '/questionnaire/questionnaireStandardAnswer/list',
    method: 'get',
    params: query
  })
}

// 查询标准答案和评分管理详细
export function getQuestionnaireStandardAnswer(ID) {
  return request({
    url: '/questionnaire/questionnaireStandardAnswer/' + ID,
    method: 'get'
  })
}

// 新增标准答案和评分管理
export function addQuestionnaireStandardAnswer(data) {
  return request({
    url: '/questionnaire/questionnaireStandardAnswer',
    method: 'post',
    data: data
  })
}

// 修改标准答案和评分管理
export function updateQuestionnaireStandardAnswer(data) {
  return request({
    url: '/questionnaire/questionnaireStandardAnswer',
    method: 'put',
    data: data
  })
}

// 删除标准答案和评分管理
export function delQuestionnaireStandardAnswer(ID) {
  return request({
    url: '/questionnaire/questionnaireStandardAnswer/' + ID,
    method: 'delete'
  })
}


// 查询调查问卷题目详细
export function getQuestionnaire_topic(ID) {
  return request({
    url: '/questionnaire/questionnaire_topic/' + ID,
    method: 'get'
  })
}




// 查询调查问卷主题详细
export function getQuestionnaire(ID) {
  return request({
    url: '/questionnaire/questionnaire/' + ID,
    method: 'get'
  })
}

// 查询调查问卷题目列表
export function listQuestionnaire_topic(query) {
  return request({
    url: '/questionnaire/questionnaire_topic/list',
    method: 'get',
    params: query
  })
}

// 查询一个题目的选项
export function getTopicOption(query) {
  return request({
    url: '/questionnaire/questionnaireTopicOption/list',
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

// 查询问卷答题列表
export function listQuestionnaireTopicOptionAnswer(query) {
  return request({
    url: '/questionnaire/questionnaireTopicOptionAnswer/list',
    method: 'get',
    params: query
  })
}


// 查询用户得分
export function listQuestionnaire_topicScore(query) {
  return request({
    url: '/questionnaire/questionnaire_topic/listScore',
    method: 'get',
    params: query
  })
}

// 查询用户回答列表
export function listQuestionnaireUser(query) {
  return request({
    url: '/questionnaire/questionnaireUser/list',
    method: 'get',
    params: query
  })
}