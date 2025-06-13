<template>
  <div class="register-container">
    <!-- 注册表单 -->
    <div class="register-box">
      <!-- 蓝色顶部线段 -->
      <div class="blue-line"></div>

      <!-- 表单标题 -->
      <h2 class="form-title">新用户注册</h2>

      <!-- 表单内容 -->
      <el-form :model="registerForm" :rules="registerRules" ref="registerForm" label-width="100px">
        <!-- 手机号 -->
        <el-form-item label="手机号：" prop="phone">
          <el-input v-model="registerForm.phone" placeholder="请输入手机号" class="custom-input"></el-input>
        </el-form-item>

        <!-- 短信验证码 -->
        <el-form-item label="短信验证码：" prop="code">
          <div class="code-input-wrapper">
            <el-input
              v-model="registerForm.smsCode"
              placeholder="请输入验证码"
              class="custom-input code-input"
            ></el-input>
            <el-button
              type="primary"
              class="code-button"
              @click="sendCode"
              :disabled="countdown > 0"
            >
              {{ countdown > 0 ? `${countdown}s` : "获取验证码" }}
            </el-button>
          </div>
        </el-form-item>

        <!-- 真实姓名 -->
        <el-form-item label="真实姓名：" prop="userName">
          <el-input v-model="registerForm.userName" placeholder="请输入真实姓名" class="custom-input"></el-input>
        </el-form-item>

        <!-- 身份证号 -->
        <el-form-item label="身份证号：" prop="identityCardNumber">
          <el-input v-model="registerForm.identityCardNumber" placeholder="请输入身份证号" class="custom-input"></el-input>
        </el-form-item>

        <!-- 登录密码 -->
        <el-form-item label="登录密码：" prop="password">
          <el-input 
            v-model="registerForm.password" 
            placeholder="请设置登录密码" 
            show-password 
            class="custom-input"
          ></el-input>
        </el-form-item>

        <!-- 确认密码 -->
        <el-form-item label="确认密码：" prop="confirmPassword">
          <el-input 
            v-model="registerForm.confirmPassword" 
            placeholder="请确认登录密码" 
            show-password 
            class="custom-input"
          ></el-input>
        </el-form-item>

        <!-- 提交按钮 -->
        <el-button  type="primary" class="submit-button" @click="submitForm">立即注册</el-button>
        
      </el-form>

      <!-- 返回登录 -->
      <div class="back-login" @click="goBackLogin">返回登录</div>
    </div>
  </div>
</template>

<script>
import { sendSmsRegister, register } from "@/api/login";

export default {
  name: "Register",
  data() {
    return {
      countdown: 0, // 倒计时变量
      registerForm: {
        phone: "",
        userName: "",
        identityCardNumber: "",
        password: "",
        confirmPassword: "",
        smsCode: "",
      },
      registerRules: {
        phone: [
          { required: true, trigger: "blur", message: "请输入手机号" },
          { pattern: /^[0-9]{11}$/, message: "请输入有效的手机号", trigger: "blur" },
        ],
        smsCode: [
          { required: true, trigger: "change", message: "请输入验证码" },
        ],
        userName: [
          { required: true, trigger: "blur", message: "请输入真实姓名" },
        ],
        identityCardNumber: [
          { required: true, trigger: "blur", message: "请输入身份证号" },
        ],
        password: [
          { required: true, trigger: "blur", message: "请输入密码" },
          { min: 6, max: 20, message: "密码长度在 6 到 20 个字符之间", trigger: "blur" },
        ],
        confirmPassword: [
          { required: true, trigger: "blur", message: "请确认密码" },
          { validator: this.equalToPassword, trigger: "blur" },
        ],
      },
    };
  },
  methods: {
    // 密码确认验证
    equalToPassword(rule, value, callback) {
      if (this.registerForm.password !== value) {
        callback(new Error("两次输入的密码不一致"));
      } else {
        callback();
      }
    },
    
    // 获取验证码
    sendCode() {
      if (!this.registerForm.phone) {
        this.$message.error("请输入手机号");
        return;
      }

      // 调用发送验证码接口
      sendSmsRegister(this.registerForm.phone).then((res) => {
        if (res.code ==200) {
          this.startCountdown();
        } else {
          this.$message.error("发送验证码失败");
        }
      });
    },

    // 启动倒计时
    startCountdown() {
      this.countdown = 60;
      const interval = setInterval(() => {
        this.countdown--;
        if (this.countdown <= 0) {
          clearInterval(interval);
        }
      }, 1000);
    },

    // 提交表单
    submitForm() {
      this.$refs.registerForm.validate((valid) => {
        if (valid) {
          const formData = {
            ...this.registerForm,
            smsCode: this.registerForm.smsCode, // 添加短信验证码
          };
          register(formData).then((res) => {
            if (res.code == 200) {
              this.$message.success("注册成功！");
              this.$router.push("/login"); // 跳转到登录页面
            } else {
              this.$message.error(res.message || "注册失败");
            }
          }).catch((error) => {
            this.$message.error(error.message || "注册失败");
          });
        }
      });
    },

    // 返回登录页面
    goBackLogin() {
      this.$router.push("/login");
    },
  },
};
</script>



<style scoped>
.el-form-item {
  margin-bottom: 0; /* 取消底部间距 */
}
.register-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background:url(../assets/images/login_bg.png)
}

.register-box {
  width: 420px;
  padding: 30px;
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
  text-align: center;
  position: relative;
}

.blue-line {
  position: absolute;
  top: -4px;
  left: 50%;
  transform: translateX(-50%);
  width: 100px;
  height: 4px;
  background-color: #409eff;
  border-radius: 2px;
}

.form-title {
  font-size: 22px;
  font-weight: bold;
  margin-bottom: 30px;
}

.custom-input {
  height: 42px;
}

.code-input-wrapper {
  display: flex;
  align-items: center;
}

.code-input {
  flex: 1;
}

.code-button {
  margin-left: 10px;
  height: 42px;
  font-size: 14px;
  background-color: #409eff;
  border-radius: 4px;
  color: #fff;
}

.submit-button {
  width: 100%;
  height: 45px;
  font-size: 16px;
  background-color: #409eff;
  border-radius: 6px;
  color: #fff;
}

.submit-button:hover {
  background-color: #66b1ff;
}

.back-login {
  margin-top: 15px;
  font-size: 14px;
  color: #409eff;
  cursor: pointer;
}

.back-login:hover {
  text-decoration: underline;
}
</style>
