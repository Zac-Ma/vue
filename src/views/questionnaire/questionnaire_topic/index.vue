<template>
  <div class="app-container">
    <div class="f1">
      <div class="f11">问卷标题:{{ questionnaireInfo.title }}</div>
      <div class="f12">
        <el-radio v-model="topicType" label="1">单选题</el-radio> 
        <el-radio v-model="topicType" label="2">多选题</el-radio>
         <el-radio v-model="topicType"  label="3">单行文本</el-radio>
        <el-radio v-model="topicType"  label="4">多行文本</el-radio>
        <el-radio v-model="topicType" label="5">分组</el-radio>
        <el-button type="primary" @click="addTopic()">添加题目</el-button>
        <!-- <el-button type="primary" @click="updateTopic()">保存问卷</el-button>
        <el-button type="primary" @click="$router.back(-1)">返回</el-button> -->
      </div>
    </div>
    <div class="f2">
      <div v-if="topicArr.length == 0" class="notopic">暂无题目</div>
      <div v-else class="topic">
        <div v-for="(item, i) in topicArr" :key="item.id">
          <div v-if="item.topicType == 1">
            <radio :topicContent="item.topicContent" :id="item.id" :orderId="item.orderId" @delTopic="delTopic"
              @topTopic="topTopic" @bottomTopic="bottomTopic"></radio>
          </div>
          <div v-else-if="item.topicType == 2">
            <checkbox :topicContent="item.topicContent"copycContent="item.topicContent" :id="item.id" :orderId="item.orderId"
              @delTopic="delTopic" @topTopic="topTopic" @bottomTopic="bottomTopic"></checkbox>
          </div>
          <div v-else-if="item.topicType == 3">
            <single :topicContent="item.topicContent" :id="item.id" :orderId="item.orderId" @delTopic="delTopic"
              @topTopic="topTopic" @bottomTopic="bottomTopic"></single>
          </div>
          <div v-else-if="item.topicType == 4">
            <multiple :topicContent="item.topicContent" :id="item.id" :orderId="item.orderId" @delTopic="delTopic"
              @topTopic="topTopic" @bottomTopic="bottomTopic"></multiple>
          </div>
          <div v-else-if="item.topicType == 5">
            <group :topicContent="item.topicContent" :topicType="topicType" :groupId="item.id" :orderId="item.orderId"
              @delTopic="delTopic" @topTopic="topTopic" @bottomTopic="bottomTopic"></group>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getQuestionnaire, listQuestionnaire_topic, addQuestionnaire_topic, delQuestionnaire_topic, updateQuestionnaire_topic, addQuestionnaireStandardAnswer, delTopicAnswer } from "@/api/questionnaire/questionnaire_topic";
import radio from '@/views/questionnaire/questionnaire_topic/topic/radio'
import checkbox from '@/views/questionnaire/questionnaire_topic/topic/checkbox'
import single from '@/views/questionnaire/questionnaire_topic/topic/single'
import multiple from '@/views/questionnaire/questionnaire_topic/topic/multiple'
import group from '@/views/questionnaire/questionnaire_topic/topic/group'

export default {
  name: "Questionnaire_topic2",
  dicts: ['questionnaire_option_type'],
  components: { radio, checkbox, single, multiple, group },
  data() {
    return {
      questionnaireInfo: {},

      topicType: 1,
      id: 1,
      orderId: 1,
      topicArr: []

    };
  },

  // props: ['topicType'],
  created() { console.log(this.topicType, '88888') },
  methods: {
    addTopic() {
      // this.topicArr.push({ id: this.id, topicType: this.topicType, orderId: this.orderId })

      let params = {
        questionnaireId: this.$route.query.id,
        topicContent: null,
        topicType: this.topicType,
        sumTopicId: null,
        orderId: this.orderId,
      }
      addQuestionnaire_topic(params).then(res => {

        if (res.code == 200) {
          this.searchTopic()
          this.id++
          this.orderId++

          //新增一个空答案,为了标准答案页的修改
          let params = {
            questionnaireId: this.$route.query.id,
            topicId: res.data.id,//问卷题目编码
          }
          addQuestionnaireStandardAnswer(params)
        }
      })

    },
    // updateTopic() {

    // },

    //子组件删除
    delTopic(i) {
      // this.topicArr.splice(this.topicArr.findIndex(item => item.id === i), 1)
      delQuestionnaire_topic(i).then(res => {
        if (res.code == 200) {
          this.searchTopic()

          //删除对应题目的答案(后端已处理 删除题目时自动删除对应题目的答案)
          // delTopicAnswer(res.data.id[0])

        }
      })
    },
    //子组件上升
    topTopic(i, id) {
      // let index = this.topicArr.findIndex(item => item.orderId === i)
      // if (index != 0) {
      //   this.topicArr[index] = this.topicArr.splice(index - 1, 1, this.topicArr[index])[0]
      // }
      //判断是否在最上方
      let isTop = true
      for (let x = 0; x < this.topicArr.length; x++) {
        if (this.topicArr[x].orderId < i) isTop = false
      }
      //不在最上方就上升
      if (isTop == false) {
        //先找所有在它上面的
        let topArr = []
        for (let x = 0; x < this.topicArr.length; x++) {
          if (this.topicArr[x].orderId < i) {
            topArr.push(this.topicArr[x])
          }
        }
        //再找所有在它上面的里最近的
        let nearTopic = topArr[0]
        for (let x = 0; x < topArr.length; x++) {
          if (topArr[x].orderId > nearTopic.orderId) {
            nearTopic = topArr[x]
          }
        }
        //再交换两人的orderId
        let temp = i
        let params = {
          questionnaireId: this.$route.query.id,
          id: id,
          orderId: nearTopic.orderId,
        }
        updateQuestionnaire_topic(params).then(res => {
          if (res.code == 200) {
            params = {
              questionnaireId: this.$route.query.id,
              id: nearTopic.id,
              orderId: temp
            }
            updateQuestionnaire_topic(params).then(res => {
              if (res.code == 200) {
                this.searchTopic()
              }

            })
          }
        })

      }


    },
    //子组件下降
    bottomTopic(i, id) {
      // let index = this.topicArr.findIndex(item => item.orderId === i)
      // if (index != this.topicArr.length - 1) {
      //   this.topicArr[index] = this.topicArr.splice(index + 1, 1, this.topicArr[index])[0];
      // }
      //判断是否在最下方
      let isBottom = true
      for (let x = 0; x < this.topicArr.length; x++) {
        if (this.topicArr[x].orderId > i) isBottom = false
      }
      //不在最下方就下降
      if (isBottom == false) {
        //先找所有在它下面的
        let bottomArr = []
        for (let x = 0; x < this.topicArr.length; x++) {
          if (this.topicArr[x].orderId > i) {
            bottomArr.push(this.topicArr[x])
          }
        }
        //再找所有在它下面的里最近的
        let nearTopic = bottomArr[0]
        for (let x = 0; x < bottomArr.length; x++) {
          if (bottomArr[x].orderId < nearTopic.orderId) {
            nearTopic = bottomArr[x]
          }
        }
        //再交换两人的orderId
        let temp = i
        let params = {
          questionnaireId: this.$route.query.id,
          id: id,
          orderId: nearTopic.orderId,
        }
        updateQuestionnaire_topic(params).then(res => {
          if (res.code == 200) {
            params = {
              questionnaireId: this.$route.query.id,
              id: nearTopic.id,
              orderId: temp
            }
            updateQuestionnaire_topic(params).then(res => {
              if (res.code == 200) {
                this.searchTopic()
              }

            })
          }
        })

      }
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
    flex-direction: column;
    width: 100%;

    .f11 {
      font-size: 1.5rem;
      font-weight: bold;
      margin: 1rem;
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
