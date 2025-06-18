<template>
  <div class="job-container">
    <MyHeader />
    <div class="top-background"></div>
    <div class="content">
      <!-- 党建要闻 -->
      <div class="section" v-loading="partyNewsLoading">
        <div class="section-title">党建要闻</div>
        <InfoCardList :listData="partyNews" @cardClick="goToDetails" />
        <el-pagination
          @current-change="handlePartyNewsPageChange"
          :current-page="partyNewsPage.pageNum"
          :page-size="partyNewsPage.pageSize"
          :total="partyNewsPage.total"
          layout="prev, pager, next"
          background
          class="section-pagination"
          v-if="partyNewsPage.total > partyNewsPage.pageSize"
        />
      </div>
      <!-- 线上展厅 -->
      <div class="section" v-loading="onlineLoading">
        <div class="section-title">线上展厅</div>
        <CardList :items="onlineExhibits" @card-click="handleCardClick" />
        <el-pagination
          @current-change="handleOnlinePageChange"
          :current-page="onlinePage.pageNum"
          :page-size="onlinePage.pageSize"
          :total="onlinePage.total"
          layout="prev, pager, next"
          background
          class="section-pagination"
          v-if="onlinePage.total > onlinePage.pageSize"
        />
      </div>
      <!-- 党务指南 -->
      <div class="section" v-loading="guideLoading">
        <div class="section-title">党务指南</div>
        <InfoCardList :listData="guideList" @cardClick="goToDetails2" />
        <el-pagination
          @current-change="handleGuidePageChange"
          :current-page="guidePage.pageNum"
          :page-size="guidePage.pageSize"
          :total="guidePage.total"
          layout="prev, pager, next"
          background
          class="section-pagination"
          v-if="guidePage.total > guidePage.pageSize"
        />
      </div>
      <!-- 党员活动 -->
      <div class="section" v-loading="eventLoading">
        <div class="section-title">党员活动</div>
        <EventCardList :events="eventList" @register="handleRegister" @details="goDetails" />
        <el-pagination
          @current-change="handleEventPageChange"
          :current-page="eventPage.pageNum"
          :page-size="eventPage.pageSize"
          :total="eventPage.total"
          layout="prev, pager, next"
          background
          class="section-pagination"
          v-if="eventPage.total > eventPage.pageSize"
        />
      </div>
      <!-- 资料库 -->
      <div class="section" v-loading="libLoading">
        <div class="section-title">资料库</div>
        <InfoCardList :listData="libList" @cardClick="goToDetails3" />
        <el-pagination
          @current-change="handleLibPageChange"
          :current-page="libPage.pageNum"
          :page-size="libPage.pageSize"
          :total="libPage.total"
          layout="prev, pager, next"
          background
          class="section-pagination"
          v-if="libPage.total > libPage.pageSize"
        />
      </div>
      <!-- 活动报名弹窗 -->
      <el-dialog
        title="活动报名"
        :visible.sync="showModal"
        width="30%"
        @close="handleClose"
      >
        <el-form ref="registerForm" :model="formData" label-width="80px" :rules="rules">
          <el-form-item label="姓名" prop="name">
            <el-input v-model="formData.name" placeholder="请输入您的姓名"></el-input>
          </el-form-item>
          <el-form-item label="电话" prop="phone">
            <el-input v-model="formData.phone" placeholder="请输入您的电话"></el-input>
          </el-form-item>
          <el-form-item label="留言" prop="message">
            <el-input type="textarea" v-model="formData.message" placeholder="最多填写50字留言" maxlength="50" show-word-limit></el-input>
          </el-form-item>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="handleClose">关闭</el-button>
          <el-button type="primary" @click="handleSubmit">提交</el-button>
        </div>
      </el-dialog>
    </div>
    <MyFoots />
  </div>
</template>

<script>
import {
  getPartyList,
  getOnline,
  getGuide,
  getLibary,
  partyMemberActivity,
} from "@/api/myselfService/noPublic";
import { enroll } from "@/api/myselfService/parkNews";
import Cookies from "js-cookie";
import MyHeader from "@/components/menhu/MyHeader.vue";
import MyFoots from "@/components/menhu/MyFoots.vue";
import CardList from "@/components/parkNews/CardList.vue";
import EventCardList from "@/components/parkNews/EventCardList.vue";
import InfoCardList from "@/components/parkNews/InfoCardList.vue";

export default {
  components: {
    MyHeader,
    MyFoots,
    CardList,
    EventCardList,
    InfoCardList,
  },
  data() {
    return {
      // 党建要闻
      partyNews: [],
      partyNewsPage: { pageNum: 1, pageSize: 5, total: 0 },
      partyNewsLoading: false,
      // 线上展厅
      onlineExhibits: [],
      onlinePage: { pageNum: 1, pageSize: 6, total: 0 },
      onlineLoading: false,
      // 党务指南
      guideList: [],
      guidePage: { pageNum: 1, pageSize: 5, total: 0 },
      guideLoading: false,
      // 党员活动
      eventList: [],
      eventPage: { pageNum: 1, pageSize: 3, total: 0 },
      eventLoading: false,
      // 资料库
      libList: [],
      libPage: { pageNum: 1, pageSize: 5, total: 0 },
      libLoading: false,
      // 公共
      isLoading: false,
      showModal: false,
      title: "",
      date: null,
      id: null,
      formData: {
        name: "",
        phone: "",
        message: "",
      },
      rules: {
        name: [
          { required: true, message: '请输入姓名', trigger: 'blur' },
          { min: 2, max: 20, message: '长度在 2 到 20 个字符', trigger: 'blur' }
        ],
        phone: [
          { required: true, message: '请输入电话号码', trigger: 'blur' },
          { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号码', trigger: 'blur' }
        ],
        message: [
          { required: true, message: '请输入留言', trigger: 'blur' },
          { max: 50, message: '留言不能超过50个字符', trigger: 'blur' }
        ]
      },
    };
  },
  methods: {
    // 党建要闻
    async fetchPartyNews() {
      this.partyNewsLoading = true;
      try {
        await getPartyList(this.partyNewsPage)
          .then(res => {
            this.partyNews = res.rows.map(row => ({
              title: row.title,
              id: row.id,
              timestamp: row.createTime,
              description: row.content,
            }));
            this.partyNewsPage.total = res.total;
          })
          .catch(err => {
            this.$message.error("党建要闻加载失败");
            console.error(err);
          });
      } finally {
        this.partyNewsLoading = false;
      }
    },
    handlePartyNewsPageChange(page) {
      this.partyNewsPage.pageNum = page;
      this.fetchPartyNews();
    },
    // 线上展厅
    async fetchOnlineExhibits() {
      this.onlineLoading = true;
      try {
        await getOnline(this.onlinePage)
          .then(res => {
            this.onlineExhibits = res.rows.map(row => {
              if (row.video && row.video.includes(',')) {
                row.video = 'https://www.afgxq.com:17088/' + row.video.split(',')[0];
              }
              return row;
            });
            this.onlinePage.total = res.total;
            console.log("Video source:", this.onlineExhibits);
          })
          .catch(err => {
            this.$message.error("线上展厅加载失败");
            console.error(err);
          });
      } finally {
        this.onlineLoading = false;
      }
    },
    handleOnlinePageChange(page) {
      this.onlinePage.pageNum = page;
      this.fetchOnlineExhibits();
    },
    // 党务指南
    async fetchGuideList() {
      this.guideLoading = true;
      try {
        await getGuide(this.guidePage)
          .then(res => {
            this.guideList = res.rows.map(row => ({
              title: row.title,
              id: row.id,
              timestamp: row.createTime,
              description: row.content,
            }));
            this.guidePage.total = res.total;
          })
          .catch(err => {
            this.$message.error("党务指南加载失败");
            console.error(err);
          });
      } finally {
        this.guideLoading = false;
      }
    },
    handleGuidePageChange(page) {
      this.guidePage.pageNum = page;
      this.fetchGuideList();
    },
    // 党员活动
    async fetchEventList() {
      this.eventLoading = true;
      try {
        await partyMemberActivity({ ...this.eventPage, titleType: 2 })
          .then(res => {
            this.eventList = res.rows.map(row => ({
              image: row.activityPhoto,
              title: row.title,
              date: row.activityTime,
              id: row.id,
              tags: [row.activityType, row.activityLabel],
              deadline: row.enrollDeadline,
              location: row.activityPlace,
            }));
            this.eventPage.total = res.total;
          })
          .catch(err => {
            this.$message.error("党员活动加载失败");
            console.error(err);
          });
      } finally {
        this.eventLoading = false;
      }
    },
    handleEventPageChange(page) {
      this.eventPage.pageNum = page;
      this.fetchEventList();
    },
    // 资料库
    async fetchLibList() {
      this.libLoading = true;
      try {
        await getLibary(this.libPage)
          .then(res => {
            this.libList = res.rows.map(row => ({
              title: row.title,
              id: row.id,
              timestamp: row.createTime,
              description: row.content,
            }));
            this.libPage.total = res.total;
          })
          .catch(err => {
            this.$message.error("资料库加载失败");
            console.error(err);
          });
      } finally {
        this.libLoading = false;
      }
    },
    handleLibPageChange(page) {
      this.libPage.pageNum = page;
      this.fetchLibList();
    },
    // 详情跳转
    goToDetails(id) {
      this.$router.push({ name: "partyNews", params: { id } });
    },
    goToDetails2(id) {
      this.$router.push({ name: "guideDetails", params: { id } });
    },
    goToDetails3(id) {
      this.$router.push({ name: "libaryDetails", params: { id } });
    },
    handleCardClick(id) {
      this.$router.push({ name: "online", params: { id } });
    },
    goDetails(obj) {
      this.$router.push({ name: "activity", params: { id: obj.id, title: obj.title, date: obj.date } });
    },
    // 活动报名
    handleRegister(obj) {
      this.showModal = true;
      this.title = obj.title;
      this.date = obj.date;
      this.id = obj.id;
    },
    handleClose() {
      this.showModal = false;
    },
    handleSubmit() {
      this.$refs.registerForm.validate((valid) => {
        if (valid) {
          const params = {
            activityId: Number(this.id),
            activityTitle: String(this.title),
            enrollTime: String(this.date),
            enrollName: String(this.formData.name),
            enrollPhone: String(this.formData.phone),
            message: String(this.formData.message),
            companyName: String(Cookies.get('companyName')),
            creditCode: String(Cookies.get('creditCode')),
          };
          enroll(params)
            .then((response) => {
              this.$message.success(response);
              this.showModal = false;
              this.formData = { name: "", phone: "", message: "" };
            })
            .catch((err) => {
              this.$message.error("报名失败，请稍后重试");
              console.error("报名失败:", err);
            });
        } else {
          this.$message.error("请正确填写表单信息");
          return false;
        }
      });
    },
    async loadAllSections() {
      this.isLoading = true;
      try {
        await Promise.all([
          this.fetchPartyNews(),
          this.fetchOnlineExhibits(),
          this.fetchGuideList(),
          this.fetchEventList(),
          this.fetchLibList()
        ]);
      } finally {
        this.isLoading = false;
      }
    },
  },
  mounted() {
    this.loadAllSections();
  },
};
</script>

<style scoped>
/* 整体布局 */
.job-container {
 margin: 0 auto;
}

/* 顶部背景 */
.top-background {
  background: url('../../assets/img/match_policy.jpg') no-repeat center center;
  background-size: cover;
  height: 150px;
}

.wrap-pagination{
  width: 800px;
  margin:20px auto;
  content: ""; 
  display: table; 
  clear: both; 
}
.pagination {
  float: right;
  text-align: center;
}
.list{
    width: 800px;
    margin: 10px auto;
    display: flex;
    flex-wrap: wrap; /* 自动换行 */
    gap: 10px; /* 控制组件间距 */
}
.section {
  margin-bottom: 32px;
  background: #fff;
  border-radius: 8px;
  padding: 24px;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
}
.section-title {
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 16px;
  padding-left: 0;
}
.section-pagination {
  margin-top: 30px;
  display: flex;
  justify-content: flex-end;
  margin-right: -55px;
}
</style>
