import request from "@/utils/request";

// const prefix = '/api'

// 注册方法
export function registerByData(data) {
  return request({
    url: "/register",
    headers: {
      isToken: false,
    },
    method: "post",
    data: data,
  });
}

// 企业认证
export function registerByCompany(data) {
  return request({
    url: "/enterprise/certification",
    headers: {
      isToken: false,
    },
    method: "post",
    data: data,
  });
}

// 获取图片验证码
export function getCodeImg() {
  return request({
    url: "/captchaImage",
    headers: {
      isToken: false,
    },
    type: "get",
    timeout: 20000,
  });
}

// 获取短信验证码
export function getCodeSms(query) {
  return request({
    url: '/system/user/sendSms',
    method: 'get',
    params: query
  })
}