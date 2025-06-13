<template>
  <div class="job-container" v-loading="loading">
    <MyHeader />
    <div class="top-background"></div>

    <!-- 搜索和筛选部分 -->
    <div class="filter-section">
      <div class="search-bar">
        <input
          type="text"
          v-model="searchQuery"
          placeholder="请输入专家姓名或者研究方向"
          class="search-input"
        />
        <button class="search-button" @click="handleSearch">搜索岗位</button>
      </div>
    </div>

    <!-- 筛选组件 -->
    <JobFilter
      :filters="filters"
      :selected-filters="selectedFilters"
      @filter-change="handleFilterChange"
    />

    <div class="list">
      <ExpertList
        v-for="(job, index) in joblist"
        :key="index"
        :name="job.expertName"
        :gender="job.sex"
        :age="job.age"
        :education="job.educational"
        :field="job.field"
        :researchDirection="job.researchDirection"
        :hasMargin="(index + 1) % 2 !== 0 && index !== joblist.length - 1"
        :id="job.id"
        @expert="handleJobClick"
        @apply = "applyBtn"
      />
    </div>

    <!-- 分页控件 -->
    <div class="wrap-pagination">
      <div class="pagination">
        <el-pagination
          @current-change="handlePageChange"
          :current-page="queryParams.pageNum"
          :page-size="queryParams.pageSize"
          :total="total"
          layout="prev, pager, next"
          background
        ></el-pagination>
      </div>
    </div>

    <MyFoots />
  </div>
</template>

<script>
import { getExperts } from '@/api/job/jobsearch';
import JobFilter from "@/components/Job/JobFilter.vue";
import ExpertList from '@/components/resume/ExpertList.vue';
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue';

export default {
  components: {
    JobFilter,
    ExpertList,
    MyHeader,
    MyFoots,
  },
  data() {
    return {
      filters: [
        { title: "不限学历", key: "educational", values: ["博士研究生", "硕士研究生", "本科", "大专", "其他"] },
        { title: "不限级别", key: "titleLevel", values: ["正高", "副高", "中级", "其他"] },
        { title: "不限领域", key: "field", values: ["电子信息", "先进制造", "生命健康", "新材料", "新能源"] },
      ],
      selectedFilters: {
        educational: "",
        titleLevel: "",
        field: "",
      },
      joblist: [],
      total: 0,
      loading: true,
      searchQuery: "",
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        title: "",
        titleLevel: "",
        educational: "",
        field: "",
      },
    };
  },
  methods: {
    async fetchJobs() {
      try {
        this.loading = true;
        const res = await getExperts(this.queryParams);
        this.joblist = res.rows || [];
        this.total = res.total || 0;
      } catch (error) {
        console.error("接口请求失败：", error);
      } finally {
        this.loading = false;
      }
    },

    handleSearch() {
      this.queryParams.title = this.searchQuery || "";
      this.queryParams.pageNum = 1;
      this.fetchJobs();
    },

    handleFilterChange(updatedFilters) {
      this.queryParams.titleLevel = updatedFilters.titleLevel || "";
      this.queryParams.educational = updatedFilters.educational || "";
      this.queryParams.field = updatedFilters.field || "";
      this.queryParams.pageNum = 1;
      this.fetchJobs();
    },

    handlePageChange(pageNum) {
      this.queryParams.pageNum = pageNum;
      this.fetchJobs();
    },

    handleJobClick(id) {
      const hasCompany = Cookies.get('creditCode') != "undefined"? true : false;//是否关联企业
      if(hasCompany){
        this.$router.push({ name: "ExpertDetails", params: { id: id } });
      }else{
        this.$message.error("请绑定企业");
      }
    },
    applyBtn(id){

      this.$router.push({ name: "/IndustryExpert/application", params: { id: id } });
    },
  },
  mounted() {
    this.fetchJobs(); // 初始化加载数据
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
  background: url('../../../assets/img/match_policy.jpg') no-repeat center center;
  background-size: cover;
  height: 200px;
}

/* 搜索栏 */
.search-bar {
  display: flex;
  justify-content: center;
  align-items: center;
  margin: -90px auto 10px;
  width: 800px;

}

.search-input {
  flex: 1;
  padding: 12px 15px;
  font-size: 16px;
  border: 1px solid #ccc;
  border-radius: 4px;
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: border-color 0.3s ease;
  
}

.search-input:focus {
  border-color: #007bff;
  outline: none;
}

.search-button {
  padding: 10px 20px;
  font-size: 16px;
  color: white;
  background-color: #007bff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.search-button:hover {
  background-color: #0056b3;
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
</style>
