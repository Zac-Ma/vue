import request from '@/utils/request'

// PC 端登录
//  const prefix = '/api/pc'

// 获取图片验证码
export function getCodeImg() {
  return request({
    url: prefix + '/loginVerifyCode',
    headers: {
      isToken: false,
    },
    type: 'get',
    timeout: 20000,
  })
}


//获取短信验证码
export function getCodeSms() {
  // return request({
  //   url: prefix + '/captchaImage',
  //   headers: {
  //     isToken: false,
  //   },
  //   type: 'get',
  //   timeout: 20000,
  // })
}

//密码登录
export function loginByPwd(data) {
  return request({
    url: prefix + '/login',
    headers: {
      isToken: false,
    },
    type: 'post',
    params: data,
  })
}

//短信登录
export function loginBySms() {
  // return request({
  //   url: prefix + '/captchaImage',
  //   headers: {
  //     isToken: false,
  //   },
  //   type: 'get',
  //   timeout: 20000,
  // })
}

//重置密码
export function resetByPassword() {
  // return request({
  //   url: prefix + '/captchaImage',
  //   headers: {
  //     isToken: false,
  //   },
  //   type: 'get',
  //   timeout: 20000,
  // })
}


//登录后获取用户信息
export function getUserInfo() {
  return request({
    url: prefix + '/getInfo',
    headers: {
      isToken: true,
    },
    type: 'get',
    timeout: 20000,
  })
}

// 获取短信验证码
export function getCodeSms(query) {
  return request({
    url: '/login/sendSms',
    method: 'get',
    params: query
  })
}










