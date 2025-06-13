<template>
  <div class="questionnaire-bg">
    <div class="nav-card">
      <div class="nav-header">
        <div class="nav-title">企业数字化诊断</div>
        <div class="nav-actions">
          <el-button @click="$router.back(-1)" size="small">返回</el-button>
          <el-button type="primary" @click="submitTopic()" size="small" v-if="!$route.query.disabled">立刻提交</el-button>
          <el-button type="primary" @click="saveTopic()" size="small" v-if="!$route.query.disabled">保存</el-button>
        </div>
      </div>
      <div class="nav-underline"></div>
    </div>

    <div class="content-card">
      <div class="f1">
        <div class="f11">{{ questionnaireInfo.title }}({{
          selectDictLabel(dict.type.questionnaire_type, questionnaireInfo.type) }})</div>
      </div>
      <div class="f2">
        <div v-if="topicArr.length == 0" class="notopic">
          <el-empty description="加载中..." />
        </div>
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
      <div class="pagination">
        <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page="pageNum"
          :page-size="pageSize"
          background
          layout="total, prev, pager, next"
          :total="count">
        </el-pagination>
      </div>
    </div>
    <MyFoots/>
  </div>
</template>

<script>
import Cookies from 'js-cookie'
// import { getInfo } from '@/api/login'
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
    getQuestionnaireId() {
      return this.$route.params.id || this.$route.query.id;
    },
    submitTopic() {
      const id = this.getQuestionnaireId();
      return submitAnswer({ questionnaireId: id, createBy: Cookies.get("userId"), title: this.questionnaireInfo.title, state: 1 })
        .then(res => {
          if (res.code == 200) {
            calculateScore({ questionnaireId: id, createBy: Cookies.get("userId") });
            this.$message.success('提交成功!');
          }
        });
    },
    saveTopic() {
      const id = this.getQuestionnaireId();
      return saveAnswer({ questionnaireId: id, createBy: Cookies.get("userId"), title: this.questionnaireInfo.title, state: 0 })
        .then(res => {
          if (res.code == 200) {
            calculateScore({ questionnaireId: id, createBy: Cookies.get("userId") });
            this.$message.success('保存成功!');
          }
        });
    },
    //翻页
    handleSizeChange(val) {
      this.pageSize = val;
      this.searchTopic1();
    },
    handleCurrentChange(val) {
      this.pageNum = val;
      this.searchTopic1();
    },

    //查询题目列表(分页)非树形
    searchTopic1() {
      let params = {
        questionnaireId: this.getQuestionnaireId(),
        pageNum: this.pageNum,
        pageSize: this.pageSize
      }
      listQuestionnaire2(params).then(res => {
        this.count = res.total;
        this.topicArr = res.rows;
      })
    },
  },

  mounted() {
    let id = this.getQuestionnaireId();
    getQuestionnaire(id).then(res => {
      this.questionnaireInfo = res.data;
    });
    this.searchTopic1();
  }
};
</script>

<style scoped>
.questionnaire-bg {
  min-height: 100vh;
  background: #f7f8fa;
  padding: 32px 0 0 0;
}

.nav-card {
  width: 90%;
  max-width: 900px;
  margin: 0 auto 32px auto;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 16px 0 rgba(0,0,0,0.06);
  padding: 0 32px 0 32px;
}

.nav-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
}

.nav-title {
  font-size: 20px;
  font-weight: 600;
  color: #1765e5;
}

.nav-actions {
  display: flex;
  gap: 12px;
}

.nav-underline {
  height: 4px;
  width: 140px;
  background: #1765e5;
  border-radius: 2px;
  margin-bottom: 0;
}

.content-card {
  width: 90%;
  max-width: 900px;
  margin: 0 auto 32px auto;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 16px 0 rgba(0,0,0,0.06);
  padding: 32px 32px 24px 32px;
  min-height: 400px;
}

.f1 {
  margin-bottom: 16px;
}

.f11 {
  font-size: 18px;
  font-weight: bold;
  color: #333;
}

.f2 {
  min-height: 200px;
}

.notopic {
  font-size: 16px;
  color: #666;
  text-align: center;
  padding: 40px 0;
}

.topic {
  margin-top: 20px;
}

.pagination {
  margin-top: 20px;
  text-align: right;
  padding: 10px 0 0 0;
}

:deep(.el-empty) {
  margin-top: 40px;
}

:deep(.el-button) {
  border-radius: 6px;
}
</style>

