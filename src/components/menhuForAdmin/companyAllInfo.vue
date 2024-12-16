<template>
  <div class="home">
    <el-container>
      <!-- <el-header style="height: 15%;">
        <MyHeader></MyHeader>
        <MyNavigationBar fa-msg=""></MyNavigationBar>
      </el-header> -->

      <el-main>
        <div class="f1">
          <img :src="'/api' + myCompanyInfo.enterpriseLogo" alt="">
          <div class="left">
            <div class="f11">
              <span class="name">{{ myCompanyInfo.companyName }}</span>
              <span class="time">成立日期:{{ myCompanyInfo.dateOfIncorporation }}</span>
            </div>
            <div class="f12"> <span class="item" v-for="(item, i) in label">{{ item }}</span></div>
            <div class="f13">
              <span>法定代表人:{{ myCompanyInfo.contacts }}</span>
              <span>注册资本: {{ myCompanyInfo.registeredCapital }} 万人民币</span>
            </div>
            <div class="f14">地址:{{ myCompanyInfo.companyRegisteredAddress }}
            </div>
            <div class="f15">
              <span>电话:{{ myCompanyInfo.contactNumber
              }}</span>
              <span>邮箱:{{ myCompanyInfo.mailbox
              }}</span>
            </div>
          </div>
          <div class="right">
            <div>
              <div>
                <span class="num">{{ myCompanyInfoCount.productNum }}</span>
                <span class="ge">个</span>
              </div>
              <div class="zi">数字化产品</div>
            </div>
            <div>
              <div>
                <span class="num">{{ myCompanyInfoCount.solutionNum }}</span>
                <span class="ge">个</span>
              </div>
              <div class="zi">数字化方案</div>
            </div>
            <div>
              <div>
                <span class="num">{{ myCompanyInfoCount.projectCasesNum }}</span>
                <span class="ge">个</span>
              </div>
              <div class="zi">项目案例</div>
            </div>
            <div>
              <div>
                <span class="num">{{ myCompanyInfoCount.videoNum }}</span>
                <span class="ge">个</span>
              </div>
              <div class="zi">企业视频</div>
            </div>
            <div>
              <div>
                <span class="num">{{ myCompanyInfoCount.newsNum }}</span>
                <span class="ge">个</span>
              </div>
              <div class="zi">企业新闻</div>
            </div>
          </div>
        </div>

        <div class="f2">
          <div class="active" @click="go(0, $event)">基本信息</div>
          <div @click="go(1, $event)">产品信息</div>
          <div @click="go(2, $event)">解决方案</div>
          <div @click="go(3, $event)">项目案例</div>
          <div @click="go(4, $event)">经营情况</div>
          <div @click="go(5, $event)">企业专利</div>
          <div @click="go(6, $event)">企业软著</div>
          <div @click="go(7, $event)">企业资质</div>
          <div @click="go(8, $event)">企业荣誉</div>
          <div @click="go(9, $event)">企业视频</div>
          <div @click="go(10, $event)">企业需求</div>
        </div>

        <div v-if="active == 0" class="f31">
          <myServiceInfo :creditCodeParam="creditCodeParam"></myServiceInfo>
        </div>

        <div v-if="active == 1" class="f31">
          <myProductInfo :creditCodeParam="creditCodeParam"></myProductInfo>
        </div>
        <div v-if="active == 2" class="f31">
          <mySolutionInfo :creditCodeParam="creditCodeParam"></mySolutionInfo>
        </div>
        <div v-if="active == 3" class="f31">
          <myProjectInfo :creditCodeParam="creditCodeParam"></myProjectInfo>
        </div>
        <div v-if="active == 4" class="f31">
          <myOperateInfo :creditCodeParam="creditCodeParam"></myOperateInfo>
        </div>
        <div v-if="active == 5" class="f31">
          <myPatentInfo :creditCodeParam="creditCodeParam"></myPatentInfo>
        </div>
        <div v-if="active == 6" class="f31">
          <myCopyrightInfo :creditCodeParam="creditCodeParam"></myCopyrightInfo>
        </div>
        <div v-if="active == 7" class="f31">
          <myQualificationInfo :creditCodeParam="creditCodeParam"></myQualificationInfo>
        </div>
        <div v-if="active == 8" class="f31">
          <myHonorInfo :creditCodeParam="creditCodeParam"></myHonorInfo>
        </div>
        <div v-if="active == 9" class="f31">
          <myVideoInfo :creditCodeParam="creditCodeParam"></myVideoInfo>
        </div>
        <div v-if="active == 10" class="f31">
          <myNeedInfo2 :creditCodeParam="creditCodeParam"></myNeedInfo2>
        </div>

      </el-main>

      <el-footer style="height: 0;">

      </el-footer>
    </el-container>
  </div>
</template>

<script>
import { getInfo } from '@/api/login'
import Cookies from "js-cookie";
import MyHeader from '@/components/menhu/MyHeader.vue'
import MyNavigationBar from '@/components/menhu/MyNavigationBar.vue'
import { myCompanyInformation, myCompanyCount } from '@/api/menhu/myService'
import myServiceInfo from '@/components/menhuForAdmin/myServiceInfo'
import myProductInfo from '@/components/menhuForAdmin/myProductInfo'
import mySolutionInfo from '@/components/menhuForAdmin/mySolutionInfo'
import myProjectInfo from '@/components/menhuForAdmin/myProjectInfo'
import myOperateInfo from '@/components/menhuForAdmin/myOperateInfo'
import myPatentInfo from '@/components/menhuForAdmin/myPatentInfo'
import myCopyrightInfo from '@/components/menhuForAdmin/myCopyrightInfo'
import myQualificationInfo from '@/components/menhuForAdmin/myQualificationInfo'
import myHonorInfo from '@/components/menhuForAdmin/myHonorInfo'
import myVideoInfo from '@/components/menhuForAdmin/myVideoInfo'
import myNeedInfo2 from '@/components/menhuForAdmin/myNeedInfo2'

export default {
  data() {
    return {
      active: 0,
      creditCode: '',
      myCompanyInfo: {},
      label: [],
      myCompanyInfoCount: {},
      serviceList: [],
      projectList: [],
      productList: [],
      schemeList: [],
    }

  },
  props: {
    creditCodeParam: {
      type: String,
      required: true,
    }
  },
  //引入组件
  components: {
    MyHeader,
    MyNavigationBar,
    myServiceInfo,
    myProductInfo,
    mySolutionInfo,
    myProjectInfo,
    myOperateInfo,
    myPatentInfo,
    myCopyrightInfo,
    myQualificationInfo,
    myHonorInfo,
    myVideoInfo,
    myNeedInfo2,
  },
  methods: {
    openUrl(url, e) {
      if (this.$route.path != url) {
        this.$router.push(url)
      }
    },
    go(i, e) {
      if (this.active != i) {
        e.target.className = 'active'
        this.active = i

        for (let j = 0; j < e.target.parentElement.children.length; j++) {
          if (e.target.parentElement.children[j] != e.target) {
            e.target.parentElement.children[j].className = ''
          }
        }
      }
    },



  },
  mounted() {
    let params = {
      creditCode: this.creditCodeParam
    }
    myCompanyInformation(params).then(res => {
      this.myCompanyInfo = res.rows[0]
      this.label = res.rows[0].label.split(',')
      let params = {
        creditCode: this.creditCode
      }
      return myCompanyCount(params)
    }).then(res => {
      this.myCompanyInfoCount = res
    })
  },
  // updated() {
  //   let params = {
  //     creditCode: this.creditCodeParam
  //   }
  //   myCompanyInformation(params).then(res => {
  //     this.myCompanyInfo = res.rows[0]
  //     this.label = res.rows[0].label.split(',')
  //     let params = {
  //       creditCode: this.creditCode
  //     }
  //     return myCompanyCount(params)
  //   }).then(res => {
  //     this.myCompanyInfoCount = res
  //   })
  // }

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
  margin: 1rem auto;
  padding: 0;
  width: 100%;


  .f1 {
    height: 20rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: white;

    img {
      width: 12%;
      height: 15rem;
      border-radius: 50%;
      margin-left: 5rem;
    }

    .left {
      width: 40%;
      height: 100%;
      display: flex;
      align-items: center;
      flex-direction: column;
      justify-content: space-evenly;

      .f11 {
        width: 100%;
        display: flex;
        justify-content: space-evenly;
        align-items: end;

        .name {
          font-size: 2rem;
          font-weight: bold;
        }
      }

      .f12 {
        width: 100%;
        display: flex;
        justify-content: start;
        margin-left: 5rem;

        .item {
          margin-right: 1rem;
          padding: 0.5rem 1rem;
          background-color: rgb(236, 245, 252);
          color: rgb(92, 170, 233);
        }
      }

      .f13 {
        width: 100%;
        display: flex;
        justify-content: start;
        margin-left: 5rem;

        span {
          margin-right: 10rem;

        }
      }

      .f14 {
        width: 100%;
        display: flex;
        justify-content: start;
        margin-left: 5rem;

        span {
          margin-right: 3rem;

        }
      }

      .f15 {
        width: 100%;
        display: flex;
        justify-content: start;
        margin-left: 5rem;

        span {
          margin-right: 10rem;

        }
      }
    }

    .right {
      width: 45%;
      display: flex;
      justify-content: space-evenly;

      .num {
        color: rgb(217, 0, 27);
        font-size: 3rem;
        font-weight: bold;
        padding-left: 2rem;
        padding-right: 1rem;
      }

      .zi {
        color: rgb(2, 167, 240);
        font-size: 1.5rem;
        padding-top: 2rem;
        font-weight: bold;
      }
    }
  }

  .f2 {
    display: flex;
    justify-content: space-between;
    background-color: white;
    margin: 1rem 0;
    background-color: #F4F5F7;

    div {
      background-color: #fff;
      padding: 1rem 3rem;
      cursor: pointer;
    }

    .active {
      background-color: #1492FF;
      color: white;
      cursor: pointer;
    }
  }

  .f31 {
    background-color: #fff;
  }
}


.el-footer {
  margin: 0;
  padding: 0;


}
</style>