<template>
  <div class="job-card" @click="$emit('navigate', job.jobId,job.companyName,job.title)">
    <!-- 蓝色小方块 -->
    <div class="blue-square"></div>
    <!-- 左侧内容 -->
    <div class="job-left">
      <div class="job-header">
        <div class="job-title">{{ job.title }}</div>
        <div class="job-tags">
          <span class="job-tag" v-if="job.jobType">{{ job.jobType }}</span>
          <!-- <span class="job-tag" v-for="(welfare, index) in job.jobWelfare" :key="index">{{ welfare }}</span> -->
           <span 
           class="job-tag" 
           v-for="(welfare, index) in job.jobWelfare" 
           :key="index" 
           v-if="welfare !== '无'"
           >
           {{ welfare }}
          </span>

        </div>
      </div>
      <div class="job-meta">
        <span class="job-publish-date">发布时间：{{ job.createTime }}</span>
      </div>
    </div>
    <!-- 右侧内容 -->
    <div class="job-right">
      <div class="job-salary">{{ job.salaryLow }} - {{ job.salaryHigh }}元/月</div>
      <button class="apply-button" @click.stop="handleApply(job.jobId,job.companyName,job.title)">{{ buttonText }}</button>
      <div class="job-company">{{ job.companyName }}</div>
    </div>
  </div>
</template>

<script>
export default {
  name: "JobCard",
  props: {
    job: {
      type: Object,
      required: true,
    },
    buttonText: {
      type: String,
      required: true,
      default: "立即应聘",
    },
  },
  methods: {
    handleApply(id,companyName,jobTitle) {
      this.$emit("apply", id,companyName,jobTitle);
    },
  },
};
</script>

<style scoped>
/* 卡片整体样式 */
.job-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  max-width: 800px;
  margin: 0 auto 10px auto;
  padding: 20px 24px;
  background-color: #fff;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  position: relative;
  cursor: pointer;
  transition: box-shadow 0.3s ease, transform 0.3s ease;
}

.job-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transform: translateY(-2px);
}

/* 蓝色小方块 */
.blue-square {
position: absolute;
    left: 0;
    top: 28px;
    bottom: 10px;
    width: 5px;
    height: 10px;
    background-color: #409EFF;
}

/* 左侧内容 */
.job-left {
  flex: 1;
  margin-right: 20px;
}

.job-header {
  margin-bottom: 12px;
}

.job-title {
  font-size: 16px;
  font-weight: bold;
  color: #333;
  margin-bottom: 8px;
}

.job-tags {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.job-tag {
  font-size: 12px;
  padding: 4px 10px;
  color: #409eff;
  background-color: #eaf4ff;
  border-radius: 16px;
}

/* 元数据样式 */
.job-meta {
  font-size: 14px;
  color: #666;
}

/* 右侧内容 */
.job-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  text-align: right;
  position: relative;
}

.job-salary {
  font-size: 16px;
  color: #333;
  transform: translateX(-150px); /* 左移 50px */
}

.job-company {
  font-size: 12px;
  color: #999;
 
  transform: translateX(-150px); /* 左移 50px */
}

/* 按钮样式 */
.apply-button {
  padding: 8px 16px;
  font-size: 12px;
  color: #fff;
  background-color: #46a6ff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 8px;
}


.apply-button:hover {
  background-color: #46a6ff;
  transform: translateY(-2px);
}
</style>
