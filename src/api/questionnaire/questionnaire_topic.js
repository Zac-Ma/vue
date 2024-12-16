import request from '@/utils/request'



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


// 新增问卷调查题目选项
export function addQuestionnaireTopicOption(data) {
  return request({
    url: '/questionnaire/questionnaireTopicOption',
    method: 'post',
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

// 修改问卷调查题目选项
export function updateQuestionnaireTopicOption(data) {
  return request({
    url: '/questionnaire/questionnaireTopicOption',
    method: 'put',
    data: data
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

// 删除标准答案和评分管理(根据topicId)
export function delTopicAnswer(topicId) {
  return request({
    url: '/questionnaire/questionnaireStandardAnswer/Delete/ByTopicId/' + topicId,
    method: 'delete'
  })
}

// 删除标准答案和评分管理(根据optionId)
// export function delTopicOptionAnswer(optionId) {
//   return request({
//     url: '/questionnaire/questionnaireStandardAnswer/Delete/ByOptionId/' + optionId,
//     method: 'delete'
//   })
// }

// 查询标准答案和评分管理列表
export function listQuestionnaireStandardAnswer(query) {
  return request({
    url: '/questionnaire/questionnaireStandardAnswer/list',
    method: 'get',
    params: query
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