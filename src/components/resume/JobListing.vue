<template>
  <el-card class="job-listing" shadow="never" :class="{ 'odd-item': hasMargin }">
    <div class="content" @click="handleClick">
      <div class="left-content" >
        <div class="title-section" >
          <span class="blue-bar"></span>
          <div class="name-gender">
            <span class="name">{{ name }}</span>
            <!-- 性别图标 -->
            <img
              v-if="gender === '男'"
              src="../../assets/img/male.svg"
              alt="Male"
              class="gender-logo"
            />
            <img
              v-if="gender === '女'"
              src="../../assets/img/female.svg"
              alt="Female"
              class="gender-logo"
            />
          </div>
        </div>
        <div class="details">
          <p>最高学历：{{ education }} | 期望薪资：{{ salaryLow }} - {{ salaryHigh }}</p>
          <p>求职岗位：{{ position }}</p>
        </div>
      </div>
      <div class="right-content">
        <el-tag type="primary" class="age-tag" style="line-height: 14px;">{{ age }}岁</el-tag>
      </div>
    </div>
  </el-card>
</template>

<script>
export default {
  name: 'JobListing',
  props: {
    id:{},
    jobSeekerId:{},
    name: { },
    gender: {
      type: String,
    
    },
    age: {
     
    
    },
    education: {
     
     
    },
    salaryLow: {},
    salaryHigh: {},

    position: {
      type: String,
    },
    hasMargin:{
        type: Boolean,
        default: false,
    }
  },
  methods: {
    handleClick() {
      // 将 id 发送到父组件
      this.$emit('job-clicked', this.jobSeekerId);
      this.$emit('expert', this.id);
    }
  }
  
  
};
</script>

<style scoped>
.job-listing {
  display: flex;
  justify-content: space-between;
  align-items: center;
  /* padding: 12px; */
  border-radius: 8px;
  background-color: #fff;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: box-shadow 0.3s ease;
  width: 390px;
  display: inline-block;
  cursor: pointer;
}

.job-listing:hover {
  box-shadow: 0 8px 12px rgba(0, 0, 0, 0.15);
}

.content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.left-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.title-section {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
  position: relative;
}

.blue-bar {
  position: absolute;
  left: -20px;
  top: 0;
  bottom: 0;
  width: 5px;
  background-color: #409eff;
}

.name-gender {
  display: flex;
  align-items: center;
  margin-left: 12px; /* 让文字和blue-bar分开 */
}

.name {
  font-size: 16px;
  font-weight: bold;
  color: #333;
  margin-right: 8px; /* 给性别图标留空间 */
}

.gender-logo {
  width: 18px;
  height: 18px;
}

.details p {
  margin: 0;
  font-size: 14px;
  color: #666;
  line-height: 2;
}

.right-content {
  display: flex;
  align-items: center;
  margin-top: -60px;
}

.age-tag {
  font-size: 14px;
  padding: 6px 10px;
}
.odd-item{
    margin-right: 10px
}
</style>
