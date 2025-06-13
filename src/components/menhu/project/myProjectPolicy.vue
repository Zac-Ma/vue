
<template>
  
  <div class="policy-container"  v-loading="loading">
    <MyHeader/>
    <!-- 顶部背景部分 -->
    <div class="top-background"></div>

    <!-- 导航栏 -->
    <div class="nav-header">
      <div class="nav-tabs">
        <!-- 政策匹配 -->
        <span
          :class="['nav-tab', activeTab === 'match' ? 'active' : '']"
          @click="changeTab('match')"
        >
          匹配政策
        </span>
        <!-- 政务办理 -->
        <span
          :class="['nav-tab', activeTab === 'service' ? 'active' : '']"
          @click="goToBaidu"
        >
          政务办理
        </span>
      </div>
      <!-- 下拉框分类 -->
      <el-select
        v-model="selectedType"
        placeholder="不限类型"
        size="small"
        class="type-select"
        @change="handleFilterChange"
      >
        <el-option label="不限类型" value="" />
        <el-option label="企业" value="企业" />
        <el-option label="个人" value="个人" />
      </el-select>
    </div>

   

    <!-- 政策列表 -->
    <div class="policy-list" v-if="activeTab === 'match'">
      <div v-for="(item, index) in tableList" :key="index" class="policy-card">
        <!-- 左侧蓝色线条 -->
        <div class="left-blue-line"></div>
        <!-- 政策内容 -->
        <div class="policy-content" @click="goDetail(item.id,item.activityKey)">
          <div class="policy-header">
            <el-tag
             v-if="item.serviceObject" 
             :type="item.serviceObject === '企业' ? 'warning' : 'primary'"
              size="medium"
              class="policy-tag"
              >
              {{ item.serviceObject }}
            </el-tag>
            <span class="policy-title">{{ item.name }}</span>
          </div>
          <div class="policy-details">
            <span>牵头部门：{{ item.leading }}</span>
            <span>联系人：{{ item.contact }}</span>
            <span>资金范围：{{ item.foundRange }}</span>
            <span>有效期：{{ item.indate }}</span>
          </div>
        </div>
        <div class="policy-action">
          <el-button type="primary" size="small" @click="goClaim(item.id, item.activityKey, item.activityId)">立即申报</el-button>
        </div>

      </div>
    </div>

    <!-- 分页控件 -->
    <div class="wrap-pagination" v-if="!loading">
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

     <MyFoots/>
  </div>

    
</template>



<script>

import {
  listPolicyManage,
} from "@/api/policy/PolicyManage";
import myProjectPolicyDetail2 from '@/components/menhu/project/myProjectPolicyDetail2'
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue';

export default {
  components: {
        myProjectPolicyDetail2,
        MyHeader,
        MyFoots
    },

  data() {
    return {
      activeTab: "match", // 当前标签页
      selectedType: "", // 下拉框分类值
      tableList: [], // 当前页的数据
      total: 0, // 总记录数
      loading: true, // 加载状态
      queryParams: {
        pageNum: 1, // 当前页码
        pageSize: 10, // 每页显示条数
        creditCode: null, // 用户信用代码
        projectId: null, // 项目ID
        serviceObject: "", // 筛选条件（企业/个人）
      },
    };
  },
  created() {
    this.getList(); // 初始化时获取数据
  },
  methods: {
    //子组件调用 改变active
        changeActive(x) {
            this.active = x
        },
    // 改变页码时调用
    handlePageChange(page) {
      this.queryParams.pageNum = page; // 更新当前页码
      this.getList(); // 重新获取数据
    },

    // 改变筛选条件时调用
    handleFilterChange() {
      this.queryParams.pageNum = 1; // 筛选条件变化后从第一页开始
      this.queryParams.serviceObject = this.selectedType; // 更新筛选条件
      this.getList(); // 重新获取数据
    },

    // 获取政策列表
    getList() {
      this.loading = true;
      listPolicyManage(this.queryParams)
      .then((response) =>{
        this.tableList = response.rows; // 设置当前页数据
          this.total = response.total; // 设置总记录数
          this.loading = false; // 关闭加载状态
      })
       .catch((error) => {
          console.error("接口请求失败：", error);
          this.loading = false; // 确保加载状态关闭
        });
       
    },

    // 切换标签页
    changeTab(tab) {
      this.activeTab = tab;
    },

    // 跳转到外部链接
    goToBaidu() {
      window.location.href = "https://jaaf.jxzwfww.gov.cn/?webid=null&regionCode=360829400000&flag=gj";
    },
    // 跳转到详情页
    goDetail(row, activityKey) {
    this.$router.push(`/publicService/policyDetail?id=${row}&activityKey=${activityKey}`);
},



        //跳转到 立即申报
        goClaim(id, activityKey,activityId) {
          this.$router.push({
             path: "myProjectPolicyDetail2",
             query: {
              id: id,
              activityKey: activityKey,
              activityId :activityId,
            },
          });
        },
        
  }
}

</script>




<style scoped>
.policy-container {
  margin: 0 auto;
  width: 100%;
}

.top-background {
  background: url('../../../assets/img/match_policy.jpg') no-repeat center center;
  background-size: cover;
  height: 150px;
  width: 100%;
}

.nav-header {
  display: flex;
  width: 800px;
  justify-content: space-between;
  align-items: center;
  background: #fff;
  padding: 10px 20px;
  margin: -30px auto 0;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.nav-tabs {
  display: flex;
}

.nav-tab {
  font-size: 16px;
  color: #666;
  padding: 10px 15px;
  cursor: pointer;
  position: relative;
}

.nav-tab.active {
  color: #409EFF;
  font-weight: bold;
}

.nav-tab.active::after {
  content: '';
  position: absolute;
  bottom: -10px;
  left: 0;
  width: 100%;
  height: 4px;
  background-color: #409EFF;
  border-radius: 2px;
}

.policy-list {
  margin-top: 20px;
}

.policy-card {
  display: flex;
  width: 800px;
  align-items: center;
  background: #fff;
  padding: 15px;
  margin: 0 auto 15px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  position: relative;
}

.left-blue-line {
  position: absolute;
  left: 0;
  top: 20px;
  bottom: 10px;
  width: 5px;
  height: 10px;
  background-color: #409EFF;
  
}

.policy-content {
  flex: 1;
  padding-left: 15px;
  cursor: pointer;
}

.policy-header {
  display: flex;
  align-items: center;
}

.policy-title {
  font-size: 16px;
  font-weight: bold;
  color: #333;
  margin-left: 10px;
}

.policy-details{
    padding: 10px;
}

.policy-details span {
  display: inline-block;
  margin-right: 40px;
  font-size: 14px;
  color: #666;
}

.policy-action {
  margin-left: auto;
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