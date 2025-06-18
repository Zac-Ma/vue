<template>
  <div>
  <div class="login-container">
    <div class="content-wrapperss">
      <!-- 左侧背景图 -->
      <div class="left-panel">
        <img src="@/assets/images/u18.svg" alt="背景图片" class="background-image" />
      </div>

      <!-- 右侧登录表单 -->
      <div class="right-panel">
        <div class="login-box">
          <h3 class="title">{{ headerData && headerData[2] ? headerData[2].configValue : '用户登录' }}</h3>
          <el-form ref="loginForm" :model="loginForm" :rules="loginRules"class="">
            <!-- 账号输入框 -->
            <el-form-item prop="username">
              <el-input v-model="loginForm.username" type="text" placeholder="手机号/账号" auto-complete="off">
                <svg-icon slot="prefix" icon-class="user" class="input-icon" />
              </el-input>
            </el-form-item>

            <!-- 密码输入框 -->
            <el-form-item prop="password">
              <el-input v-model="loginForm.password" placeholder="登录密码" type="password" auto-complete="off" @keyup.enter.native="handleLogin">
                <svg-icon slot="prefix" icon-class="password" class="input-icon" />
              </el-input>
            </el-form-item>

            <!-- 验证码输入框 -->
            <el-form-item prop="code" >
              <el-row :gutter="10">
                <el-col :span="16">
                  <el-input v-model="loginForm.code" auto-complete="off" placeholder="验证码" @keyup.enter.native="handleLogin">
                    <svg-icon slot="prefix" icon-class="validCode" class="input-icon" />
                  </el-input>
                </el-col>
                <el-col :span="8">
                  <img :src="codeUrl" @click="getCode" class="captcha-image" alt="验证码" />
                </el-col>
              </el-row>
            </el-form-item>
             <!-- 记住密码 和 短信登录 -->
          <div class="login-options">
            <el-checkbox v-model="loginForm.rememberMe" >记住密码</el-checkbox>
            <!-- <span class="sms-login" @click="changeLoginMode">短信登录</span> -->
          </div>

          <!-- 登录按钮 -->
          <el-form-item>
            <el-button :loading="loading" type="primary" @click="handleLogin" class="login-button">
              {{ loading ? "登录中..." : "立即登录" }}
            </el-button>
          </el-form-item>

          <!-- 注册账号 -->
          <div class="register-link">
            <router-link class="link-type" :to="'/register'">立即注册</router-link>
          </div>
          
          </el-form>
        </div>
      </div>

  
    </div>
  </div>
  <div class="beian-footer">
      <a href="https://beian.miit.gov.cn/" target="_blank">浙ICP备2021025009号-2</a>
    </div>
</div>
</template>


<script>
import { getCodeImg, getCodeSms } from "@/api/login";
import Cookies from "js-cookie";
import { encrypt, decrypt } from '@/utils/jsencrypt'
// import { headerAndFootData } from "@/api/menhu/homeView"

export default {
  name: "Login",
  data() {
    return {
      loginMode: 1,
      loginModeText: '短信验证码登录',
      codeUrl: "",
      loginForm: {
        username: "",
        password: "",
        rememberMe: false,
        code: "",
        uuid: ""
      },
      loginForm2: {
        phone: "",
        sms: "",
      },

      codeText: '获取验证码',
      timer: 5,
      disabled: false,

      loginRules: {
        username: [
          { required: true, trigger: "blur", message: "请输入您的账号" }
        ],
        password: [
          { required: true, trigger: "blur", message: "请输入您的密码" }
        ],
        // code: [{ required: true, trigger: "change", message: "请输入验证码" }]
      },
      loginRules2: {
        phone: [
          { required: true, trigger: "blur", message: "请输入您的手机号" }
        ],
        sms: [
          { required: true, trigger: "blur", message: "请输入手机验证码" }
        ],
      },
      loading: false,
      // 验证码开关
      captchaEnabled: true,
      // 注册开关
      register: false,
      redirect: undefined,
      headerData: null
    };
  },
  watch: {
    $route: {
      handler: function (route) {
        this.redirect = route.query && route.query.redirect;
      },
      immediate: true
    }
  },
  created() {
    this.getCode();
    this.getCookie();

    //加载标题
    // let params = {
    //   pageNum: 1,
    //   pageSize: 4
    // }
    // headerAndFootData(params).then(res => {
    //   this.headerData = res.rows
    // })
  },
  methods: {
    //切换登录方式
    changeLoginMode() {
      if (this.loginMode == 1) {
        this.loginMode = 2
        this.loginModeText = "密码登录"
      } else if (this.loginMode == 2) {
        this.loginMode = 1
        this.loginModeText = "短信验证码登录"
      }
    },
    //获取短信验证码
    getVerificationCode() {
      let model = /^[1][3,4,5,7,8,9][0-9]{9}$/;
      if (model.test(this.loginForm2.phone)) {
        let params = {
          phoneNumbers: this.loginForm2.phone
        }
        getCodeSms(params).then(res => {
          // console.log(res);
        })

        this.codeTimer();
      } else {
        alert("手机号格式不正确");
      }
    },

    //验证码倒计时
    codeTimer() {
      let _this = this;
      if (this.timer >= 1) {
        this.disabled = true
        this.codeText = this.timer + "s 后获取";
        this.timer--;
        setTimeout(function () {
          _this.codeTimer();
        }, 1000);
      } else {
        this.disabled = false
        this.codeText = "获取验证码";
        this.timer = 5;
      }
    },

    getCode() {
      getCodeImg().then(res => {
        this.captchaEnabled = res.captchaEnabled === undefined ? true : res.captchaEnabled;
        if (this.captchaEnabled) {
          this.codeUrl = "data:image/gif;base64," + res.img;
          this.loginForm.uuid = res.uuid;
        }
      });
    },
    getCookie() {
      const username = Cookies.get("username");
      const password = Cookies.get("password");
      const rememberMe = Cookies.get('rememberMe')
      this.loginForm = {
        username: username === undefined ? this.loginForm.username : username,
        password: password === undefined ? this.loginForm.password : decrypt(password),
        rememberMe: rememberMe === undefined ? false : Boolean(rememberMe)
      };
    },
    handleLogin() {
      this.$refs.loginForm.validate(valid => {
        if (valid) {
          this.loading = true;
          if (this.loginForm.rememberMe) {
            Cookies.set("username", this.loginForm.username, { expires: 30 });
            Cookies.set("password", encrypt(this.loginForm.password), { expires: 30 });
            Cookies.set('rememberMe', this.loginForm.rememberMe, { expires: 30 });
          } else {
            Cookies.remove("username");
            Cookies.remove("password");
            Cookies.remove('rememberMe');
          }
          this.$store.dispatch("Login", this.loginForm).then((res) => {
            // console.log("登录返回数据",res)
            // 将数据存储到 Cookie，设置有效期为 1 天
            Cookies.set('userId', res.data.userId, { expires: 1, path: '/' });
            Cookies.set('Admin-Token', res.data.token,{ expires: 1, path: '/'});
            Cookies.set('userName', res.data.userName,{ expires: 1, path: '/'});
           
            Cookies.set('companyName', res.data.companyName,{ expires: 1, path: '/'});
            Cookies.set('creditCode', res.data.creditCode,{ expires: 1, path: '/'});
            //登录人信息

            this.$router.push('/home')
          }).catch((error) => {
            console.error('登录接口返回:', error);
            this.$message.error(err.message || '登录失败，请稍后重试');
            this.loading = false;
            if (this.captchaEnabled) {
              this.getCode();
            }
          });
        }
      });
    },

    handleLogin2() {
      this.$refs.loginForm2.validate(valid => {
        if (valid) {
          this.loading = true;
          this.$store.dispatch("Login2", this.loginForm2).then(() => {
            this.$router.push('/home')
          }).catch(() => {
            this.loading = false;
          });
        }
      });
    }
  }
};
</script>


<style scoped>
/* 确保输入框正常可点击 */
.el-input input {
  pointer-events: auto;
  box-sizing: border-box;
  width: 100%;
  height: 38px;
  font-size: 14px;
  color: #333;
}

.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  /* 占满整个屏幕高度 */
  background:url(../assets/images/login_bg.png)
}

.content-wrapperss {
  display: flex;
  width: 60%;
  /* 容器占据屏幕宽度的60% */
  max-width: 900px;
  /* 最大宽度 */
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  overflow: hidden;
}

.left-panel,
.right-panel {
  flex: 1;
  /* 两个面板各占一半 */
  display: flex;
  align-items: center;
  justify-content: center;
}

.left-panel {
  background-color: #3e85e9;
}

.background-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.right-panel {
  background-color: #fff;
}

.login-box {
  width: 80%;
  padding: 30px;
  text-align: center;
}

.title {
  font-size: 20px;
  margin-bottom: 20px;
  font-weight: bold;
}

.login-button {
  width: 100%;
  font-size: 16px;
  font-weight: bold;
}

.captcha-image {
  height: 38px;
  cursor: pointer;
  border: 1px solid #ddd;
}

.input-icon {
  color: #909399;
}
.login-options {
  display: flex;
  justify-content: space-between; /* 左右对齐 */
  align-items: center;
  margin-bottom: 20px;
  font-size: 14px;
  color: #606266;
}

.sms-login {
  color: #409EFF;
  cursor: pointer;
  transition: color 0.3s;
}

.sms-login:hover {
  color: #66b1ff;
}

.register-link {
  margin-top: 10px;
  font-size: 14px;
  text-align: center;
}

.register-link span {
  color: #409EFF;
  cursor: pointer;
  transition: color 0.3s;
}

.register-link span:hover {
  color: #66b1ff;
}

.page-wrapper {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.login-container {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  background: url(../assets/images/login_bg.png);
}

.beian-footer {
  margin-top: -50px;
  text-align: center;
  padding: 16px 0;
  font-size: 13px;
  color: #666;
  background-color: #f9f9f9;
  border-top: 1px solid #eaeaea;
}

.beian-footer a {
  color: #666;
  text-decoration: none;
  transition: color 0.3s;
}

.beian-footer a:hover {
  color: #409EFF;
}


</style>
