

<template>
  <div class="job-container" v-loading="loading">
    <MyHeader />
    <!-- 顶部背景 -->
    <div class="top-background"></div>

    <div class="list">
      <DynamicTabs :tabs="['出售信息', '求购信息']" @tab-change="handleTabChange">
        <template #extra-info>
          <button class="publish-button" @click="handlePublish">
            <i class="iconfont icon-chat"></i> 发布信息
          </button>
        </template>
      </DynamicTabs>

      <p v-if="active === 0">
        <ItemCardList :items="cardItems" @goDetails="goDetails" />
      </p>
      <p v-if="active === 1">
        <ItemCardList :items="cardItems" @goDetails="goDetails" />
      </p>
    </div>

    <!-- 分页控件 -->
    <div class="wrap-pagination">
      <div class="pagination">
        <el-pagination @current-change="handlePageChange" :current-page="params.pageNum" :page-size="params.pageSize"
          :total="total" layout="prev, pager, next" background></el-pagination>
      </div>
    </div>

    <MyFoots />
  </div>
</template>

<script>
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue';
import DynamicTabs from '@/components/parkNews/DynamicTabs.vue';
import ItemCardList from '@/components/home/ItemCardList.vue';
import { communicationInfo } from '@/api/job/home';

export default {
  components: {
    MyHeader,
    MyFoots,
    DynamicTabs,
    ItemCardList,
  },
  data() {
    return {
      active: 0,
      cardItems: [],
      params: {
        pageNum: 1, // 当前页码
        pageSize: 6, // 每页显示的记录数
        type:"出售",
      },
      total: 0, // 总记录数
      loading: false, // 加载状态
    };
  },
  methods: {
    // 处理分页变化
    handlePageChange(page) {
      this.params.pageNum = page;
      this.fetchData(); // 页码变化时重新获取数据
    },

    // 处理标签切换
    handleTabChange(index) {
      this.active = index;
      if(index === 1){
        this.params.type = "求购"
        this.params.pageNum = 1; 
        this.fetchData(); 
      }else{
        this.params.type = "出售"
        this.params.pageNum = 1; 
        this.fetchData(); 
      }
     
    },

    // 点击发布信息
    handlePublish() {
      this.$router.push({
        path: '/postInfo',
      });
    },

    // 获取数据的方法
    async fetchData() {
      try {
        this.loading = true; // 开始加载
        const res = await communicationInfo(this.params);
        this.cardItems = res.rows.map(row => ({
          image: row.image,
          price: `${row.price}万`,
          title: row.title,
          date: row.publishTime,
          id:row.id,
        }));
        this.total = res.total; // 更新总数
      } catch (error) {
        this.$message.error('数据加载失败，请稍后重试');
        console.error('Error fetching data:', error);
      } finally {
        this.loading = false; // 加载完成
      }
    },

    // 跳转到详情页
    goDetails(id) {
      this.$router.push({
        path: '/detailsInfo',
        query: { id }, // 使用 query 传递参数更规范
      });
    },
  },
  mounted() {
    this.fetchData(); // 组件挂载时加载初始数据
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
  height: 200px;
}
.card-container{
  width:800px;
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

.publish-button {
  display: flex;
  align-items: center;
  background-color: #007bff;
  color: #fff;
  border: none;
  border-radius: 4px;
  padding: 8px 12px;
  font-size: 14px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.publish-button:hover {
  background-color: #0056b3;
}

.publish-button i {
  margin-right: 5px;
}
</style>
