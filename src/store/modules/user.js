import { login, logout, getInfo,loginBySms } from '@/api/login'
import { getToken, setToken, removeToken } from '@/utils/auth'

const user = {
  state: {
    token: getToken(),
    name: '',
    avatar: '',
    roles: [],
    permissions: []
  },

  mutations: {
    SET_TOKEN: (state, token) => {
      state.token = token
    },
    SET_NAME: (state, name) => {
      state.name = name
    },
    SET_AVATAR: (state, avatar) => {
      state.avatar = avatar
    },
    SET_ROLES: (state, roles) => {
      state.roles = roles
    },
    SET_PERMISSIONS: (state, permissions) => {
      state.permissions = permissions
    }
  },

  actions: {
    // 登录
    Login({ commit }, userInfo) {
      const userName = userInfo.username.trim()
      const password = userInfo.password
      const code = userInfo.code
      const uuid = userInfo.uuid
      return new Promise((resolve, reject) => {
        login(userName, password, code, uuid).then(res => {
          setToken(res.token)
          commit('SET_TOKEN', res.token)
          resolve(res)
        }).catch(error => {
          reject(error)
        })
      })
    },

    // 登录2
    Login2({ commit }, userInfo) {
      const phoneNumbers = userInfo.phone
      const code = userInfo.sms
      return new Promise((resolve, reject) => {
        loginBySms(phoneNumbers, code).then(res => {
          setToken(res.token)
          commit('SET_TOKEN', res.token)
          resolve()
        }).catch(error => {
          reject(error)
        })
      })
    },

    // 获取用户信息
    // GetInfo({ commit, state }) {
    //   return new Promise((resolve, reject) => {
    //     getInfo().then(res => {
          
    //       // sessionStorage.setItem('companyType',res.user.companyType)
    //       const user = res.user
    //       const avatar = (user.avatar == "" || user.avatar == null) ? require("@/assets/images/sjyprofile.png") : process.env.VUE_APP_BASE_API + user.avatar;
    //       if (res.roles && res.roles.length > 0) { // 验证返回的roles是否是一个非空数组
    //         commit('SET_ROLES', res.roles)
    //         commit('SET_PERMISSIONS', res.permissions)
    //       } else {
    //         commit('SET_ROLES', ['ROLE_DEFAULT'])
    //       }
    //       commit('SET_NAME', user.userName)
    //       commit('SET_AVATAR', avatar)
    //       resolve(res)
    //     }).catch(error => {
    //       reject(error)
    //     })
    //   })
    // },

    // 获取用户信息
GetInfo({ commit }, id) { // 接收一个参数 id
  return new Promise((resolve, reject) => {
    getInfo(id) // 调用 getInfo 方法，传递参数 id
      .then(res => {
        const user = res.user;

        // 设置默认头像，如果用户头像为空或不存在
        const avatar =
          user.avatar == "" || user.avatar == null
            ? require("@/assets/images/sjyprofile.png")
            : process.env.VUE_APP_BASE_API + user.avatar;

        // 不做权限判断，直接更新角色和权限信息（即使为空也可）
        commit('SET_ROLES', res.roles || []);
        commit('SET_PERMISSIONS', res.permissions || []);

        // 更新用户名和头像
        commit('SET_NAME', user.userName);
        commit('SET_AVATAR', avatar);

        // 处理成功响应
        resolve(res);
      })
      .catch(error => {
        // 捕获错误并向外抛出
        reject(error);
      });
  });
},


    


    // 退出系统
    LogOut({ commit, state }) {
      return new Promise((resolve, reject) => {
        logout(state.token).then(() => {
          commit('SET_TOKEN', '')
          commit('SET_ROLES', [])
          commit('SET_PERMISSIONS', [])
          removeToken()
          resolve()
        }).catch(error => {
          reject(error)
        })
      })
    },

    // 前端 登出
    FedLogOut({ commit }) {
      return new Promise(resolve => {
        commit('SET_TOKEN', '')
        removeToken()
        resolve()
      })
    }
  }
}

export default user
