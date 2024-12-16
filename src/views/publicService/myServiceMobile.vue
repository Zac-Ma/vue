<template>
  <div class="home">
    <el-container>
      <el-header style="height: 15%;">
        <MyHeaderMobile></MyHeaderMobile>
        <MyNavigationBarMobile></MyNavigationBarMobile>
      </el-header>

      <el-main>
        <div class="f1">
          <div class="top">
            <img :src="'/api' + myCompanyInfo.enterpriseLogo" alt="">
            <div class="right">
              <div class="f11">
                <span class="name">{{ myCompanyInfo.companyName }}</span>
                <span class="time">成立日期:{{ myCompanyInfo.dateOfIncorporation }}</span>
              </div>
              <div class="f12"> <span class="item" v-for="(item, i) in label">{{ item }}</span></div>
              <div class="f13">
                <span>法定代表人:{{ myCompanyInfo.legalRepresentative }}</span>
                <span>注册资本: {{ myCompanyInfo.registeredCapital }} </span>
              </div>
              <div class="f14">地址:{{ myCompanyInfo.companyRegisteredAddress }}
              </div>
              <div class="f15">
                <span>电话:{{ myCompanyInfo.contactNumber }}</span>
                <span>邮箱:{{ myCompanyInfo.mailbox }}</span>
              </div>
            </div>
          </div>

          <div class="bottom">
            <div>
              <div>
                <span class="num">{{ myCompanyInfoCount.productNum }}</span>
                <span class="ge">个</span>
              </div>
              <div class="zi">数字产品</div>
            </div>
            <div>
              <div>
                <span class="num">{{ myCompanyInfoCount.solutionNum }}</span>
                <span class="ge">个</span>
              </div>
              <div class="zi">数字方案</div>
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

        <div class="f2" v-if="!isProjectNav" ref="nav1">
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

          <!-- <div @click="go(11, $event)">项目申报</div> -->
        </div>

        <div class="f2" v-else ref="nav2">
          <div class="active" @click="go(0, $event)">基本信息</div>
          <div @click="go(1, $event)">审批进度</div>
          <div @click="go(2, $event)">过程管理</div>
          <div @click="go(3, $event)">项目档案</div>
          <div @click="go(4, $event)">项目评估</div>
          <div @click="go(5, $event)">经营情况</div>
          <div @click="go(6, $event)">测评诊断</div>
          <div @click="go(7, $event)">资金兑付</div>
          <div @click="go(8, $event)">政策匹配</div>
          <div @click="go(9, $event)">合同发票</div>
          <div @click="changeNav(false)">返回上级</div>
        </div>

        <div v-if="active == 0 && !isProjectNav" class="f31">
          <myServiceInfoMobile></myServiceInfoMobile>
        </div>

        <div v-if="active == 1 && !isProjectNav" class="f31">
          <myProductInfoMobile></myProductInfoMobile>
        </div>
        <div v-if="active == 2 && !isProjectNav" class="f31">
          <mySolutionInfoMobile></mySolutionInfoMobile>
        </div>
        <div v-if="active == 3 && !isProjectNav" class="f31">
          <myProjectInfoMobile></myProjectInfoMobile>
        </div>
        <div v-if="active == 4 && !isProjectNav" class="f31">
          <myOperateInfoMobile></myOperateInfoMobile>
        </div>
        <div v-if="active == 5 && !isProjectNav" class="f31">
          <myPatentInfoMobile></myPatentInfoMobile>
        </div>
        <div v-if="active == 6 && !isProjectNav" class="f31">
          <myCopyrightInfoMobile></myCopyrightInfoMobile>
        </div>
        <div v-if="active == 7 && !isProjectNav" class="f31">
          <myQualificationInfoMobile></myQualificationInfoMobile>
        </div>
        <div v-if="active == 8 && !isProjectNav" class="f31">
          <myHonorInfoMobile></myHonorInfoMobile>
        </div>
        <div v-if="active == 9 && !isProjectNav" class="f31">
          <myVideoInfoMobile></myVideoInfoMobile>
        </div>
        <div v-if="active == 10 && !isProjectNav" class="f31">
          <myNeedInfo2Mobile></myNeedInfo2Mobile>
        </div>
        <div v-if="active == 11 && !isProjectNav" class="f31">
          <myProjectApplication @changeNav="changeNav"></myProjectApplication>
        </div>


        <div v-if="active == 0 && isProjectNav" class="f31">
          <myProjectApplicationDetail></myProjectApplicationDetail>
        </div>
        <div v-if="active == 1 && isProjectNav" class="f31">
          <myProjecApproval></myProjecApproval>
        </div>
        <div v-if="active == 2 && isProjectNav" class="f31">
          <myProjectProcess></myProjectProcess>
        </div>
        <div v-if="active == 3 && isProjectNav" class="f31">
          <myProjectArchives></myProjectArchives>
        </div>
        <div v-if="active == 4 && isProjectNav" class="f31">
          <myProjectEvaluate></myProjectEvaluate>
        </div>
        <div v-if="active == 5 && isProjectNav" class="f31">
          <myProjectOperation></myProjectOperation>
        </div>
        <div v-if="active == 6 && isProjectNav" class="f31">
          <myProjectQuestionnaire></myProjectQuestionnaire>
        </div>
        <div v-if="active == 7 && isProjectNav" class="f31">
          <myProjectFunds></myProjectFunds>
        </div>
        <div v-if="active == 8 && isProjectNav" class="f31">
          <myProjectPolicy></myProjectPolicy>
        </div>
        <div v-if="active == 9 && isProjectNav" class="f31">
          <myProjectContract></myProjectContract>
        </div>

      </el-main>

      <el-footer>

      </el-footer>
    </el-container>
  </div>
</template>

<script>
import { getInfo } from '@/api/login'
import Cookies from "js-cookie";
import MyHeaderMobile from '@/components/menhu/MyHeaderMobile.vue'
import MyNavigationBarMobile from '@/components/menhu/MyNavigationBarMobile.vue'
import { myCompanyInformation, myCompanyCount } from '@/api/menhu/myService'
import myServiceInfoMobile from '@/components/menhu/myServiceInfoMobile'
import myProductInfoMobile from '@/components/menhu/myProductInfoMobile'
import mySolutionInfoMobile from '@/components/menhu/mySolutionInfoMobile'
import myProjectInfoMobile from '@/components/menhu/myProjectInfoMobile'
import myOperateInfoMobile from '@/components/menhu/myOperateInfoMobile'
import myPatentInfoMobile from '@/components/menhu/myPatentInfoMobile'
import myCopyrightInfoMobile from '@/components/menhu/myCopyrightInfoMobile'
import myQualificationInfoMobile from '@/components/menhu/myQualificationInfoMobile'
import myHonorInfoMobile from '@/components/menhu/myHonorInfoMobile'
import myVideoInfoMobile from '@/components/menhu/myVideoInfoMobile'
import myNeedInfo2Mobile from '@/components/menhu/myNeedInfo2Mobile'

import myProjectApplication from '@/components/menhu/project/myProjectApplication'
import myProjectApplicationDetail from '@/components/menhu/project/myProjectApplicationDetail'
import myProjecApproval from '@/components/menhu/project/myProjecApproval'
import myProjectArchives from '@/components/menhu/project/myProjectArchives'
import myProjectContract from '@/components/menhu/project/myProjectContract'
import myProjectEvaluate from '@/components/menhu/project/myProjectEvaluate'
import myProjectFunds from '@/components/menhu/project/myProjectFunds'
import myProjectOperation from '@/components/menhu/project/myProjectOperation'
import myProjectPolicy from '@/components/menhu/project/myProjectPolicy'
import myProjectProcess from '@/components/menhu/project/myProjectProcess'
import myProjectQuestionnaire from '@/components/menhu/project/myProjectQuestionnaire'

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

      isProjectNav: false,
    }

  },
  //引入组件
  components: {
    MyHeaderMobile,
    MyNavigationBarMobile,
    myServiceInfoMobile,
    myProductInfoMobile,
    mySolutionInfoMobile,
    myProjectInfoMobile,
    myOperateInfoMobile,
    myPatentInfoMobile,
    myCopyrightInfoMobile,
    myQualificationInfoMobile,
    myHonorInfoMobile,
    myVideoInfoMobile,
    myNeedInfo2Mobile,
    myProjectApplication,
    myProjectApplicationDetail,
    myProjecApproval,
    myProjectArchives,
    myProjectContract,
    myProjectEvaluate,
    myProjectFunds,
    myProjectOperation,
    myProjectPolicy,
    myProjectProcess,
    myProjectQuestionnaire,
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

    //改变导航栏
    changeNav(bool) {
      if (bool == true) {
        this.isProjectNav = !this.isProjectNav

        this.$nextTick(() => {
          for (let i = 0; i < this.$refs.nav2.children.length; i++) {
            this.$refs.nav2.children[i].className = ''
          }
          this.$refs.nav2.children[0].className = 'active'
          this.active = 0
        })
      } else {
        this.isProjectNav = !this.isProjectNav

        this.$nextTick(() => {
          for (let i = 0; i < this.$refs.nav1.children.length; i++) {
            this.$refs.nav1.children[i].className = ''
          }
          this.$refs.nav1.children[11].className = 'active'

        })
        this.active = 11
      }

    }


  },
  mounted() {

    getInfo().then(res => {
      this.creditCode = res.user.creditCode
      let params = {
        creditCode: this.creditCode
      }
      return myCompanyInformation(params)

    }).then(res => {
      this.myCompanyInfo = res.rows[0]
      this.label = res.rows[0].label.split(',')
      let params = {
        creditCode: this.creditCode
      }
      return myCompanyCount(params)
    }).then(res => {
      this.myCompanyInfoCount = res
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
  margin: 1rem auto;
  padding: 0;
  width: 95%;


  .f1 {
    height: 70rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background-color: white;

    .top {
      height: 50rem;
      display: flex;
      justify-content: space-between;
      align-items: center;

      img {
        width: 25%;
        height: 35rem;
        border-radius: 50%;
        margin-left: 5rem;
      }

      .right {
        width: 70%;
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: space-evenly;

        .f11 {
          width: 100%;
          display: flex;
          justify-content: space-evenly;
          align-items: center;

          .name {
            font-size: 4.5rem;
            font-weight: bold;
          }

          .time {
            font-size: 2.5rem;
          }
        }

        .f12 {
          width: 100%;
          display: flex;
          justify-content: start;
          margin-left: 5rem;

          .item {
            font-size: 2.5rem;
            margin-right: 1rem;
            padding: 1rem 1rem;
            background-color: rgb(236, 245, 252);
            color: rgb(92, 170, 233);
          }
        }

        .f13 {
          width: 100%;
          display: flex;
          justify-content: start;
          margin-left: 5rem;
          font-size: 2.5rem;

          span {
            margin-right: 10rem;

          }
        }

        .f14 {
          width: 100%;
          display: flex;
          justify-content: start;
          margin-left: 5rem;
          font-size: 2.5rem;

          span {
            margin-right: 3.5rem;

          }
        }

        .f15 {
          width: 100%;
          display: flex;
          justify-content: start;
          margin-left: 5rem;
          font-size: 2.5rem;

          span {
            margin-right: 10rem;

          }
        }
      }
    }


    .bottom {
      width: 100%;
      height: 20rem;
      display: flex;
      justify-content: space-evenly;

      .num {
        color: rgb(217, 0, 27);
        font-size: 7rem;
        font-weight: bold;
        padding-left: 2rem;
        padding-right: 1rem;
      }

      .ge {
        font-size: 2.5rem;
      }

      .zi {
        color: rgb(2, 167, 240);
        font-size: 2.5rem;
        padding-top: 2rem;
        font-weight: bold;
      }
    }
  }

  .f2 {
    display: flex;
    justify-content: start;
    background-color: white;
    margin: 1rem 0;
    background-color: #F4F5F7;
    font-size: 4rem;
    flex-wrap: wrap;

    div {
      background-color: #fff;
      padding: 2rem 2rem;
      margin: 1rem 2rem;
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