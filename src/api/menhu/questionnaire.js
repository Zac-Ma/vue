import request from "@/utils/request";

// 查询调查问卷主题列表
export function listQuestionnaire(query) {
  return request({
    url: "/questionnaire/questionnaire/list",
    method: "get",
    params: query,
  });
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
    url: "/questionnaire/questionnaireTopicOptionAnswer",
    method: "put",
    data: data,
  });
}

// 查询问卷答题列表
export function listQuestionnaireTopicOptionAnswer(query) {
  return request({
    url: '/questionnaire/questionnaireTopicOptionAnswer/list',
    method: 'get',
    params: query
  })
}
// 单选多选答题
export function userAnswer(data) {
  return request({
    url: '/questionnaire/questionnaireTopicOptionAnswer/addByOptionIds',
    method: 'post',
    data: data
  })
}


// 分页1
export function listQuestionnaire1(query) {
  return request({
    url: '/questionnaire/questionnaire_topic/listUnionOptionTreePage',
    method: 'get',
    params: query
  })
}
// 分页2
export function listQuestionnaire2(query) {
  return request({
    url: '/questionnaire/questionnaire_topic/listUnionOptionTreeAllPage',
    method: 'get',
    params: query
  })
}

// 保存
export function saveAnswer(data) {
  return request({
    url: '/questionnaire/questionnaireUser',
    method: 'post',
    data: data
  })
}
// 提交
export function submitAnswer(data) {
  return request({
    url: '/questionnaire/questionnaireUser',
    method: 'post',
    data: data
  })
}
// 计算客观题得分
export function calculateScore(data) {
  return request({
    url: '/questionnaire/questionnaireTopicOptionAnswer/batchModifyScore',
    method: 'put',
    data: data
  })
}




// 查询标准答案和评分管理列表
export function listQuestionnaireStandardAnswer(query) {
  return request({
    url: "/questionnaire/questionnaireStandardAnswer/list",
    method: "get",
    params: query,
  });
}

// 查询标准答案和评分管理详细
export function getQuestionnaireStandardAnswer(ID) {
  return request({
    url: "/questionnaire/questionnaireStandardAnswer/" + ID,
    method: "get",
  });
}

// 查询调查问卷题目详细
export function getQuestionnaire_topic(ID) {
  return request({
    url: "/questionnaire/questionnaire_topic/" + ID,
    method: "get",
  });
}

// 查询调查问卷主题详细
export function getQuestionnaire(ID) {
  return request({
    url: "/questionnaire/questionnaire/" + ID,
    method: "get",
  });
}

// 查询调查问卷题目列表
export function listQuestionnaire_topic(query) {
  return request({
    url: "/questionnaire/questionnaire_topic/list",
    method: "get",
    params: query,
  });
}

// 查询一个题目的选项
export function getTopicOption(query) {
  return request({
    url: "/questionnaire/questionnaireTopicOption/list",
    method: "get",
    params: query,
  });
}


// 查询用户回答列表
export function listQuestionnaireUser(query) {
  return request({
    url: '/questionnaire/questionnaireUser/list',
    method: 'get',
    params: query
  })
}