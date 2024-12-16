<template>
  <div class="login">
    <el-form ref="loginForm" :model="loginForm" :rules="loginRules" class="login-form" v-if="loginMode == 1">
      <h3 class="title" v-if="headerData">{{ headerData[2].configValue }}</h3>
      <el-form-item prop="username">
        <el-input v-model="loginForm.username" type="text" auto-complete="off" placeholder="账号">
          <svg-icon slot="prefix" icon-class="user" class="el-input__icon input-icon" />
        </el-input>
      </el-form-item>
      <el-form-item prop="password">
        <el-input v-model="loginForm.password" type="password" auto-complete="off" placeholder="密码"
          @keyup.enter.native="handleLogin">
          <svg-icon slot="prefix" icon-class="password" class="el-input__icon input-icon" />
        </el-input>
      </el-form-item>

      <el-form-item prop="code" v-if="captchaEnabled">
        <el-input v-model="loginForm.code" auto-complete="off" placeholder="验证码" style="width: 63%"
          @keyup.enter.native="handleLogin">
          <svg-icon slot="prefix" icon-class="validCode" class="el-input__icon input-icon" />
        </el-input>
        <div class="login-code">
          <img :src="codeUrl" @click="getCode" class="login-code-img" />
        </div>
      </el-form-item>
      <el-checkbox v-model="loginForm.rememberMe" style="margin:0px 0px 25px 0px;color:#fff">记住密码</el-checkbox>
      <el-form-item style="width:100%;">
        <el-button :loading="loading" size="medium" type="primary" style="width:100%;" class="loginbt"
          @click.native.prevent="handleLogin">
          <span v-if="!loading">登 录</span>
          <span v-else>登 录 中...</span>
        </el-button>
        <div style="float: right;" v-if="register">
          <router-link class="link-type" :to="'/register'">立即注册</router-link>
        </div>
      </el-form-item>

      <span style="color: #fff; font-size: 5rem; cursor: pointer;" @click="changeLoginMode">{{ loginModeText }}</span>
      <!-- <span style="color: #fff; font-size: 1.2rem; cursor: pointer; padding-left: 10%;"
        @click="$router.push('/publicService/register')">去注册</span> -->
      <span style="color: #fff; font-size: 5rem; cursor: pointer; padding-left: 10%;"
        @click="$router.push('/homeMobile')">去首页</span>

    </el-form>

    <!-- 短信验证码登录表单 -->
    <el-form ref="loginForm2" :model="loginForm2" :rules="loginRules2" class="login-form" v-if="loginMode == 2">
      <h3 class="title">{{ headerData[2].configValue }}</h3>
      <el-form-item prop="phone">
        <el-input v-model="loginForm2.phone" type="text" auto-complete="off" placeholder="手机号">
          <svg-icon slot="prefix" icon-class="user" class="el-input__icon input-icon" />
        </el-input>
      </el-form-item>
      <el-form-item prop="sms">
        <el-input v-model="loginForm2.sms" type="text" auto-complete="off" placeholder="手机验证码"
          @keyup.enter.native="handleLogin">
          <svg-icon slot="prefix" icon-class="password" class="el-input__icon input-icon" />
        </el-input>
        <el-button ref="eleCode" :disabled="disabled" type="primary" style="position: absolute;right: 0;"
          @click="getVerificationCode">{{ codeText }}</el-button>
      </el-form-item>
      <el-form-item style="width:100%;">
        <el-button :loading="loading" size="medium" type="primary" style="width:100%;" class="loginbt"
          @click.native.prevent="handleLogin2">
          <span v-if="!loading">登 录</span>
          <span v-else>登 录 中...</span>
        </el-button>
      </el-form-item>

      <span style="color: #fff; font-size: 5rem; cursor: pointer;" @click="changeLoginMode">{{ loginModeText }}</span>
      <!-- <span style="color: #fff; font-size: 1.2rem; cursor: pointer; padding-left: 10%;"
        @click="$router.push('/publicService/register')">去注册</span>
      <span style="color: #fff; font-size: 1.2rem; cursor: pointer; padding-left: 10%;"
        @click="$router.push('/')">去首页</span> -->

    </el-form>


    <!--  底部  -->
    <div class="el-login-footer">
      <span>Copyright © 2018-2023 SJY All Rights Reserved.</span>
    </div>
  </div>
</template>

<script>
import { getCodeImg, getCodeSms } from "@/api/login";
import Cookies from "js-cookie";
import { encrypt, decrypt } from '@/utils/jsencrypt'
import { headerAndFootData } from "@/api/menhu/homeView"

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
        code: [{ required: true, trigger: "change", message: "请输入验证码" }]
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
    let params = {
      pageNum: 1,
      pageSize: 4
    }
    headerAndFootData(params).then(res => {
      this.headerData = res.rows
    })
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
          this.$store.dispatch("Login", this.loginForm).then(() => {
            this.$router.push('/homeMobile')
          }).catch(() => {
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
            this.$router.push('/homeMobile')
          }).catch(() => {
            this.loading = false;
          });
        }
      });
    }
  }
};
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
.login {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  background-image: url("../assets/images/login-background.jpg");
  background-size: cover;
}

.title {
  margin: 0px auto 30px auto;
  text-align: center;
  /* color: #707070; */
  color: #fff;
  font-size: 12px;
}

.login-form {
  border-radius: 6px;
  background: #3e85e9;
  width: 100%;
  padding: 25px 25px 5px 25px;

  .el-input {
    height: 38px;

    input {
      height: 38px;
    }
  }

  .input-icon {
    height: 39px;
    width: 14px;
    margin-left: 2px;
  }
}

.login-tip {
  font-size: 13px;
  text-align: center;
  color: #bfbfbf;
}

.login-code {
  width: 33%;
  height: 38px;
  float: right;

  img {
    cursor: pointer;
    vertical-align: middle;
  }
}

.el-login-footer {
  height: 40px;
  line-height: 40px;
  position: fixed;
  bottom: 0;
  width: 100%;
  text-align: center;
  color: #fff;
  font-family: Arial;
  font-size: 12px;
  letter-spacing: 1px;
}

.login-code-img {
  height: 38px;
}

.loginbt {
  color: #353535;
  font-weight: bolder;
  background-color: rgb(230, 235, 227);
  border-color: rgb(212, 212, 213);
}

.loginbt:hover,
.loginbt:focus {
  background: var(--el-button-hover-color);
  background: rgb(207, 211, 205);
  /* border-color: var(--el-button-hover-color); */
  border-color: #d1d2d2;
  color: var(--el-button-font-color);
}

::v-deep .el-checkbox__label {
  color: #fff !important;
}
</style>
