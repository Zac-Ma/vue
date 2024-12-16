<template>
  <div class="home">
    <el-container>
      <el-header style="height: 15%;">
        <MyHeaderMobile></MyHeaderMobile>

        <MyNavigationBarMobile></MyNavigationBarMobile>

      </el-header>

      <el-main>
        <div class="f1">
          <img :src="'/api' + myCompanyInfo.enterpriseLogo" alt="">
          <div class="left">
            <div class="f11">
              <span class="name">{{ myCompanyInfo.companyName }}</span>
              <!-- <span class="time">成立日期:{{ myCompanyInfo.dateOfIncorporation }}</span> -->
            </div>
            <div class="f12"> <span class="item" v-for="(item, i) in label">{{ item }}</span></div>
            <div class="f13">
              <span>法定代表人:{{ myCompanyInfo.legalRepresentative }}</span>
              <span>注册资本: {{ myCompanyInfo.registeredCapital }} </span>
            </div>
            <div class="f14">地址:{{ myCompanyInfo.companyRegisteredAddress }}
            </div>
            <div class="f15">
              <span>电话:{{ myCompanyInfo.contactNumber}}</span>
              <span>邮箱:{{ myCompanyInfo.mailbox }}</span>
            </div>
          </div>
          <div class="right">
            <img :src="'/api' + myCompanyInfo.enterpriseImage" alt="" />
            <!-- <img :src="imgArr[index]" alt="" />
            <div>
              <div v-for="(item,i) in imgArr.length" ref="dian"></div>
            </div> -->
          </div>
        </div>

        <div class="f2" v-if="!isProjectNav" ref="nav1">
          <div class="active" @click="go(0, $event)">基本信息</div>
          <div @click="go(1, $event)">数字化需求管理</div>

          <!-- <div @click="go(2, $event)">项目申报</div> -->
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
          <myNeedInfoMobile></myNeedInfoMobile>
        </div>

        <div v-if="active == 2 && !isProjectNav" class=" f31">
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
import myNeedInfoMobile from '@/components/menhu/myNeedInfoMobile'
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

      imgArr: [
        require('../../assets/img/logo.png'),
        require('../../assets/img/login.png'),
        require('../../assets/img/logo.png'),
        require('../../assets/img/login.png'),
      ],
      index: 0,
      isProjectNav: false,
    }

  },
  //引入组件
  components: {
    MyHeaderMobile,
    MyNavigationBarMobile,
    myServiceInfoMobile,
    myNeedInfoMobile,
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


    fun() {
      setInterval(this.next, 2000)
    },

    next() {
      this.index++;
      if (this.index == this.imgArr.length) {
        this.index = 0;
      }

      for (let i = 0; i < this.imgArr.length; i++) {
        if (i == this.index) {
          this.$refs.dian[i].className = 'active'
        } else {
          this.$refs.dian[i].className = ''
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
          this.$refs.nav1.children[2].className = 'active'

        })
        this.active = 2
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
    height: 50rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: white;

    >img {
      width: 20%;
      height: 30rem;
      border-radius: 50%;
      margin-left: 5rem;
    }

    .left {
      width: 55%;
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
          font-size: 4.5rem;
          font-weight: bold;
        }

        .time{
          font-size: 3rem;
        }
      }

      .f12 {
        width: 100%;
        display: flex;
        justify-content: start;
        margin-left: 5rem;

        .item {
          font-size: 3rem;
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
        font-size: 3rem;

        span {
          margin-right: 10rem;

        }
      }

      .f14 {
        width: 100%;
        display: flex;
        justify-content: start;
        margin-left: 5rem;
        font-size: 3rem;

        span {
          margin-right: 3rem;

        }
      }

      .f15 {
        width: 100%;
        display: flex;
        justify-content: start;
        margin-left: 5rem;
        font-size: 3rem;

        span {
          margin-right: 10rem;

        }
      }
    }

    .right {
      width: 25%;
      display: flex;
      flex-direction: column;
      align-items: center;

      img {
        width: 80%;
        height: 20rem;
      }

      >div {
        width: 20%;
        display: flex;
        justify-content: space-evenly;

        >div {
          width: 2rem;
          height: 2rem;
          border: 1px solid black;
          border-radius: 50%;
          margin-top: 1rem;

          &.active {
            background-color: #1492FF;
          }
        }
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

    div {
      background-color: #fff;
      padding: 2rem 2rem;
      margin: 0 1rem;
    }

    .active {
      background-color: #1492FF;
      color: white;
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