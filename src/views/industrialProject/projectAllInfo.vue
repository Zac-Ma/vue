<template>
  <div class="home">
    <el-container>
      <el-header style="height: 15%;">
        <MyHeader></MyHeader>
        <MyNavigationBar fa-msg="项目管理"></MyNavigationBar>


      </el-header>

      <el-main>
        <div class="f0">
          <img :src="'/api' + projectBaseInfo.enterpriseLogo" alt="">
          <div class="left">
            <div class="f11">
              <span class="name">{{ projectBaseInfo.projectName }}</span>
              <span class="time">开始日期:{{ projectBaseInfo.beginTime }}</span>
            </div>
            <div class="f12"> {{ label }}</div>
            <div class="f13">
              <span>联系人:{{ projectBaseInfo.contacts }}</span>
              <span>预计投资: {{ projectBaseInfo.expectedInvestment }} 万人民币</span>
            </div>
            <div class="f14">项目地址:{{ projectBaseInfo.constructionAddress }}
            </div>
            <div class="f15">
              <span>联系电话:{{ projectBaseInfo.contactNumber }}</span>
              <!-- <span>邮箱:{{ projectBaseInfo.mailbox}}</span> -->
            </div>
          </div>
          <div class="right">
            <img :src="'/api' + projectBaseInfo.enterpriseImage" alt="" />

          </div>
        </div>

        <div class="f1">
          <div class="active" @click="go(0, $event)">基本信息</div>
          <div @click="go(1, $event)">审批进度</div>
          <div @click="go(2, $event)">资金管理</div>
          <div @click="go(10, $event)">进度管理</div>
          <div @click="go(3, $event)">项目档案</div>
          <div @click="go(4, $event)">项目评估</div>
          <div @click="go(5, $event)">经营情况</div>
          <div @click="go(6, $event)">测评诊断</div>
          <div @click="go(7, $event)">资金兑付</div>
          <div @click="go(8, $event)">政策匹配</div>
          <div @click="go(9, $event)">合同发票</div>
          <!-- <div @click="$router.back(-1)">返回</div> -->
        </div>

        <div v-if="active == 0" class="f31">
          <myProjectApplicationDetail></myProjectApplicationDetail>
        </div>
        <div v-if="active == 1" class="f31">
          <myProjecApproval></myProjecApproval>
        </div>

    ,
    <div v-if="active == 10" class="f31">
          <myProjectProcess></myProjectProcess>
        </div>
        <div v-if="active == 2" class="f31">
          <myProjectMoney></myProjectMoney>
        </div>
        <div v-if="active == 3" class="f31">
          <myProjectArchives></myProjectArchives>
        </div>
        <div v-if="active == 4" class="f31">
          <myProjectEvaluate></myProjectEvaluate>
        </div>
        <div v-if="active == 5" class="f31">
          <myProjectOperation></myProjectOperation>
        </div>
        <div v-if="active == 6" class="f31">
          <myProjectQuestionnaire></myProjectQuestionnaire>
        </div>
        <div v-if="active == 7" class="f31">
          <myProjectFunds></myProjectFunds>
        </div>
        <div v-if="active == 8" class="f31">
          <myProjectPolicy></myProjectPolicy>
        </div>
        <div v-if="active == 9" class="f31">
          <myProjectContract></myProjectContract>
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
import { selectDictLabel, selectDictLabels } from '@/utils/ruoyi'
import { getInfo } from '@/api/login'
import { myCompanyInformation, myCompanyCount } from '@/api/menhu/myService'
import { listProjectBaseInfo, listProjectCompanyLabel, listProjectAttachFile } from '@/api/menhu/industrialProject.js'
import { getProjectBaseInfo } from "@/api/project/projectBaseInfo";
import MyHeader from '@/components/menhu/MyHeader.vue'
import MyNavigationBar from '@/components/menhu/MyNavigationBar.vue'
import MyFoots from '@/components/menhu/MyFootsSon.vue'

import myProjectApplicationDetail from '@/components/menhu/project/myProjectApplicationDetail'
import myProjecApproval from '@/components/menhu/project/myProjecApproval'
import myProjectArchives from '@/components/menhu/project/myProjectArchives'
import myProjectContract from '@/components/menhu/project/myProjectContract'
import myProjectEvaluate from '@/components/menhu/project/myProjectEvaluate'
import myProjectFunds from '@/components/menhu/project/myProjectFunds'
import myProjectOperation from '@/components/menhu/project/myProjectOperation'
import myProjectPolicy from '@/components/menhu/project/myProjectPolicy'
import myProjectProcess from '@/components/menhu/project/myProjectProcess'
import myProjectMoney from '@/components/menhu/project/myProjectMoney'
import myProjectQuestionnaire from '@/components/menhu/project/myProjectQuestionnaire'

export default {
  dicts: ['app_project_type', 'app_province', 'app_company_type', 'app_company_level', 'app_county', 'app_project_nature', 'app_unit_type', 'app_city', 'app_relevant_department', 'app_particular_year', 'app_company_label'],
  data() {
    return {
      active: 0,
      creditCode: null,
      projectBaseInfo: {},
      projectLabelInfo: {},
      label: '',
    };
  },
  components: {
    MyHeader,
    MyNavigationBar,
    MyFoots,
    myProjectMoney,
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

  mounted() {
    getInfo().then(res => {
      this.creditCode = res.user.creditCode


      return getProjectBaseInfo(this.$route.query.id)

    }).then(res => {
      this.projectBaseInfo = res.data

      return myCompanyInformation({ creditCode: this.creditCode })

    }).then(res => {
      this.projectBaseInfo.enterpriseLogo = res.rows[0].enterpriseLogo
      this.projectBaseInfo.enterpriseImage = res.rows[0].enterpriseImage

      return listProjectCompanyLabel({ creditCode: this.creditCode, projectId: this.$route.query.id })
    }).then(res => {
      this.projectLabelInfo = res.rows[0]
      if (this.projectLabelInfo) {
        this.label = this.projectLabelInfo.labelId.split(',')

        for (let i = 0; i < this.label.length; i++) {
          this.label[i] = selectDictLabel(this.dict.type.app_company_label, this.label[i])
        }
        this.label = this.label.join(',')

      }

    })

  },

  methods: {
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
  }
};
</script>
<style lang="scss" scoped>
.home {
  background-color: #fff;
}

.el-header {
  width: 100%;

  margin: 0;
  padding: 0;
}

.el-main {
  width: 80%;
  margin: 0 auto;

  .f0 {
    height: 20rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: white;

    >img {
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
      flex-direction: column;
      align-items: center;

      img {
        width: 50%;
        height: 12rem;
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

  .f1 {
    display: flex;
    justify-content: start;
    background-color: white;
    margin: 1rem 0;
    background-color: #F4F5F7;

    div {
      background-color: #fff;
      padding: 1rem 1rem;
      margin: 1rem 1rem;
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

  .foots {
    width: 100%;
    height: 10rem;
    background-color: rgb(169, 209, 248);
  }
}

.active {
  background-color: #1492FF;
  color: white;
}

.title-css {
  cursor: pointer;
}
</style>