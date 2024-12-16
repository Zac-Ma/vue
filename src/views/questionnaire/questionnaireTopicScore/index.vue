<template>
  <div class="app-container">
    <div class="f1">
      <div class="f11">
        <div>问卷标题:{{ questionnaireInfo.title }}</div>
        <div>答题企业:{{ answerUserInfo.companyName }}</div>
        <div>用户得分:{{ scoreSum }}</div>
      </div>
      <div class="f12">
        <el-button type="primary" @click="totalScore()">评分</el-button>
        <el-button type="primary" @click="$router.back(-1)">返回</el-button>
      </div>
    </div>
    <div class="f2">
      <div v-if="topicArr.length == 0" class="notopic">暂无题目</div>
      <div v-else class="topic">
        <div v-for="(item, i) in topicArr" :key="item.id">
          <div v-if="item.topicType == 1">
            <radio :topicContent="item.topicContent" v-if="userAnswerArr.length > 0 && scoreArr.length > 0" :id="item.id"
              :orderId="item.orderId" :answerArr="answerArr" :userAnswerArr="userAnswerArr" :scoreArr="scoreArr"></radio>
          </div>
          <div v-else-if="item.topicType == 2">
            <checkbox :topicContent="item.topicContent" v-if="userAnswerArr.length > 0 && scoreArr.length > 0"
              :id="item.id" :orderId="item.orderId" :answerArr="answerArr" :userAnswerArr="userAnswerArr"
              :scoreArr="scoreArr">
            </checkbox>
          </div>
          <div v-else-if="item.topicType == 3">
            <single :topicContent="item.topicContent" v-if="userAnswerArr.length > 0 && scoreArr.length > 0" :id="item.id"
              :orderId="item.orderId" :answerArr="answerArr" :userAnswerArr="userAnswerArr" :scoreArr="scoreArr" @searchScoreArr="searchScoreArr"></single>
          </div>
          <div v-else-if="item.topicType == 4">
            <multiple :topicContent="item.topicContent" v-if="userAnswerArr.length > 0 && scoreArr.length > 0"
              :id="item.id" :orderId="item.orderId" :answerArr="answerArr" :userAnswerArr="userAnswerArr"
              :scoreArr="scoreArr" @searchScoreArr="searchScoreArr"> 
            </multiple>
          </div>
          <div v-else-if="item.topicType == 5">
            <group :topicContent="item.topicContent" v-if="userAnswerArr.length > 0 && scoreArr.length > 0"
              :topicType="topicType" :groupId="item.id" :orderId="item.orderId" :answerArr="answerArr"
              :userAnswerArr="userAnswerArr" :scoreArr="scoreArr" @searchScoreArr="searchScoreArr">
            </group>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getQuestionnaire, listQuestionnaire_topic, listQuestionnaireStandardAnswer, getQuestionnaireUser, listQuestionnaireTopicOptionAnswer, listQuestionnaire_topicScore, listQuestionnaireUser } from "@/api/questionnaire/questionnaireTopicScore";
import radio from '@/views/questionnaire/questionnaireTopicScore/topic/radio'
import checkbox from '@/views/questionnaire/questionnaireTopicScore/topic/checkbox'
import single from '@/views/questionnaire/questionnaireTopicScore/topic/single'
import multiple from '@/views/questionnaire/questionnaireTopicScore/topic/multiple'
import group from '@/views/questionnaire/questionnaireTopicScore/topic/group'

export default {
  name: "Questionnaire_topic",
  components: { radio, checkbox, single, multiple, group },
  data() {
    return {
      questionnaireInfo: {},
      answerUserInfo: {},
      topicType: '1',
      id: 1,
      orderId: 1,
      topicArr: [],
      answerArr: [],
      userAnswerArr: [],
      scoreArr: [],
      scoreSum: 0,
    };
  },

  methods: {
    totalScore() {
      listQuestionnaireUser({
        questionnaireId: this.$route.query.id,
        createBy: this.$route.query.uid
      }).then(res => {
        this.scoreSum = res.rows[0].scoreSum
      })
    },

    //查询题目列表
    searchTopic() {
      let params = {
        questionnaireId: this.$route.query.id,
        pageSize: 1000,
        createBy: this.$route.query.uid
      }
      listQuestionnaire_topic(params).then(res => {
        //找当前最大的id和orderId
        for (let i = 0; i < res.rows.length; i++) {
          if (res.rows[i].id > this.id) {
            this.id = res.rows[i].id
          }
          if (res.rows[i].orderId > this.orderId) {
            this.orderId = res.rows[i].orderId
          }
        }

        //加入sumTopicId为空的题目
        this.topicArr.splice(0)
        for (let i = 0; i < res.rows.length; i++) {
          if (res.rows[i].sumTopicId == null) {
            this.topicArr.push(res.rows[i])
          }
        }

        //排序
        this.topicArr.sort((a, b) => {
          return (a.orderId - b.orderId)
        })

      })
    },

    //查用户得分
    searchScoreArr() {
      listQuestionnaire_topicScore({
        questionnaireId: this.$route.query.id,
        pageSize: 1000,
        answerBy: this.answerUserInfo.createBy
      }).then(res => {
        this.scoreArr = res.rows
      })
      
    },

  },

  mounted() {
    let id = this.$route.query.id
    getQuestionnaire(id).then(res => {
      this.questionnaireInfo = res.data

    })

    this.searchTopic()

    let params = {
      pageNum: 1,
      pageSize: 1000,
      optionId: null,
      optionContent: null,
      score: null,
      questionnaireId: this.$route.query.id,
    }
    listQuestionnaireStandardAnswer(params).then(res => {
      this.answerArr = res.rows
    })

    getQuestionnaireUser(this.$route.query.aid).then(res => {
      this.answerUserInfo = res.data

      //查用户回答
      listQuestionnaireTopicOptionAnswer({
        pageSize: 1000,
        questionnaireId: this.$route.query.id,
        createBy: this.answerUserInfo.createBy
      }).then(res => {
        this.userAnswerArr = res.rows
      })

      //查用户得分
      listQuestionnaire_topicScore({
        questionnaireId: this.$route.query.id,
        pageSize: 1000,
        answerBy: this.answerUserInfo.createBy
      }).then(res => {
        this.scoreArr = res.rows
      })

    })

    //查总分
    this.totalScore()
  }
};
</script>

<style lang="scss" scoped>
.app-container {
  width: 100%;
  padding: 0;
  background-color: rgb(246, 246, 246);

  .f1 {
    padding: 2rem;
    background-color: #fff;
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;

    .f11 {
      font-size: 1.5rem;
      margin: 1rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .f12 {
      margin-right: 20%;
    }

  }

  .f2 {
    width: 100%;
    margin: 1rem auto;
    padding-top: 1px; //解决外边距合并
    background-color: #fff;

    .notopic {
      font-size: 1.5rem;
      padding: 1rem;
    }
  }
}
</style>
