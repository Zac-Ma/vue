import request from '@/utils/request'

// 查询调查问卷主题列表
export function listQuestionnaire(query) {
  return request({
    url: '/questionnaire/questionnaire/list',
    method: 'get',
    params: query
  })
}

// 查询调查问卷主题详细
export function getQuestionnaire(ID) {
  return request({
    url: '/questionnaire/questionnaire/' + ID,
    method: 'get'
  })
}

// 新增调查问卷主题
export function addQuestionnaire(data) {
  return request({
    url: '/questionnaire/questionnaire',
    method: 'post',
    data: data
  })
}

// 修改调查问卷主题
export function updateQuestionnaire(data) {
  return request({
    url: '/questionnaire/questionnaire',
    method: 'put',
    data: data
  })
}

// 删除调查问卷主题
export function delQuestionnaire(ID) {
  return request({
    url: '/questionnaire/questionnaire/' + ID,
    method: 'delete'
  })
}
