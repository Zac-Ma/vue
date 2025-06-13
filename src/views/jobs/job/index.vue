<template>
  <div class="job-container" v-loading = "loading">
    <MyHeader/>
    <!-- 顶部背景 -->
    <div class="top-background"></div>

    <!-- 搜索和筛选部分 -->
    <div class="filter-section">
      <!-- 搜索栏 -->
      <div class="search-bar">
        <input
          type="text"
          v-model="searchQuery"
          placeholder="请输入求职岗位关键词或公司名称"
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

  
     <div style="margin-top:10px">
      <!-- 遍历书籍数据，传递到子组件 -->
      <JobCard
      v-for="job in jobs"
      :key="job.id"
      :job="job"
      :button-text="'立即应聘'"
      @navigate="navigateToDetails"
      @apply="handleApply"
      />
    </div>

    <!-- 分页控件 -->
    <div class="wrap-pagination" >
      <div class="pagination">
      <el-pagination
        @current-change="handlePageChange" 
        :current-page="queryParams.currentPage" 
        :page-size="queryParams.jobsPerPage" 
        :total="total"
        layout="prev, pager, next"
        background
      ></el-pagination>
    </div>
    </div>
  
    <MyFoots/>
  </div>
</template>

<script>
import { Message } from 'element-ui';
import { getlist,getJob } from '@/api/job/jobsearch';
import JobFilter from "@/components/Job/JobFilter.vue";
import JobCard from "@/components/Job/JobCard.vue";
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue'
import Cookies from "js-cookie";

export default {
  components: {
    JobFilter,
    JobCard,
    MyHeader,
    MyFoots,
  },
  data() {
    return {
      filters: [
        { title: "岗位类型", key: "jobType", values: ["全职", "兼职", "短工"] },
        { title: "学历要求", key: "educational", values: ["小学/初中", "高中/技校", "大专", "本科", "研究生及以上"] },
        {
          title: "薪资范围",
          key: "salary",
          values: ["3000以下", "3000-6000", "6000-9000", "9000以上"],
          ranges: {
            "3000以下": { num1: 0, num2: 3000 },
            "3000-6000": { num1: 3000, num2: 6000 },
            "6000-9000": { num1: 6000, num2: 9000 },
            "9000以上": { num1: 9000, num2: 99000 },
          },
        },
      ],
      selectedFilters: {
        jobType: "",
        educational: "",
        salary: "",
      },
      jobs: [], // 当前分页数据
      total: 0, // 总记录数
      searchQuery: "",
      loading:true,
      queryParams: {
        pageNum: 1, // 当前页码
        pageSize: 10, // 每页显示的岗位数量
        jobType: "", // 岗位类型
        educational: "", // 学历要求
        num1: null, // 薪资范围低值
        num2: null, // 薪资范围高值
        title: "", // 岗位标题关键词
        state : 1,
        creditCode: Cookies.get("creditCode") 
      },
    };
  },
  methods: {
    fetchJobs() {
        getlist(this.queryParams)
        .then((res) => {
          this.loading = false;
          this.jobs = (res.rows || []).map((job) => {
            if (job.jobWelfare) {
              job.jobWelfare = job.jobWelfare.split(","); // 按逗号分割福利字段
            } else {
              job.jobWelfare = []; // 无福利则设置为空数组
            }
            return job;
          });
          this.total = res.total || 0;
        })
        .catch((error) => {
          console.error("接口请求失败：", error);
        });
    },

    handleSearch() {
      // 搜索
      this.queryParams.title = this.searchQuery || "";
      this.queryParams.currentPage = 1; // 搜索时跳转到第一页
      this.fetchJobs();
    },

    handleFilterChange(updatedFilters) {
      // 更新筛选条件
      this.queryParams.jobType = updatedFilters.jobType || "";
      this.queryParams.educational = updatedFilters.educational || "";
      if (updatedFilters.salary) {
        const { num1, num2 } = this.filters.find((f) => f.key === "salary").ranges[updatedFilters.salary];
        this.queryParams.num1 = num1;
        this.queryParams.num2 = num2;
      } else {
        this.queryParams.num1 = null;
        this.queryParams.num2 = null;
      }
      this.queryParams.currentPage = 1; // 筛选后从第一页开始
      this.fetchJobs();
    },

    handlePageChange(page) {
      this.queryParams.pageNum = page; // 更新页码
      this.fetchJobs(); // 获取分页数据
    },
    navigateToDetails(id,companyName,jobTitle) {
      // 根据id 跳转到详情页
    this.$router.push({ 
      name: "JobDetails",
      params: { 
        id: id,
        companyName:companyName,
        jobTitle:jobTitle
      } 
    });
  },

  handleApply(id,companyName,jobTitle){


    const token = Cookies.get('Admin-Token')

    const params = {
      jobId : id,          
      userId : Cookies.get('userId'),
      companyName:String(companyName),
      jobTitle :String(jobTitle),
      creditCode:Cookies.get('creditCode'),
      createBy: Cookies.get('userName')
    }
    if(token){
      getJob(params)
    .then((res) =>{
        if(res.code == 200){
          Message.success('操作成功！');
        }else {
          Message.error('操作失败，请重试！');
        }
    })
    .catch((err) =>{
      console.error("数据获取失败",err)
    })
  }else{
    Message.error('当前用户没有登陆，请登录');
  }
  }

  },
  mounted() {
    const creditCode = this.$route.query.creditCode;
    if(creditCode){
      this.queryParams.creditCode = creditCode;
    }else{
      this.queryParams.creditCode = "";
    }
    this.fetchJobs(); 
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
  height: 150px;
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
</style>
