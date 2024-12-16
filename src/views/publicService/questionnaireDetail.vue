<template>
  <div class="home">
    <el-container>
      <el-header style="height: 15%;">
        <MyHeader></MyHeader>
        <MyNavigationBar fa-msg="企业诊断"></MyNavigationBar>
      </el-header>

      <el-main>
        <div class="f1">
          <div class="f11">{{ questionnaireInfo.title }}({{
            selectDictLabel(dict.type.questionnaire_type, questionnaireInfo.type) }})</div>
          <div class="f12">
            <el-button type="primary" @click="saveTopic()" v-if="!$route.query.disabled">保存</el-button>
            <el-button type="primary" @click="submitTopic()" v-if="!$route.query.disabled">提交</el-button>
            <el-button type="primary" @click="$router.back(-1)">返回</el-button>
          </div>
        </div>
        <div class="f2">
          <div v-if="topicArr.length == 0" class="notopic">暂无题目</div>
          <div v-else class="topic">
            <div v-for="(item, i) in topicArr" :key="item.id">
              <div v-if="item.topicType == 1">
                <radio :topicContent="item.topicContent" :id="item.id" :orderId="item.orderId" :pageNum="pageNum"
                  :pageSize="pageSize" :submit="submit"></radio>
              </div>
              <div v-else-if="item.topicType == 2">
                <checkbox :topicContent="item.topicContent" :id="item.id" :orderId="item.orderId" :pageNum="pageNum"
                  :pageSize="pageSize" :submit="submit"></checkbox>
              </div>
              <div v-else-if="item.topicType == 3">
                <single :topicContent="item.topicContent" :id="item.id" :orderId="item.orderId" :pageNum="pageNum"
                  :pageSize="pageSize" :submit="submit"></single>
              </div>
              <div v-else-if="item.topicType == 4">
                <multiple :topicContent="item.topicContent" :id="item.id" :orderId="item.orderId" :pageNum="pageNum"
                  :pageSize="pageSize" :submit="submit"></multiple>
              </div>
              <div v-else-if="item.topicType == 5">
                <group :topicContent="item.topicContent" :topicType="topicType" :groupId="item.id" :orderId="item.orderId"
                  :pageNum="pageNum" :pageSize="pageSize" :submit="submit">
                </group>
              </div>
            </div>
          </div>
        </div>

        <!-- 分页器 -->
        <el-pagination style="margin: 10px 0" @size-change="handleSizeChange" @current-change="handleCurrentChange"
          :current-page="pageNum" :page-size="pageSize" background layout="->,total, prev, pager, next, jumper"
          :total="count">
        </el-pagination>
      </el-main>

      <el-footer style="height: 5%;">
        <MyFoots></MyFoots>
      </el-footer>
    </el-container>

  </div>
</template>

<script>
import { getInfo } from '@/api/login'
import { selectDictLabel } from '@/utils/ruoyi'
import MyHeader from '@/components/menhu/MyHeader.vue'
import MyNavigationBar from '@/components/menhu/MyNavigationBar.vue'
import MyFoots from '@/components/menhu/MyFoots.vue'
import { getQuestionnaire, listQuestionnaire_topic, listQuestionnaire1, listQuestionnaire2, saveAnswer, submitAnswer, calculateScore,listQuestionnaireUser } from '@/api/menhu/questionnaire'
import radio from '@/components/menhu/topic/radio'
import checkbox from '@/components/menhu/topic/checkbox'
import single from '@/components/menhu/topic/single'
import multiple from '@/components/menhu/topic/multiple'
import group from '@/components/menhu/topic/group'

export default {
  name: "Questionnaire_topic",
  components: {
    radio, checkbox, single, multiple, group, MyHeader,
    MyNavigationBar,
    MyFoots
  },
  dicts: ['questionnaire_type'],
  data() {
    return {
      questionnaireInfo: {},

      topicType: '1',
      id: 1,
      orderId: 1,
      topicArr: [],

      pageNum: 1,
      pageSize: 5,
      count: 0,
      userId: null,

      submit: false

    };
  },

  methods: {
    //提交
    submitTopic() {
      // this.submit = true
      getInfo().then(res => {
        this.userId = res.user.userId
        return submitAnswer({ questionnaireId: this.$route.query.id, createBy: this.userId, title: this.questionnaireInfo.title, state: 1 })
      }).then(res => {
        if (res.code == 200) {
          calculateScore({ questionnaireId: this.$route.query.id, createBy: this.userId })
          alert('提交成功!')
        }
      })
    },
    //保存
    saveTopic() {
      getInfo().then(res => {
        this.userId = res.user.userId
        return saveAnswer({ questionnaireId: this.$route.query.id, createBy: this.userId, title: this.questionnaireInfo.title, state: 0 })

      }).then(res => {
        if (res.code == 200) {
          calculateScore({ questionnaireId: this.$route.query.id, createBy: this.userId })
          alert('保存成功!')
        }
      })

    },

    //翻页
    handleSizeChange(val) {
      // console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      this.pageNum = val

      this.searchTopic1()
    },

    //查询题目列表
    searchTopic() {
      let params = {
        questionnaireId: this.$route.query.id,
        pageNum: this.pageNum,
        pageSize: this.pageSize
      }
      listQuestionnaire_topic(params).then(res => {
        this.count = res.total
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

    //查询题目列表(分页)非树形
    searchTopic1() {
      let params = {
        questionnaireId: this.$route.query.id,
        pageNum: this.pageNum,
        pageSize: this.pageSize
      }
      listQuestionnaire2(params).then(res => {
        this.count = res.total

        this.topicArr = res.rows

      })
    },

  },

  mounted() {
    let id = this.$route.query.id
    getQuestionnaire(id).then(res => {
      this.questionnaireInfo = res.data

    })

    // this.searchTopic()
    this.searchTopic1()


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
  padding: 0;

  .f1 {
    padding: 2rem;
    background-color: #fff;
    display: flex;
    // flex-direction: column;
    justify-content: space-between;
    width: 100%;

    .f11 {
      font-size: 2rem;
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

.el-footer {
  margin: 0;
  padding: 0;

  .foots {
    width: 100%;
    height: 10rem;
    background-color: rgb(169, 209, 248);
  }
}
</style>
