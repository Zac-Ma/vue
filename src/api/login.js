import request from '@/utils/request'

// 登录接口封装
export function login(userName, password, code, uuid) {
  const data = {
    userName,
    password,
    code,
    uuid,
  };

  return request({
    url: '/api/pc/login',
    method: 'post',
    headers: {
      isToken: false, // 确保登录时不需要 Token
    },
    data: data,
  });
}


// 注册方法
export function register(data) {
  return request({
    url: '/api/pc/register',
    method: 'post',
    data: data
  })
}
// 获取用户详细信息
export function getInfo(id) {
  if (!id) {
    console.error('ID 参数为空，无法发送请求');
    return Promise.reject(new Error('ID 参数不能为空'));
  }
  return request({
    url: `/app/user/${id}`,
    method: 'get'
  })
}

//获取登录状态和当前信息
// export function getNewInfo(id) {
//   return request({
//     url:"/app/user"+ id,
//     method: 'get',
//   })
// }

// 退出方法
export function logOut(token) {
  return request({
    url: '/api/pc/logout?token='+token,
    method: 'get',
  })
}

// 获取验证码
export function getCodeImg() {
  return request({
    url: '/captchaImage',
    headers: {
      isToken: false
    },
    method: 'get',
    timeout: 20000
  })
}

// 获取短信验证码（old)
// export function getCodeSms(query) {
//   return request({
//     url: '/system/user/sendSms',
//     method: 'get',
//     params: query
//   })
// }

export function sendSmsRegister(query) {
  return request({
    url: '/sendSmsRegister',
    method: 'get',
    params: { phoneNumbers: query }
  })
}



// 登录方法BY手机验证码
export function loginBySms(phoneNumbers, code) {
  const data = {
    phoneNumbers,
    code,
  }
  return request({
    url: '/appCodeLogin',
    headers: {
      isToken: false
    },
    method: 'post',
    data: data
  })
}

// 修改手机号码
export function modifyPhone(query) {
  return request({
    url: '/app/user/', 
    method: 'put',
    data: query 
  })
}