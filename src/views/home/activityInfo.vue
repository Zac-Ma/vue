<template>
  <div class="recruitment-page" v-loading="loading">
    <!-- 海报区域 -->
    <div class="poster">
      <img src="@/assets/img/hiring.jpg" alt="招聘海报" class="poster-img" width="800px" />
      <div class="poster-text">
        <p class="description">{{ companyName }}</p>

        <!-- 招聘公司列表 -->
        <div class="company-list">
          <div class="company-item" v-for="(company, index) in companies" :key="index">
            <router-link
             :to="`/jobs/job?creditCode=${creditCode}`"
            class="company-name"
           >
              <p style="font-size: 16px">{{ company.address }}</p>
              <p style="font-weight:800">{{ company.title }}</p>
              <p>薪资待遇：{{ company.salaryLow }} - {{ company.salaryHigh }}</p>
              <p> 招聘：{{ company.needsum }}</p>
            </router-link>
          </div>
        </div>

        <!-- 分页 -->
        <el-pagination
          :current-page="currentPage"
          :page-size="pageSize"
          :total="totalItems"
          @current-change="handlePageChange"
          layout="prev, pager, next, total"
        />
      </div>
    </div>
  </div>
</template>

<script>
import { hireActivityInfo } from '@/api/job/home';
export default {
  data() {
    return {
      currentPage: 1, // 当前页码
      pageSize: 5, // 每页显示公司数量
      totalItems: 0, // 数据总条数
      companies: [], // 招聘公司列表
      loading: false, // 加载状态
      creditCode:"", 
      companyName:""
    };
  },
  computed: {
    // 分页后的公司列表
    paginatedCompanies() {
      const start = (this.currentPage - 1) * this.pageSize;
      const end = start + this.pageSize;
      return this.companies.slice(start, end);
    },
  },
  methods: {
    // 页码切换
    handlePageChange(page) {
      this.currentPage = page;
      this.fetchData(); 
    },
    // 数据获取函数
    fetchData() {
      this.loading = true; // 启动加载状态
      const params = {
        pageSize: this.pageSize,
        pageNum: this.currentPage,
        state: 1,
        creditCode: this.creditCode, 
      };
      
      hireActivityInfo(params)
        .then((res) => {
          this.totalItems = res.total;
          this.companyName = res.rows[0].companyName
          this.companies = res.rows.map((row) => ({
            title: row.title, 
            address: row.location,
            salaryHigh : row.salaryHigh,
            salaryLow : row.salaryLow,
            needsum : row.needSum
          }));
        })
        .catch((err) => {
          console.error('获取数据失败', err);
          this.totalItems = 0; // 如果请求失败，清空数据
        })
        .finally(() => {
          this.loading = false; // 数据加载完成后关闭加载状态
        });
    },
  },
  created() { 
    const creditCode = this.$route.query.creditCode;
    this.creditCode = creditCode
    this.fetchData();
  },
};
</script>

<style scoped>
/* 页面整体样式 */
.recruitment-page {
  background-color: #e60012;
  text-align: center;
  padding: 20px;
  font-family: 'Arial', sans-serif;
}
/* 海报区域 */
.poster {
  position: relative;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}

.poster-img {
  border-radius: 10px;
}

.poster-text {
  position: absolute;
  top: 41%; 
  left: 20%;
  text-align: left;
  color: white;
  padding-left: 20px;
  width: 700px; 
}
.description {
  font-size: 20px;
}

.company-list {
  text-align: center;
  margin-top: 20px;
}

.company-item {
  margin-bottom: 10px;
}

.company-name {
  color: white;
  font-size: 18px;
  text-decoration: none;
  display: block;
  cursor: pointer;
}

.company-name:hover {
  color: #ff6600;
  text-decoration: underline;
}

/* 分页样式 */
.el-pagination {
  margin: 50px 0 0 -60px;
  text-align: center;
  width: 800px;
}
::v-deep .el-pagination__total, ::v-deep .el-pagination__jump {
    color: white;
}
::v-deep .el-pagination button, ::v-deep .el-pager li{
  background-color: rgb(186, 4, 17);
}
::v-deep .el-pager li, ::v-deep .el-icon-arrow-left:before, ::v-deep .el-icon-arrow-right:before {
  color:white
}
</style>
