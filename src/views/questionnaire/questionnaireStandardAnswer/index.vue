<template>
  <div class="app-container">
    <div class="f1">
      <div class="f11">问卷标题:{{ questionnaireInfo.title }}</div>
      <div class="f12">
        <!-- <el-button type="primary" @click="updateTopic()">保存</el-button> -->
        <el-button type="primary" @click="$router.back(-1)">返回</el-button>
      </div>
    </div>
    <div class="f2">
      <div v-if="topicArr.length == 0" class="notopic">暂无题目</div>
      <div v-else class="topic">
        <div v-for="(item, i) in topicArr" :key="item.id">
          <div v-if="item.topicType == 1">
            <radio :topicContent="item.topicContent" v-if="answerArr.length>0" :id="item.id" :orderId="item.orderId" :answerArr="answerArr"></radio>
          </div>
          <div v-else-if="item.topicType == 2">
            <checkbox :topicContent="item.topicContent" v-if="answerArr.length>0" :id="item.id" :orderId="item.orderId" :answerArr="answerArr"></checkbox>
          </div>
          <div v-else-if="item.topicType == 3">
            <single :topicContent="item.topicContent" v-if="answerArr.length>0" :id="item.id" :orderId="item.orderId" :answerArr="answerArr"></single>
          </div>
          <div v-else-if="item.topicType == 4">
            <multiple :topicContent="item.topicContent" v-if="answerArr.length>0" :id="item.id" :orderId="item.orderId" :answerArr="answerArr"></multiple>
          </div>
          <div v-else-if="item.topicType == 5">
            <group :topicContent="item.topicContent" v-if="answerArr.length>0" :topicType="topicType" :groupId="item.id" :orderId="item.orderId" :answerArr="answerArr">
            </group>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getQuestionnaire, listQuestionnaire_topic, listQuestionnaireStandardAnswer } from "@/api/questionnaire/questionnaireStandardAnswer";
import radio from '@/views/questionnaire/questionnaireStandardAnswer/topic/radio'
import checkbox from '@/views/questionnaire/questionnaireStandardAnswer/topic/checkbox'
import single from '@/views/questionnaire/questionnaireStandardAnswer/topic/single'
import multiple from '@/views/questionnaire/questionnaireStandardAnswer/topic/multiple'
import group from '@/views/questionnaire/questionnaireStandardAnswer/topic/group'

export default {
  name: "Questionnaire_topic",
  components: { radio, checkbox, single, multiple, group },
  data() {
    return {
      questionnaireInfo: {},

      topicType: '1',
      id: 1,
      orderId: 1,
      topicArr: [],
      answerArr:[]

    };
  },

  methods: {
    updateTopic() {
    },

    //查询题目列表
    searchTopic() {
      let params = {
        questionnaireId: this.$route.query.id,
        pageSize: 1000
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
    }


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
      this.answerArr=res.rows
    })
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
    // flex-direction: column;
    justify-content: space-between;
    width: 100%;

    .f11 {
      font-size: 1.5rem;
      font-weight: bold;
      margin: 1rem;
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
