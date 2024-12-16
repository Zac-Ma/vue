import request from "@/utils/request";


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

