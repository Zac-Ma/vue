import request from '@/utils/request'

// 查询会议信息列表
export function listMeetingLive(query) {
  return request({
    url: '/information/MeetingLive/list',
    method: 'get',
    params: query
  })
}

// 查询会议信息详细
export function getMeetingLive(ID) {
  return request({
    url: '/information/MeetingLive/' + ID,
    method: 'get'
  })
}

// 新增会议信息
export function addMeetingLive(data) {
  return request({
    url: '/information/MeetingLive',
    method: 'post',
    data: data
  })
}

// 修改会议信息
export function updateMeetingLive(data) {
  return request({
    url: '/information/MeetingLive',
    method: 'put',
    data: data
  })
}

// 删除会议信息
export function delMeetingLive(ID) {
  return request({
    url: '/information/MeetingLive/' + ID,
    method: 'delete'
  })
}
