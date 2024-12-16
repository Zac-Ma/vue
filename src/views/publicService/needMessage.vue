<template>
  <div class="home">
    <el-container>
      <el-header style="height: 15%;">
        <MyHeader></MyHeader>
        <MyNavigationBar fa-msg="数改需求"></MyNavigationBar>


      </el-header>

      <el-main>
        <div class="f1">
          <div class="xq"><img src="@/assets/img/blue.png" alt="">我要接洽</div>
          <el-form ref="form2" :model="form2" label-width="130px" :rules="Rules" style="width: 80%;margin: 0 auto;">
            <el-form-item label="留言" prop="comment">
              <el-input type="textarea" v-model="form2.comment" :autosize="{ minRows: 5, maxRows: 10 }"></el-input>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="submit" style="margin-left: 40rem
              ;">需求回复</el-button>
              <el-button type="primary" @click="cancel">返回</el-button>
            </el-form-item>

          </el-form>

        </div>

        <div class="f2">

          <div class="xq"><img src="@/assets/img/blue.png" alt="">数字化改造需求</div>

          <el-form ref="form" :model="form" label-width="130px" style="width: 80%;margin: 0 auto;">
            <el-form-item label="企业名称">
              <el-input v-model="form.companyName" :readonly="true"></el-input>
            </el-form-item>
            <el-form-item label="所属行业">
              <el-input v-model="form.industry" :readonly="true"></el-input>
            </el-form-item>
            <el-form-item label="项目名称" prop="projectName">
              <el-input v-model="form.projectName" :readonly="true"></el-input>
            </el-form-item>
            <el-form-item label="数字化需求">
              <el-input type="textarea" v-model="form.digitalDemand" :autosize="{ minRows: 5, maxRows: 10 }"
                :readonly="true"></el-input>
            </el-form-item>
            <el-form-item label="智能化需求">
              <el-input type="textarea" v-model="form.intelligentDemand" :autosize="{ minRows: 5, maxRows: 10 }"
                :readonly="true"></el-input>
            </el-form-item>
            <el-form-item label="绿色化需求">
              <el-input type="textarea" v-model="form.greenDemand" :autosize="{ minRows: 5, maxRows: 10 }"
                :readonly="true"></el-input>
            </el-form-item>
            <el-form-item label="融资需求">
              <el-input type="textarea" v-model="form.financialDemand" :autosize="{ minRows: 5, maxRows: 10 }"
                :readonly="true"></el-input>
            </el-form-item>
            <el-form-item label="联系人">
              <el-input v-model="form.contact" :readonly="true"></el-input>
            </el-form-item>
            <el-form-item label="联系号码">
              <el-input v-model="form.contactPhone" :readonly="true"></el-input>
            </el-form-item>
            <el-form-item label="公司职务">
              <el-input v-model="form.companyPosition" :readonly="true"></el-input>
            </el-form-item>
            <!-- <el-form-item prop="notice">
              <el-radio-group v-model="form.notice">
                <el-radio label="邮箱通知"></el-radio>
                <el-radio label="短信通知"></el-radio>
              </el-radio-group>
            </el-form-item> -->

          </el-form>
        </div>

      </el-main>

      <el-footer style="height: 5%;">
        <div class="foots">
          <MyFoots></MyFoots>
        </div>
      </el-footer>
    </el-container>
  </div>
</template>

<script>
import MyHeader from '@/components/menhu/MyHeader.vue'
import MyNavigationBar from '@/components/menhu/MyNavigationBar.vue'
import MyFoot from '@/components/menhu/MyFoot.vue'
import MyFoots from '@/components/menhu/MyFoots.vue'
import { addComment, getDigitalDemand } from '@/api/menhu/need'

import { getInfo } from '@/api/login'

export default {
  data() {
    return {
      id: null,
      creditCode:null,
      companyName:null,
      form: {
        companyName: '',
        industry: '',
        projectName: '',
        digitalDemand: '',
        intelligentDemand: '',
        greenDemand: '',
        financialDemand: '',
        contact: '',
        contactPhone: '',
        office: '',
        companyPosition: ''
      },
      form2: {
        comment: ''
      },

      Rules: {
        comment: [
          { required: true, trigger: "blur", message: "请输入回复" },
        ],
      },
    }
  },

  //引入组件
  components: {
    MyFoots,
    MyFoot,
    MyHeader,
    MyNavigationBar
  },
  methods: {
    submit() {
      this.$refs.form2.validate(valid => {
        if (valid) {
          
          let params = {
            commentType: 1, //评论类型：数字化需求评论、产品服务评论、解决方案评论等【必须】",
            businessId: this.id, //评论业务ID，例如数字化需求id，【必须】",
            businessName: this.form.digitalDemand, //评论业务名称，例如数字化需求名称 【必须】",
            commentContent: this.form2.comment,  //评论内容，【必须】",
            creditCode: this.creditCode,  //评论人所在企业统一社会信用代码",
            companyName: this.companyName, //评论人所在企业名称",
            replyContent: null, //跟帖回复内容",
            followId: null,  //跟帖主ID"

          }
          addComment(params).then(response => {
            if (response.code == 200) {
              alert('提交成功!')
            } else {
              alert('提交失败!' + response.msg)
            }
          })
        }
      })
    },

    cancel() {
      this.$router.back(-1)
    },


  },

  mounted() {
    this.id = this.$route.query.id;
    getDigitalDemand(this.id).then(res => {
      this.form = res.data
    })

    getInfo().then(res => {
      this.creditCode = res.user.creditCode
      this.companyName = res.user.companyName
    }).catch(() => { })

  }
}



</script>
<style lang="scss" scoped>
.home {
  background-color: #F4F5F7;
}

.el-header {
  width: 100%;
  margin: 0;
  padding: 0;
}

.el-main {
  width: 80%;
  margin: 0 auto;
  padding: 0;
  background-color: #fff;

  .f1 {
    width: 100%;
    margin-top: 2rem;

    .xq {
      font-size: 1.8rem;
      font-weight: bold;
      display: flex;
      align-items: center;
      margin-bottom: 3rem;

      img {
        height: 1.5rem;
        margin-left: 5rem;
        padding-right: 2rem;
      }
    }
  }

  .f2 {
    width: 100%;
    margin-top: 2rem;

    .title {
      width: 100%;
      font-size: 2rem;
      font-weight: bold;
      margin: 1rem 0;
      text-align: center;
    }

    .tri {
      width: 0;
      height: 0;
      margin: 0 auto;
      border-right: 1.5rem solid transparent;
      border-left: 1.5rem solid transparent;
      border-top: 1.5rem solid rgb(216, 30, 6);
    }

    .xq {
      font-size: 1.8rem;
      font-weight: bold;
      display: flex;
      align-items: center;
      margin-bottom: 3rem;

      img {
        height: 1.5rem;
        margin-left: 5rem;
        padding-right: 2rem;
      }
    }

    ::v-deep .el-form-item__label {
      font-size: 1.5rem;
      font-weight: bold;
    }
  }
}

.el-footer {
  margin: 0;
  padding: 0;

  .foots {
    width: 100%;
    // margin-top:20rem;
  }
}

::v-deep .amap-logo {
  display: none !important;
}

::v-deep .amap-copyright {
  display: none !important;
}</style>