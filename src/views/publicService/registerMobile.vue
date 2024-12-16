<template>
  <div class="home">
    <el-container>
      <el-header style="height: 15%;">
        <MyHeaderMobile></MyHeaderMobile>

      </el-header>

      <el-main>
        <div class="main">
          <el-steps :active="active" finish-status="success" simple style="margin: 3rem">
            <el-step title="创建账号"></el-step>
            <el-step title="选择角色"></el-step>
            <el-step title="企业认证"></el-step>
          </el-steps>


          <div class="a0" v-if="active == 1">
            <div class="choose">
              <div @click="choose(1, $event)">我是服务商</div>
              <div @click="choose(2, $event)">我是制造企业</div>
            </div>
            <el-button type="primary" style="display:block;width: 60%; margin: 10rem auto;" @click="next1">确定</el-button>
          </div>

          <div class="a1" v-if="active == 0">
            <el-form ref="form" :model="form" label-width="100px" :rules="registerRules">

              <!-- <div @click="" style="color:rgb(98, 144, 211);text-align: right; margin-bottom:1rem">外籍人士注册></div> -->

              <el-form-item label="用户名" prop="username">
                <el-input v-model="form.username" placeholder="4~20个字符,第一位必须字母,支持字母、数字组合"></el-input>
              </el-form-item>

              <!-- <div style="text-align: right; margin-bottom:1rem">没有手机号?<span @click=""
                  style="color:rgb(98, 144, 211)">试试绿色通道></span></div> -->

              <el-form-item label="手机号" prop="phone">
                <el-input v-model="form.phone" placeholder="请输入您的手机号码"></el-input>
              </el-form-item>
              <!-- <el-form-item label="图片验证码" prop="picture">
                <el-input v-model="form.picture" placeholder="请输入图片验证码"></el-input>
                <img :src="codeUrl" @click="getCode" style="position: absolute;right: 0;height: 100%;" />
              </el-form-item> -->
              <el-form-item label="短信验证码" prop="sms">
                <el-input v-model="form.sms" placeholder="请输入短信验证码"></el-input>
                <el-button ref="eleCode" :disabled="disabled" type="primary"
                  style="position: absolute;right: 0;width: 40%;" @click="getVerificationCode">{{ codeText }}</el-button>
              </el-form-item>
              <el-form-item label="密码" prop="pwd">
                <el-input v-model="form.pwd" placeholder="8~20个字符,必须由数字,大小写字母和符号组成"></el-input>
              </el-form-item>
              <el-form-item label="确认密码" prop="confirmPwd">
                <el-input v-model="form.confirmPwd" placeholder="请确认输入密码"></el-input>
              </el-form-item>


              <!-- <el-form-item>
                <el-checkbox v-model="form.synchronous" style="color:rgb(98, 144, 211)">同步成为国家政务服务平台用户</el-checkbox>
              </el-form-item> -->

              <el-form-item>
                <el-button type="primary" style="display:block;width: 100%; margin: 0 auto;" @click="next2">注册</el-button>
              </el-form-item>

              <el-form-item prop="agree">
                <el-checkbox v-model="form.agree">我已阅读并同意<a style="text-decoration: none;"
                    href="#">《浙江政务服务网注册协议》</a></el-checkbox>
              </el-form-item>
            </el-form>

          </div>

          <div class="a2" v-if="active == 2">

            <el-form ref="form2" :model="form2" label-width="140px" :rules="registerRules2">
              <el-form-item label="企业名称" prop="companyName">
                <el-input v-model="form2.companyName" placeholder="请输入企业名称"></el-input>
              </el-form-item>
              <el-form-item label="统一社会信用代码" prop="companyId">
                <el-input v-model="form2.companyId" placeholder="请输入统一社会信用代码"></el-input>
              </el-form-item>

              <el-form-item label="营业执照" prop="avatar">
                <el-upload class="avatar-uploader" action="/api/common/upload" :on-success="handleAvatarSuccess1"
                  :show-file-list="false">
                  <img v-if="form2.imageUrl1" :src="form2.imageUrl1" class="avatar" />
                  <i v-else class="el-icon-plus avatar-uploader-icon"></i>
                </el-upload>
              </el-form-item>

              <el-form-item label="企业授权书" prop="avatar">
                <el-upload class="avatar-uploader" action="/api/common/upload" :on-success="handleAvatarSuccess2"
                  :show-file-list="false">
                  <img v-if="form2.imageUrl2" :src="form2.imageUrl2" class="avatar" />
                  <i v-else class="el-icon-plus avatar-uploader-icon"></i>
                </el-upload>
                <!-- <span @click="download"
                  style="position: absolute;right: 40%;top:60%;text-decoration: none;color: rgb(98, 144, 211);cursor: pointer;">下载模板</span> -->
              </el-form-item>
              <el-form-item>
                <span @click="rechoose"
                  style="text-decoration: none;color: rgb(98, 144, 211);cursor: pointer;">重新选择角色</span>
                <el-button type="primary" style="display:block;width: 80%; margin: 0 auto;" @click="next3">提交</el-button>
              </el-form-item>


            </el-form>
          </div>

          <div class="a3" v-if="active == 3">

            <el-button v-if="$route.query.step != 2" type="primary" style="display:block;width: 60%; margin: 5rem auto ;"
              @click="$router.push('/login')">注册完成,前往登录</el-button>
            <el-button v-if="$route.query.step != 2" type="primary" style="display:block;width: 60%; margin: 5rem auto ;"
              @click="$router.push('/')">注册完成,前往首页</el-button>

            <el-button v-if="$route.query.step == 2" type="primary" style="display:block;width: 60%; margin: 5rem auto ;"
              @click="logout">账户信息完善完成,请重新登录</el-button>
          </div>


        </div>

      </el-main>

      <el-footer style="height: 5%;">
        <div class="footer">

        </div>

      </el-footer>
    </el-container>
  </div>
</template>

<script>
import MyHeaderMobile from '@/components/menhu/MyHeaderMobile.vue'
import router from '@/router';
import { registerByData, registerByCompany, getCodeImg, getCodeSms } from '@/api/menhu/register'
import { getInfo } from '@/api/login'

export default {
  data() {
    const equalToPassword = (rule, value, callback) => {
      if (this.form.pwd !== value) {
        callback(new Error("两次输入的密码不一致"));
      } else {
        callback();
      }
    };
    return {
      active: 0,
      chooseId: 0,

      codeUrl: "",
      captchaEnabled: true,
      uuid: "",

      codeText: '获取验证码',
      timer: 5,
      disabled: false,

      form: {
        username: '',
        phone: '',
        picture: '',
        sms: '',
        pwd: '',
        confirmPwd: '',
        synchronous: false,
        agree: [],
      },

      registerRules: {
        username: [
          { required: true, trigger: "blur", message: "请输入您的账号" },
          // { pattern: '^1[3|4|5|7|8][0-9]{9}$', trigger: "blur", message: '账号格式错误' }

        ],
        phone: [
          { required: true, trigger: "blur", message: "请输入您的手机号码" },
          // { pattern: '^1[3|4|5|7|8][0-9]{9}$', trigger: "blur", message: '手机号码格式错误' }
        ],
        picture: [
          { required: true, trigger: "blur", message: "请输入图片验证码" },

        ],
        sms: [
          { required: true, trigger: "blur", message: "请输入短信验证码" },

        ],
        pwd: [
          { required: true, trigger: "blur", message: "请输入您的密码" },
          // { pattern: '^1[3|4|5|7|8][0-9]{9}$', trigger: "blur", message: '密码格式错误' }
        ],
        confirmPwd: [
          { required: true, trigger: "blur", message: "请再次输入您的密码" },
          { required: true, validator: equalToPassword, trigger: "blur" }
        ],
        agree: [
          { type: 'array', required: true, trigger: "change", message: "请勾选" },
        ],
      },

      registerRules2: {
        companyName: [
          { required: true, trigger: "blur", message: "请输入企业名称" },
          // { pattern: '^1[3|4|5|7|8][0-9]{9}$', trigger: "blur", message: '账号格式错误' }

        ],
        companyId: [
          { required: true, trigger: "blur", message: "请输入统一社会信用代码" },
          // { pattern: '^1[3|4|5|7|8][0-9]{9}$', trigger: "blur", message: '手机号码格式错误' }
        ],

      },

      id: '', //注册后返回的id

      form2: {
        companyName: '',
        companyId: '',
        imageUrl1: '',
        imageUrl2: ''
      },

    };
  },

  components: {
    MyHeaderMobile
  },

  methods: {
    async logout() {
      this.$store.dispatch('LogOut').then(() => {
        // location.href = '/login';
        this.$router.push('/login')
      })
    },

    next() {
      if (this.active++ > 2) this.active = 0;
    },

    choose(i, e) {
      if (e.target.className == '') {
        e.target.className = 'active'
        for (let j = 0; j < e.target.parentElement.children.length; j++) {
          if (e.target.parentElement.children[j] != e.target) {
            e.target.parentElement.children[j].className = ''
          }
        }
      }
      else {
        e.target.className = ''
      }

      this.chooseId = i
    },

    next1() {
      this.next()
    },

    //获取验证码图片
    getCode() {
      getCodeImg().then(res => {
        this.captchaEnabled = res.captchaEnabled === undefined ? true : res.captchaEnabled;
        if (this.captchaEnabled) {
          this.codeUrl = "data:image/gif;base64," + res.img;
          this.uuid = res.uuid;
        }
      });
    },
    //获取短信验证码
    getVerificationCode() {
      let model = /^[1][3,4,5,7,8,9][0-9]{9}$/;
      if (model.test(this.form.phone)) {
        let params = {
          phoneNumbers: this.form.phone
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


    //注册
    next2() {
      this.$refs.form.validate(valid => {
        if (valid) {
          let data = {
            userName: this.form.username,
            phonenumber: this.form.phone,
            code: this.form.sms,
            password: this.form.pwd,
            // synchronous: this.form.synchronous,
          }
          registerByData(data).then(response => {
            // console.log(response);
            this.id = response.id

            if (response.code == 200) {
              this.next()
            } else {
              alert('注册失败!' + response.msg)
            }
          })
        }
      });
    },

    next3() {
      this.$refs.form2.validate(valid => {
        if (valid) {
          let param = {
            userId: this.id,
            companyType: this.chooseId,
            companyName: this.form2.companyName,
            creditCode: this.form2.companyId,
            businessImage: this.form2.imageUrl1,
            authorization: this.form2.imageUrl2
          }
          registerByCompany(param).then(response => {
            // console.log(response);

            if (response.code == 200) {
              this.next()
            } else {
              alert('企业认证失败!' + response.msg)
            }
          })


        }
      });
    },


    handleAvatarSuccess1(res, file) {
      // console.log(res);
      this.form2.imageUrl1 = res.url;
    },
    handleAvatarSuccess2(res, file) {
      // console.log(res);
      this.form2.imageUrl2 = res.url;
    },

    download() {
      console.log('下载模板');
    },
    rechoose() {
      this.active = 1
    }


  },

  created() {
    // this.getCode();

    if (this.$route.query.step == 2) {
      this.next()
      getInfo().then(res => {
        this.id = res.user.userId
      })
    }
  },


}
</script>

<style lang="scss" scoped>
// .home {
//   background-color: #F4F5F7;
// }

.el-header {
  width: 100%;

  margin: 0;
  padding: 0;

  .zjzw-head {
    width: 100%;
    height: 10rem;
    display: flex;
    justify-content: center;
    position: relative;
    float: left;

    img {
      position: absolute;
      width: 5rem;
      height: 5rem;
      left: 25rem;
      top: 1.8rem;
    }

    p {
      position: absolute;
      font-size: 1.6rem;
      display: inline-block;
      display: flex;
      top: 1.2rem;
      left: 33rem;

      span {
        display: inline-block;
        position: absolute;
        font-size: 3.2rem;
        font-weight: 500;
        letter-spacing: 2px;
        padding-top: 1.6rem;
        white-space: nowrap;
        left: 0.15rem;

      }

    }

    .qy {
      width: 5rem;
      height: 3rem;
      position: absolute;
      left: 62rem;
      top: 4rem;
      border: 1px solid #999;
      border-radius: 1rem;
      text-align: center;
      line-height: 3rem;
    }

    div {
      height: 2rem;
      position: absolute;
      right: 29rem;
      top: 1.1rem;

      .ce {
        // color: #575757;
        font-size: 1.8rem;
        // font-weight: bold;
        position: absolute;
        right: 30rem;
        top: 1rem;
      }

      span {

        display: inline-block;
        position: absolute;
        font-size: 1rem;
        font-weight: 500;
        letter-spacing: 2px;
        padding-top: 1.6rem;
        white-space: nowrap;
        left: 0.15rem;
        top: 4rem;
      }

      button {
        display: inline-block;
        position: absolute;
        color: red;
        white-space: nowrap;
        left: 9rem;
        top: 5.6rem;
        cursor: pointer;
      }
    }
  }





}

.el-main {
  width: 100%;
  padding: 5rem 0;
  margin: 0 auto 0;
  background-color: rgb(242, 242, 242);
  display: flex;
  justify-content: center;
  align-items: center;

  .main {
    width: 100%;
    height: 80%;
    background-color: #fff;

    ::v-deep .el-step__title {
      font-size: 12px;
    }

    .a0 {
      width: 100%;
      height: 100%;

      .choose {
        width: 100%;

        display: flex;
        justify-content: space-evenly;
        align-items: center;
        margin-top: 10rem;

        div {
          width: 40%;
          height: 30rem;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 6rem;
          background-color: rgb(242, 242, 242);
        }

      }
    }

    .a1 {
      width: 90%;
      height: 100%;
      margin: 0 auto;
    }

    .a2 {
      width: 90%;
      height: 100%;
      margin: 0 auto;
    }




  }
}

.el-footer {
  width: 100%;
  padding: 0;

  .footer {
    width: 100% !important;
    height: 10rem;
    background-color: rgb(169, 209, 248);
  }
}

.active {
  background-color: rgb(20, 146, 255) !important;
  color: white;
}
</style>