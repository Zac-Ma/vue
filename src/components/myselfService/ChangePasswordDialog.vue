<template>
  <el-dialog
    title="修改密码"
    :visible="localVisible"
    width="450px"
    @close="handleClose"
  >
    <div>
      <el-form ref="form" :model="form" label-width="100px">
        <!-- 手机号显示，父组件传递过来，输入框不可编辑 -->
        <el-form-item label="手机号：" prop="phone">
          <el-input 
            v-model="form.phone" 
            disabled 
            class="input-readonly"
            style="width: 300px;"
          ></el-input>
        </el-form-item>

        <!-- 验证码输入框和按钮 -->
        <el-form-item label="验证码：" prop="verificationCode">
          <div class="verification-wrapper">
            <el-input
              v-model="form.verificationCode"
              placeholder="请输入验证码"
              class="input-code"
            />
            <el-button
              type="primary"
              :disabled="isCodeSending"
              @click="getVerificationCode"
              class="btn-code"
            >
              {{ codeButtonText }}
            </el-button>
          </div>
        </el-form-item>

        <!-- 新密码输入框 -->
        <el-form-item label="新密码：" prop="password">
          <el-input
            type="password"
            v-model="form.password"
            placeholder="请输入新密码"
            style="width: 300px;"
          />
        </el-form-item>

        <!-- 确认密码输入框 -->
        <el-form-item label="确认密码：" prop="confirmPassword">
          <el-input
            type="password"
            v-model="form.confirmPassword"
            placeholder="请确认新密码"
            style="width: 300px;"
          />
        </el-form-item>
      </el-form>
    </div>

    <div slot="footer" class="dialog-footer">
      <el-button @click="closeDialog" class="btn-cancel">关闭</el-button>
      <el-button type="primary" @click="submitForm" class="btn-submit">
        提交
      </el-button>
    </div>
  </el-dialog>
</template>

<script>
import { sendSmsRegister, modifyPhone } from "@/api/login"; 
export default {
  name: "ChangePasswordDialog",
  props: {
    visible: {
      type: Boolean,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    userId: {
      required: true,
    },
  },
  data() {
    return {
      localVisible: this.visible, // 本地数据，接收 visible 值以避免直接修改 prop
      form: {
        phone: this.phone, // 手机号，只读
        verificationCode: "", // 验证码
        password: "", // 新密码
        confirmPassword: "", // 确认密码
        userId: this.userId,
      },
      rules: {
        verificationCode: [
          { required: true, message: "请输入验证码", trigger: "blur" },
        ],
        password: [
          { required: true, message: "请输入新密码", trigger: "blur" },
          { min: 6, message: "密码长度不能少于6位", trigger: "blur" },
        ],
        confirmPassword: [
          {
            required: true,
            message: "请确认新密码",
            trigger: "blur",
          },
          {
            validator: (rule, value, callback) => {
              if (value !== this.form.password) {
                callback(new Error("两次输入密码不一致"));
              } else {
                callback();
              }
            },
            trigger: "blur",
          },
        ],
      },
      isCodeSending: false, // 是否正在发送验证码
      codeCountdown: 60, // 验证码倒计时时间
    };
  },
  computed: {
    codeButtonText() {
      return this.isCodeSending
        ? `${this.codeCountdown}s后重新获取`
        : "获取验证码";
    },
  },
  watch: {
    visible(newVal) {
      this.localVisible = newVal;
    },
    localVisible(newVal) {
      this.$emit("update:visible", newVal);
    },
    phone(newValue) {
      this.form.phone = newValue;
    },
  },
  methods: {
    // 获取验证码按钮点击事件
    getVerificationCode() {
      if (this.isCodeSending) return; // 防止重复点击
      this.isCodeSending = true;
      this.codeCountdown = 60;

      // 调用接口获取验证码
      sendSmsRegister({ phone: this.form.phone }) // 发送手机号获取验证码
        .then((response) => {
          // 验证码发送成功
          this.$message.success("验证码已发送到手机号！");
          // 开始倒计时
          const timer = setInterval(() => {
            this.codeCountdown -= 1;
            if (this.codeCountdown <= 0) {
              clearInterval(timer);
              this.isCodeSending = false;
            }
          }, 1000);
        })
        .catch((error) => {
          // 处理获取验证码失败的情况
          this.$message.error("验证码发送失败，请重试！");
          this.isCodeSending = false; // 重置按钮状态
        });
    },

    // 提交表单
    submitForm() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          modifyPhone(this.form)
            .then((res) => {
              console.log(res);
            });
          this.closeDialog(); // 提交后关闭弹窗
        } else {
          console.log("表单验证失败");
        }
      });
    },

    // 关闭弹窗并重置表单
    closeDialog() {
      this.localVisible = false; // 更新本地 visible，触发父组件同步
      this.resetForm(); // 重置表单内容
    },

    // 弹窗关闭时触发，通知父组件关闭弹窗
    handleClose() {
      this.$emit("update:visible", false);
      this.resetForm();
    },

    // 重置表单数据
    resetForm() {
      this.$refs.form.resetFields(); // 清空表单内容
      this.codeCountdown = 60; // 重置验证码倒计时
      this.isCodeSending = false; // 重置验证码按钮状态
    },
  },
};
</script>

<style scoped>
/* 表单整体样式 */
.change-password-form {
  margin-top: 20px;
}

/* 手机号输入框样式（只读） */
.input-readonly {
  background-color: #f5f7fa; /* 浅灰色背景 */
  border: 1px solid #dcdfe6; /* 边框 */
  color: #606266; /* 字体颜色 */
  width: 300px;
}

/* 验证码输入框和按钮布局 */
.verification-wrapper {
  display: flex;
  gap: 10px; 
}

.input-code {
  flex: 1;
}

.btn-code {
  flex-shrink: 0;
  width: 100px; 
}

/* 底部按钮样式 */
.btn-cancel {
  color: #606266;
  border: 1px solid #dcdfe6;
  background-color: white;
}

.btn-cancel:hover {
  border-color: #409eff;
  color: #409eff;
}

.btn-submit {
  background-color: #409eff;
  color: white;
  border: 1px solid #409eff;
}

.btn-submit:hover {
  background-color: #66b1ff;
  border-color: #66b1ff;
}

/* 弹窗底部按钮布局 */
.dialog-footer {
  text-align: right;
}
</style>
