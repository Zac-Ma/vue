<template>
  <div class="home">
    <el-container>
      <el-header>
        <div class="head">中小企业数字化测评</div>
      </el-header>

      <el-main>
        <div class="f1" v-if="answerUserInfo">
          <div class="title">{{ answerUserInfo.companyName }}-测评结果</div>
        </div>
        <div class="f2" v-if="answerUserInfo">
          <div class="left">您的测评等级:<span>{{ grade }}</span></div>
          <div class="right">您的测评分数:<span>{{ answerUserInfo.scoreSum }}</span></div>
        </div>
        <div class="none" v-else>
          <div>您暂未完成测评</div>
        </div>

        <div class="f3">
          <div class="f31">测评依据：</div>
          <div class="f32">工业和信息化部近日发布《中小企业数字化水平评测指标
            （2022年版）》。《评测指标》根据行业特点，分为制造业数字化水平评测表、生产性服务业数字化水平评测表和其他行业数字化水平评测表三个类别，从数字化基础、经营、管理、成效四个维度综合评估中小企业数字化发展水平，依据企业评测得分，将数字化水平划分为四个等级。企业根据自身实际情况自愿自主填报，评测结果将作为《优质中小企业梯度培育管理暂行办法》“专精特新中小企业认定标准”第5个评价指标“数字化水平”的评价依据。
          </div>
          <div class="f33">一级（20-40分）：开展了基础业务流程梳理和数据规范化管理，并进行了信息技术简单应用。</div>
          <div class="f34">二级（40-60分）：利用信息技术手段或管理工具实现了单一业务数字化管理。</div>
          <div class="f35">三级（60-80分）：应用信息系统及数字化技术进行数据分析，实现全部主营业务数字化管控。</div>
          <div class="f36">四级（80分以上）：利用全业务链数据集成分析，实现数据驱动的业务协同与智能决策。</div>
        </div>

        <div class="f4">
          <el-button size="mini" type="primary" @click="resetQuestionnaire()" v-if="answerUserInfo">重做</el-button>
          <el-button size="mini" @click="lookQuestionnaire()" v-if="answerUserInfo">查看</el-button>
          <el-button size="mini" type="primary" @click="$router.back(-1)">返回</el-button>
        </div>


      </el-main>

    </el-container>
  </div>
</template>

<script>
import { getInfo } from '@/api/login'
import { listQuestionnaireUser } from "@/api/questionnaire/questionnaireTopicScore";

export default {
  data() {
    return {
      answerUserInfo: {},
      grade: null,
    }

  },
  //引入组件
  components: {
  },
  methods: {
    totalScore() {
      listQuestionnaireUser({
        questionnaireId: this.$route.query.id,
        createBy: this.$route.query.uid
      }).then(res => {
        this.answerUserInfo = res.rows[0]

        //测评等级
        if (this.answerUserInfo) {
          if (this.answerUserInfo.scoreSum < 20) {
            this.grade = '一级以下'
          } else if (this.answerUserInfo.scoreSum >= 20 && this.answerUserInfo.scoreSum < 40) {
            this.grade = '一级'
          } else if (this.answerUserInfo.scoreSum >= 40 && this.answerUserInfo.scoreSum < 60) {
            this.grade = '二级'
          } else if (this.answerUserInfo.scoreSum >= 60 && this.answerUserInfo.scoreSum < 80) {
            this.grade = '三级'
          } else if (this.answerUserInfo.scoreSum >= 80) {
            this.grade = '四级'
          } else {
            this.grade = null
          }
        }
      })
    },

    //重做按钮
    resetQuestionnaire() {
      this.$router.push(`/publicService/questionnaireDetailMobile?id=${this.$route.query.id}`)
    },

    //查看按钮
    lookQuestionnaire() {
      this.$router.push(`/publicService/questionnaireDetailMobile?id=${this.$route.query.id}&disabled=${true}`)
    }

  },


  mounted() {
    //拿uid
    getInfo().then(res => {
      this.$router.replace({ query: { ...this.$route.query, uid: res.user.userId } })
      //查总分
      this.totalScore()
    })
  }
}



</script>
<style lang="scss" scoped>
.home {
  background-color: #fff;
}

.el-header {
  width: 100%;
  margin: 0;
  padding: 0;
  display: flex;
  align-items: center;
  background-color: #fff;

  .head {
    width: 100%;
    text-align: center;
    font-size: 6rem;
  }
}

.el-main {
  width: 100%;
  margin: 1rem auto;
  padding: 0;

  .f1 {
    margin: 3rem 0;
    width: 100%;

    .title {
      text-align: center;
      font-size: 5rem;
      font-weight: bold;
    }
  }

  .f2 {
    margin: 3rem 0;
    width: 100%;
    display: flex;
    justify-content: space-evenly;
    align-items: center;

    .left {
      font-size: 5rem;
      font-weight: bold;

      >span {
        color: red;
        font-size: 6rem;
        margin-left: 1rem;
      }
    }

    .right {
      font-size: 5rem;
      font-weight: bold;

      >span {
        color: red;
        font-size: 6rem;
        margin-left: 1rem;
      }
    }
  }

  .none{
    font-size: 6rem;
    text-align: center;
    color: red;
  }

  .f3 {
    margin: 1rem auto;
    width: 80%;
    display: flex;
    flex-direction: column;
    font-size: 5rem;

    .f31 {
      margin: 3rem 0;
    }

    .f32 {
      margin: 3rem 0;
    }

    .f33 {
      margin: 1rem 0;
    }

    .f34 {
      margin: 1rem 0;
    }

    .f35 {
      margin: 1rem 0;
    }

    .f36 {
      margin: 1rem 0;
    }
  }

  .f4 {
    margin: 3rem auto;
    width: 100%;
    display: flex;
    justify-content: center;
  }

}
</style>