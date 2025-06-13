<template>
  <div class="job-container" v-loading = "loading">
    <MyHeader />
    <div class="top-background"></div>

    <div class="list" v-loading="isLoading">
      <DynamicTabs
        :tabs="['园区魅力', '园区活动', '产业资讯', '通知公告', '培训信息','企业任务','可租房源']"
        :extraInfo="numberInfo"
        :params="params"
        @tab-change="handleTabChange"
      />
      <p v-if="active === 0">
        <CardList 
        :items="cards" 
        @card-click="handleCardClick" 
        />
      </p>
      <p v-if="active === 1">
        <EventCardList
          :events="eventList"
          type="event"
          @register="handleRegister"
          @details="goDetails"
        />
      </p>
      <p v-if="active === 2">
        <InfoCardList 
        :listData="cardList"
        @cardClick="goToDetails" 
        />
      </p>
      <p v-if="active === 3">
        <InfoCardList 
        :listData="news"
        @cardClick="goToDetails2"  
        />
      </p>
      <p v-if="active === 4">
        <TrainingCardList 
        :listData="list" 
        @cardClick="goToDetails3" 
        />
      </p>

      <p v-if="active === 5">
        <EventCardList
          :events="enterpriseTask"
          @complete="handleComplete"
      
          type="task"
        />
      </p>

      <p v-if="active === 6">
        <rental-houses 
        :houses="houses"
        @fetchRentalHouses="fetchRentalHouses"
        />
      </p>



        <div class="wrap-pagination">
          <div class="pagination">
            <el-pagination
              @current-change="handleRentalPageChange"
              :current-page.sync="rentalParams.pageNum"
              :page-size="rentalParams.pageSize"
              :total="total"
              layout="prev, pager, next"
              background
            ></el-pagination>
          </div>
        </div>
      

      

      <el-dialog
        title="活动报名"
        :visible.sync="showModal"
        width="30%"
        @close="handleClose"
      >
        <el-form ref="registerForm" :model="formData" label-width="80px">
          <el-form-item label="姓名">
            <el-input
              v-model="formData.name"
              placeholder="请输入您的姓名"
            ></el-input>
          </el-form-item>
          <el-form-item label="电话">
            <el-input
              v-model="formData.phone"
              placeholder="请输入您的电话"
            ></el-input>
          </el-form-item>
          <el-form-item label="留言">
            <el-input
              type="textarea"
              v-model="formData.message"
              placeholder="最多填写50字留言"
              maxlength="50"
            ></el-input>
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
  getActivity,
  fetchData,
  fetchNews,
  fetchTrainingData,
  fetchInformation,
  enroll,
  fetchRentalHouses,
  fetchEnterpriseTask,
  completeTask,
} from "@/api/myselfService/parkNews";
import Cookies from "js-cookie";
import MyHeader from "@/components/menhu/MyHeader.vue";
import MyFoots from "@/components/menhu/MyFoots.vue";
import DynamicTabs from "@/components/parkNews/DynamicTabs.vue";
import CardList from "@/components/parkNews/CardList.vue";
import EventCardList from "@/components/parkNews/EventCardList.vue";
import InfoCardList from "@/components/parkNews/InfoCardList.vue";
import TrainingCardList from "@/components/parkNews/TrainingCardList.vue";
import RentalHouses from "@/components/RentalHouses.vue";

export default {
  components: {
    MyHeader,
    MyFoots,
    DynamicTabs,
    CardList,
    EventCardList,
    InfoCardList,
    TrainingCardList,
    RentalHouses,
  },
  data() {
    return {
      active: 0, // 当前选中的选项卡
      isLoading: false, // 加载状态
      numberInfo: "", // 导航栏的总条数
      showModal: false, // 控制弹框显示状态
      loading: true,

      title:"",
      date:null,
      id:null,
      formData: {
        name: "", // 用户姓名
        phone: "", // 用户电话
        message: "", // 用户留言
      },
      params: {
        pageNum: 1, // 当前页码
        pageSize: 9, // 每页显示的数据量
        total: 0, // 数据总数
      },
      rentalParams: { pageNum: 1, pageSize: 9 },
      enterpriseParams: { pageNum: 1, pageSize: 9 },

      cards: [],
      enterpriseTask: [],
      eventList: [],
      cardList: [],
      list: [],
      news: [],
      houses: [], // 房源列表数据
      total: 0, // 总条数
    };
  },
  methods: {

    goToDetails(id){
      this.$router.push({
        name: "AnnouncementPage", 
        params: { id: id }, 
      });
    },

   goToDetails2(id){
      this.$router.push({
        name: "infoDetail", 
        params: { id: id }, 
      });
    },

    goToDetails3(id){
      this.$router.push({
        name: "TrainingDetails", 
        params: { id: id }, 
      });
    },


    handleRegister(title,date,id) {
      this.showModal = true;
       this.title = title;
       this.date = date;
       this.id = id;
    },

    handleClose() {
      this.showModal = false;
    },
    //活动报名
    handleSubmit() {
      if (!this.formData.name || !this.formData.phone || !this.formData.message) {
        this.$message.error("请填写完整的姓名、电话和留言！");
        return;
      }
      const params = {
        activityId: Number(this.id), 
        activityTitle: String(this.title), 
        enrollTime: String(this.date), 
        enrollName: String(this.formData.name), 
        enrollPhone: String(this.formData.phone),
        message: String(this.formData.message), // 留言信息，
        companyName: String(Cookies.get('companyName')), // 公司名称，确保从 Cookies 中获取并转换为字符串类型
        creditCode: String(Cookies.get('creditCode')), // 公司信用代码，确保从 Cookies 中获取并转换为字符串类型

      }
      enroll(params)
      .then((response) =>{
        console.log(response)
        this.$message.success("提交成功！");
      })
      .catch((err) =>{
          console.log("接口请求失败",err)
      })
      this.showModal = false;
    },
    //园区魅力
    handleCardClick(id) {
      this.$router.push({
        name: "video", 
        params: { id: id }, 
      });
    },

    //园区活动详情
    goDetails(e){
      this.$router.push({
        name: "activity", 
        params: { 
          id: e.id,
          title:e.title,
          date:e.date
         }, 
      });
      },

    handleTabChange(index) {
      this.active = index;
      this.params.pageNum = 1; // 切换选项卡时重置到第一页
      this.fetchDataForTab(index);
    },

    handlePageChange(page) {
      this.params.pageNum = page; // 更新当前页码
      this.fetchDataForTab(this.active);
    },

    fetchDataForTab(index) {
      if (this.isLoading) return; // 防止重复请求
      this.isLoading = true;

      const params = { pageNum: this.params.pageNum, pageSize: this.params.pageSize };

      switch (index) {
        case 0:
          this.fetchCards(params);
          break;
        case 1:
          this.fetchEventList(params);
          break;
        case 2:
          this.fetchCardList(params);
          break;
        case 3:
          this.fetchInfo(params);
          break;
        case 4:
          this.fetchTrainingList(params);
          break;
        case 5:
          this.fetchEnterpriseTask({ ...this.enterpriseParams, creditCode: Cookies.get('creditCode') });
          break;
        case 6:
          this.fetchRentalHouses({ ...this.rentalParams });
          break;
      }
    },

    fetchCards(params) {
      getActivity(params)
        .then((res) => {
          this.isLoading = false;
          this.loading = false;
          this.cards = res.rows; 
          // console.log(this.cards)
          this.params.total = res.total;
           this.numberInfo = res.total;
        })
        .catch((err) => console.error(err))
        .finally(() => {
          this.isLoading = false;
        });
    },

    fetchEventList(params) {
      fetchData(params)
        .then((res) => {
          this.isLoading = false;
          this.eventList = res.rows.map((row) => ({
            image: row.activityPhoto,
            title: row.title,
            date: row.activityTime,
            id: row.id,
            tags: [row.activityType, row.activityLabel],
            deadline: row.enrollDeadline,
            location: row.activityPlace,
          }));
          this.params.total = res.total;
          this.numberInfo = res.total;
        })
        .catch((err) => console.error(err))
        .finally(() => {
          this.isLoading = false;
        });
    },

    fetchCardList(params) {
      fetchNews(params)
        .then((res) => {
          this.isLoading = false;
          this.cardList = res.rows.map((row) => ({
            title: row.title,
            id: row.id,
            timestamp: row.createTime,
            description: row.content,
          }));
          this.params.total = res.total;
           this.numberInfo = res.total;
        })
        .catch((err) => console.error(err))
        .finally(() => {
          this.isLoading = false;
        });
    },

    fetchTrainingList(params) {
      fetchTrainingData(params)
        .then((res) => {
          this.isLoading = false;
          this.list = res.rows.map((row) => ({
            title: row.title,
            id: row.id,
            timestamp: row.createTime,
            registerTime: row.enrollTime,
          }));
          this.params.total = res.total;
           this.numberInfo = res.total;
        })
        .catch((err) => console.error(err))
        .finally(() => {
          this.isLoading = false;
        });
    },

    fetchInfo(params) {
      fetchInformation(params)
        .then((res) => {
          this.isLoading = false;
          this.news = res.rows.map((row) => ({
            title: row.title,
            id: row.id,
            timestamp: row.createTime,
            description: row.content,
          }));
          this.params.total = res.total;
           this.numberInfo = res.total;
        })
        .catch((err) => console.error(err))
        .finally(() => {
          this.isLoading = false;
        })
    },

    //处理房源分页
    handleRentalPageChange(page) {
      this.rentalParams.pageNum = page;
      this.fetchRentalHouses({ ...this.rentalParams });
    },

    //获取可租房源
    fetchRentalHouses(params = {}) {
      this.isLoading = true;
      fetchRentalHouses({
        pageNum: params.pageNum || this.rentalParams.pageNum,
        pageSize: params.pageSize || this.rentalParams.pageSize,
        houseType: params.houseType,
        beginArea: params.beginArea,
        endArea: params.endArea
      })
        .then((res) => {
          if (res.code === 200) {
            this.houses = res.rows || [];
            this.total = res.total;
            this.numberInfo = res.total;
            this.rentalParams.pageNum = params.pageNum || this.rentalParams.pageNum;
          }
        })
        .catch((err) => {
          console.error('获取房源列表失败:', err);
          this.$message.error('获取房源列表失败');
        })
        .finally(() => {
          this.isLoading = false;
        });
    },

    //获取企业任务
    fetchEnterpriseTask(params) {
      this.isLoading = true;
      fetchEnterpriseTask(params)
        .then((res) => {
          // console.log(res)
          this.enterpriseTask = res.rows.map((row) => ({
            image: row.imageUrl,
            title: row.title,
            date: row.publishTime,
            id: row.activityMiddleId,
            tags: [row.activityType],
            introduction: row.introduction,
            remarks: row.remarks,
          }));
          this.params.total = res.total;
          this.numberInfo = res.total;
        })
        .finally(() => {
          this.isLoading = false;
        });
    },

    handleEnterprisePageChange(page) {
      this.enterpriseParams.pageNum = page;
      this.fetchEnterpriseTask({ ...this.enterpriseParams, creditCode: Cookies.get('creditCode') });
    },

    handleComplete(e){
      const params = {
        finishStatus: 1,
        id: e.id,
      }
      completeTask(params)
      .then((res) => {
        // console.log(res)
        this.$message.success("完成任务成功！");
      })
      .catch((err) => {
        console.log(err)
      })
    }
  },
  mounted() {
    this.fetchDataForTab(this.active);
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

.wrap-pagination {
  width: 800px;
  margin: 20px auto;
  display: flex;
  justify-content: flex-end; /* 让分页靠右 */
  align-items: center;
}
.pagination {
  text-align: center;
}
.list{
    width: 800px;
    margin: 10px auto;
    display: flex;
    flex-wrap: wrap; /* 自动换行 */
    gap: 10px; /* 控制组件间距 */
}
</style>
