<template>
  <div class="home">
    <el-container>
      <el-header style="height: 15%;">
        <MyHeaderMobile></MyHeaderMobile>
        <MyNavigationBarMobile></MyNavigationBarMobile>


      </el-header>

      <el-main>
        <div class="f1">
          <div class="lx"><img src="@/assets/img/blue.png" alt="">联系方式</div>
          <div class="bottom">
            <div class="list">
              <div class="listitem">
                <img src="@/assets/img/need1.png" alt="">
                <span>{{ companyInfo.contactNumber }}</span>
              </div>
              <div class="listitem">
                <img src="@/assets/img/need2.png" alt="">
                <span>{{ companyInfo.mailbox }}</span>
              </div>
              <div class="listitem">
                <img src="@/assets/img/need3.png" alt="">
                <span>{{ companyInfo.website }}</span>
              </div>
              <div class="listitem">
                <img src="@/assets/img/need4.png" alt="">
                <span>{{ companyInfo.companyRegisteredAddress }}</span>
              </div>
            </div>
            <div id="container" style="width:50%;height:50rem;margin-right: 5rem;margin-top: 3rem;">
            </div>
          </div>

        </div>

        <div class="f2">
          <div class="title">给{{ companyInfo.companyName }}提需求</div>
          <div class="tri"></div>

          <div class="xq"><img src="@/assets/img/blue.png" alt="">数字化改造需求</div>

          <el-form ref="form" :model="form" :rules="NeedRules" label-width="80px" style="width: 95%;margin: 0 auto;">
            <el-form-item label="企业名称" prop="companyName">
              <el-input v-model="form.companyName" placeholder="请输入企业名称"></el-input>
            </el-form-item>
            <el-form-item label="所属行业" prop="industry">
              <el-select v-model="form.industry" placeholder="请选择所属行业">
                <el-option v-for="dict in dict.type.app_industry" :key="dict.value" :label="dict.label"
                  :value="dict.value"></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="项目名称" prop="projectName">
              <el-input v-model="form.projectName" placeholder="请输入项目名称"></el-input>
            </el-form-item>
            <el-form-item label="数字化需求" prop="digital">
              <el-input type="textarea" v-model="form.digital" :autosize="{ minRows: 5, maxRows: 10 }"></el-input>
            </el-form-item>
            <el-form-item label="智能化需求" prop="intelligent">
              <el-input type="textarea" v-model="form.intelligent" :autosize="{ minRows: 5, maxRows: 10 }"></el-input>
            </el-form-item>
            <el-form-item label="绿色化需求" prop="greening">
              <el-input type="textarea" v-model="form.greening" :autosize="{ minRows: 5, maxRows: 10 }"></el-input>
            </el-form-item>
            <el-form-item label="融资需求" prop="financing">
              <el-input type="textarea" v-model="form.financing" :autosize="{ minRows: 5, maxRows: 10 }"></el-input>
            </el-form-item>
            <el-form-item label="联系人" prop="contact">
              <el-input v-model="form.contact" placeholder="请输入联系人"></el-input>
            </el-form-item>
            <el-form-item label="联系号码" prop="phone">
              <el-input v-model="form.phone" placeholder="请输入联系号码"></el-input>
            </el-form-item>
            <el-form-item label="公司职务" prop="office">
              <el-input v-model="form.office" placeholder="请输入公司职务"></el-input>
            </el-form-item>
            <el-form-item prop="notice">
              <el-radio-group v-model="form.notice">
                <el-radio label="邮箱通知"></el-radio>
                <el-radio label="短信通知"></el-radio>
              </el-radio-group>
            </el-form-item>

            <el-form-item>
              <el-button type="primary" @click="submit" style="margin-left: 15rem
              ;">提交需求</el-button>
              <el-button type="primary" @click="cancel">返回</el-button>
            </el-form-item>

          </el-form>
        </div>

      </el-main>

      <el-footer style="height: 5%;">
        <div class="foots">
          <MyFootsMobile></MyFootsMobile>
        </div>
      </el-footer>
    </el-container>
  </div>
</template>

<script>
import MyHeaderMobile from '@/components/menhu/MyHeaderMobile.vue'
import MyNavigationBarMobile from '@/components/menhu/MyNavigationBarMobile.vue'
import MyFoot from '@/components/menhu/MyFoot.vue'
import MyFootsMobile from '@/components/menhu/MyFootsMobile.vue'
import { companyInformation, addDigitalDemand } from '@/api/menhu/contact'
import AMapLoader from '@amap/amap-jsapi-loader';
import { getInfo } from '@/api/login'

export default {
  data() {
    return {
      creditCode: '',
      serviceCreditCode: '',
      companyInfo: {},
      map: null, // 绑定加载到的地图对象
      form: {
        companyName: '',
        industry: '',
        projectName: '',
        digital: '',
        intelligent: '',
        greening: '',
        financing: '',
        contact: '',
        phone: '',
        office: '',
        notice: ''
      },
      NeedRules: {
        companyName: [
          { required: true, trigger: "blur", message: "请输入公司名" },
        ],
      },
    }
  },

  dicts: ['app_industry'],
  //引入组件
  components: {
    MyFootsMobile,
    MyFoot,
    MyHeaderMobile,
    MyNavigationBarMobile
  },
  methods: {
    submit() {
      this.$refs.form.validate(valid => {
        if (valid) {
          let params = {
            serviceCreditCode: this.serviceCreditCode,
            serviceCompanyName: this.companyInfo.companyName,
            creditCode: this.creditCode,
            companyName: this.form.companyName,
            industry: this.form.industry,
            projectName: this.form.projectName,
            digitalDemand: this.form.digital,
            intelligentDemand: this.form.intelligent,
            greenDemand: this.form.greening,
            financialDemand: this.form.financing,
            contact: this.form.contact,
            contactPhone: this.form.phone,
            companyPosition: this.form.office,
            notice: this.form.notice,
          }
          addDigitalDemand(params).then(response => {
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

    loadMap() {
      window._AMapSecurityConfig = {
        securityJsCode: '0b7fff62bb4d6f79bae15c1a1483e327',
      }
      AMapLoader.load({
        "key": "7bfbe3ab215345f405c23b5eed760ca8",// 申请好的Web端开发者Key，首次调用 load 时必填
        "version": "2.0",// 指定要加载的 JSAPI 的版本
        "plugins": [], // 需要使用的的插件列表
      }).then((AMap) => {
        this.map = new AMap.Map('container', {
          center: [this.companyInfo.longitude, this.companyInfo.latitude],
          zoom: 17,
        });

        // 创建一个 Marker 实例：
        const marker = new AMap.Marker({
          position: new AMap.LngLat(this.companyInfo.longitude, this.companyInfo.latitude),

        });
        // 将创建的点标记添加到已有的地图实例：
        this.map.add(marker);
      })
    }

  },

  mounted() {
    this.serviceCreditCode = this.$route.query.creditCode;
    let params = {
      creditCode: this.serviceCreditCode
    }
    companyInformation(params).then(res => {
      this.companyInfo = res.rows[0]

      this.loadMap()
    })

    getInfo().then(res => {
      this.creditCode = res.user.creditCode
      this.form.companyName = res.user.companyName
    })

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
  width: 95%;
  margin: 0 auto;
  padding: 0;
  background-color: #fff;

  .f1 {
    width: 100%;
    margin-top: 2rem;

    .lx {
      font-size: 4rem;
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

    .bottom {
      width: 100%;
      display: flex;
      justify-content: space-between;

      .list {
        width: 35%;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        margin: 0 5rem;

        .listitem {
          padding: 2rem 0;
          border-bottom: 1px solid #ccc;
          display: flex;
          align-items: center;

          img {
            width: 20%;
          }

          span {
            font-size: 2.5rem;
            margin-left: 2rem;
            font-weight: bold;

            word-break: break-all;
            word-wrap: break-word;
          }
        }
      }

    }
  }

  .f2 {
    width: 100%;
    margin-top: 2rem;

    .title {
      width: 100%;
      font-size: 5rem;
      font-weight: bold;
      margin: 4rem 0;
      text-align: center;
    }

    .tri {
      width: 0;
      height: 0;
      margin: 0 auto;
      border-right: 3rem solid transparent;
      border-left: 3rem solid transparent;
      border-top: 3rem solid rgb(216, 30, 6);
    }

    .xq {
      font-size: 4rem;
      font-weight: bold;
      display: flex;
      align-items: center;
      margin-bottom: 3rem;

      img {
        height: 3rem;
        margin-left: 5rem;
        padding-right: 2rem;
      }
    }

    ::v-deep .el-form-item__label {
      font-size: 2.5rem;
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
}
</style>