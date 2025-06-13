<template>
  <el-card class="profile-card">
    <!-- 内容区域 -->
    <div class="profile-container">
      <!-- 职位信息模块 -->
      <div class="job-info">
        <p><span class="label">求职岗位：</span>{{ position }}</p>
        <p><span class="label">求职类型：</span>{{ jobType }}</p>
        <p><span class="label">最高学历：</span>{{ education }}</p>
        <p><span class="label">期望薪资：</span>{{ salary }}</p>
      </div>

      <!-- 分割线 -->
      <el-divider direction="vertical" class="vertical-divider"></el-divider>

      <!-- 个人简介模块 -->
      <div class="personal-intro">
        <p class="intro-label">个人简介：</p>
        <p class="intro-content">{{ intro }}</p>
      </div>
    </div>

    <!-- 底部按钮 -->
    <div class="tab-buttons">
      <el-button
        :type="activeTab === 'basicInfo' ? 'primary' : 'default'"
        @click="switchTab('basicInfo')"
        style="border-right: 0;
        border-top-right-radius: 0;
        border-bottom-right-radius: 0;"
      >
        基础信息
      </el-button>
      <el-button
        :type="activeTab === 'companyManagement' ? 'primary' : 'default'"
        @click="switchTab('companyManagement')"
        style="margin-left: 0;
        border-left: 0;
        border-top-left-radius: 0;
        border-bottom-left-radius: 0;
        
        "
      >
        企业管理
      </el-button>
    </div>
  </el-card>
</template>

<script>
export default {
  name: "ProfileCard",
  props: {
    position: {
      type: String,
      default: "职位未填写",
    },
    jobType: {
      type: String,
      default: "未知",
    },
    education: {
      type: String,
      default: "未知",
    },
    salary: {
      type: String,
      default: "未知",
    },
    intro: {
      type: String,
      default: "暂无简介",
    },
  },
  data() {
    return {
      activeTab: "basicInfo", // 当前激活的菜单标签
    };
  },
  methods: {
    switchTab(tab) {
      this.activeTab = tab; // 切换激活的标签
      this.$emit("switchTab", tab); // 向父组件传递事件
    },
  },
};
</script>

<style scoped>

.profile-card {
  position: relative;
  width: 800px;
  padding: 20px 20px 20px; 
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
  overflow: visible; 
  margin:0 auto 30px;
}


.profile-container {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 20px; 
}

.job-info {
  flex: 1;
}
.job-info p{
  line-height: 26px;
}

.personal-intro {
  flex: 2;
}

.label {
  color: #aaa;
  font-size: 14px;
}

.intro-label {
  color: #aaa;
  margin-bottom: 14px;
}
p{font-size: 14px;}

.intro-content {
  font-size: 14px;
  line-height: 1.6;
  text-align: justify;
}

/* 分割线 */
.vertical-divider {
  height: auto;
  margin: 0 20px;
}


.tab-buttons {
  position: absolute;
  bottom: -20px; 
  left: 50%;
  transform: translateX(-50%);
  display: flex;
}

.el-button {
  border-radius: 6px;
  width: 120px;
}
</style>
