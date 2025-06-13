<template>
  <div v-loading="isLoading">
    <MyHeader />
    <!-- 顶部背景 -->
    <div class="top-background"></div>

    <!-- 搜索和筛选部分 -->
    <div class="filter-section">
      <!-- 搜索栏 -->
      <div class="search-bar">
        <input
          type="text"
          v-model="searchQuery"
          placeholder="请输入岗位需求关键词"
          class="search-input"
        />
        <button class="search-button" @click="handleSearch">搜索简历</button>
      </div>
    </div>

    <!-- 筛选组件 -->
    <JobFilter
      :filters="filters"
      :selected-filters="selectedFilters"
      @filter-change="handleFilterChange"
    />

    <div class="list">
      <!-- 显示loading时的占位符 -->
      <div v-if="isLoading" class="loading-spinner">加载中...</div>

      <!-- 显示没有数据时的提示 -->
      <div v-if="!isLoading && joblist.length === 0" class="no-data-message">
        没有符合条件的简历。
      </div>

      <!-- 职位列表 -->
      <job-listing
        v-for="(job, index) in joblist"
        :key="index"
        :jobSeekerId="job.jobSeekerId"
        :name="job.userName"
        :gender="job.sex"
        :age="job.age"
        :education="job.educational"
        :salaryLow="job.salaryLow"
        :salaryHigh = "job.salaryHigh"
        :position="job.title"
        :hasMargin="(index + 1) % 2 !== 0 && index !== joblist.length - 1"
        @job-clicked="handleJobClick"
      />
    </div>

    <!-- 组件弹框 -->
    <ResumeModal
      :isVisible="isModalVisible"
      :resume="resumeData"
      @close="closeModal"
    />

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
import Cookies from "js-cookie";
import MyHeader from "@/components/menhu/MyHeader.vue";
import MyFoots from "@/components/menhu/MyFoots.vue";
import JobFilter from "@/components/Job/JobFilter.vue";
import JobListing from "@/components/resume/JobListing.vue";
import ResumeModal from "@/components/resume/ResumeModal.vue";
import { getResumes, getJobDetails } from "@/api/job/jobsearch";

export default {
  components: {
    MyHeader,
    MyFoots,
    JobFilter,
    JobListing,
    ResumeModal
  },
  data() {
    return {
      jobSeekerId: "",
      joblist: [], // 当前分页数据
      total: 0, // 总记录数
      searchQuery: "", // 搜索框内容
      selectedFilters: {}, // 当前选择的过滤器
      isLoading: true, // 加载状态
      isModalVisible: false, // 是否显示弹窗
      resumeData: {
        image: "",
        name: "",
        age: "",
        gender: "",
        education: "",
        salaryLow: "",
        salaryHigh: "",
        job: "",
        description: "",
        jobType: "",
        contact: ""
      },
      queryParams: {
        pageNum: 1, // 当前页码
        pageSize: 20, // 每页显示的岗位数量
        jobType: "", // 岗位类型
        title: "", // 岗位名称
        creditCode: Cookies.get("creditCode") // 从 Cookie 获取
      },
      filters: [
        { title: "不限岗位", key: "title", values: ["产品经理", "市场经理", "产品运营","用户运行","行政专员"] },
        { title: "不限类型", key: "jobType", values: ["全职", "兼职", "短工"] },
        {
          title: "不限年龄",
          key: "age",
          values: ["18-35岁", "36-45岁", "46-55岁"],
          ranges: {
            "18-35岁": { age1: 18, age2: 35 },
            "36-45岁": { age1: 36, age2: 45 },
            "46-55岁": { age1: 46, age2: 55 }
          }
        },
        { title: "不限性别", key: "sex", values: ["男", "女"] },
        {
          title: "不限月薪",
          key: "salary",
          values: ["3000以下", "3000-6000", "6000-9000", "9000以上"],
          ranges: {
            "3000以下": { num1: 0, num2: 3000 },
            "3000-6000": { num1: 3000, num2: 6000 },
            "6000-9000": { num1: 6000, num2: 9000 },
            "9000以上": { num1: 9000, num2: 99000 }
          }
        }
      ]
    };
  },
  methods: {
    fetchJobs() {
      this.isLoading = true; // 开始加载
      getResumes(this.queryParams)
        .then((res) => {
          this.joblist = res.rows || []; // 设置当前页数据
          this.total = res.total; // 设置总记录数
        })
        .catch((error) => {
          console.error("接口请求失败：", error);
        })
        .finally(() => {
          this.isLoading = false; // 完成加载
        });
    },

    fetchJobsDetails(id) {
      getJobDetails(id)
        .then((res) => {
          this.resumeData = {
            image: res.data.image || "",
            name: res.data.userName || "",
            age: res.data.age || "",
            gender: res.data.sex || "",
            education: res.data.educational || "",
            salaryLow: res.data.salaryLow || "",
            salaryHigh: res.data.salaryHigh || "",
            job: res.data.title || "",
            description: res.data.experience || "",
            jobType: res.data.jobType || "",
            contact: res.data.phonenumber || ""
          };
        })
        .catch((error) => {
          console.log("接口请求失败：", error);
        });
    },

    handleJobClick(jobSeekerId) {
      this.isModalVisible = true;
      this.fetchJobsDetails(jobSeekerId); // 获取职位详情
    },

    handlePageChange(pageNum) {
      this.queryParams.pageNum = pageNum; // 更新当前页码
      this.fetchJobs(); // 根据新的页码重新请求数据
    },

    openModal() {
      this.isModalVisible = true;
    },

    closeModal() {
      this.isModalVisible = false;
    },

    handleSearch() {
      this.queryParams.pageNum = 1; // 重置到第一页
      this.queryParams.title = this.searchQuery; // 将搜索条件加入查询参数
      this.fetchJobs(); // 重新获取数据
    },

    handleFilterChange(updatedFilters) {
      // 更新筛选条件
      this.selectedFilters = updatedFilters;
      this.queryParams.jobType = updatedFilters.jobType || "";
      this.queryParams.sex = updatedFilters.sex || "";
      this.queryParams.title = updatedFilters.title || "";
      // 如果年龄范围选定，将年龄范围加入查询参数
      if (updatedFilters.age) {
        const salaryRange = this.filters.find(
          (filter) => filter.key === "age"
        ).ranges[updatedFilters.age];
        this.queryParams.age1 = salaryRange.age1;
        this.queryParams.age2 = salaryRange.age2;
      }
      // 处理薪资范围
      if (updatedFilters.salary) {
        const salaryRange = this.filters.find(
          (filter) => filter.key === "salary"
        ).ranges[updatedFilters.salary];
        this.queryParams.num1 = salaryRange.num1 || 0;
        this.queryParams.num2 = salaryRange.num2 || 99000;
      }
      this.fetchJobs(); // 重新获取数据
    }
  },
  mounted() {
    this.fetchJobs(); // 初始化加载数据
    if (this.jobSeekerId) {
      this.isModalVisible = true;
      this.fetchJobsDetails(this.jobSeekerId);
    }
  },
  created() {
    this.jobSeekerId = this.$route.params.id; // 获取路由中的 id 参数
  }
};
</script>




<style scope>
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
.list{
    width: 800px;
    margin: 10px auto;
    display: flex;
    flex-wrap: wrap; /* 自动换行 */
     gap: 10px; /* 控制组件间距 */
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

.loading-spinner {
  text-align: center;
  padding: 20px;
  font-size: 18px;
  color: #aaa;
}

.no-data-message {
  text-align: center;
  padding: 20px;
  font-size: 18px;
  color: #aaa;
}

.top-background {
  background-color: #f1f1f1;
  height: 200px;
}
</style>