<template>
  <div class="job-description-container">
    <!-- 工作内容 -->
    <div class="section">
      <div class="section-title">工作内容：</div>
      <ul class="content-list">
        <li v-for="(content, index) in jobContents" :key="index">
          {{ index+1 }}、{{ content }}
        </li>
      </ul>
    </div>

    <!-- 任职要求 -->
    <div class="section">
      <div class="section-title">任职要求：</div>
      <ul class="content-list">
        <li v-for="(requirement, index) in jobRequirements" :key="index">
         {{ index+1 }} 、{{ requirement }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  name: "JobDescription",
  props: {
    jobContents: {
      type: Array,
      default: () => [],
    },
    jobRequirements: {
      type: Array,
      default: () => [],
    },
  },
};
</script>

<style scoped>
.job-description-container {
  padding: 20px;
  background: white;
}

.section {
  margin-bottom: 20px;
}

.section-title {
  font-size: 18px;
  color: #333;
  margin-bottom: 10px;
}

.content-list {
  padding-left: 0;
}

.content-list li {
  font-size: 16px;
  line-height: 1.8;
  color: #555;
  margin-bottom: 8px; 
  
}
</style>
