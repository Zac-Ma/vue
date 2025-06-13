<template>
  <div class="job-detail-header">
    <!-- Job Title and Salary -->
    <div class="header-top">
      <div class="job-title">{{ job.title }}</div>
      <div class="job-salary">{{ job.salaryLow }} - {{ job.salaryHigh }}</div>
    </div>

    <!-- Job Metadata -->
    <div class="header-meta">
      <span>发布日期：{{ formatDate(job.publishDate) }}</span>
      <span>学历要求：{{ job.education }}</span>
      <span>岗位联系人：{{ job.contactPerson }}</span>
      <span>联系电话：{{ maskPhone(job.contactPhone) }}</span>
    </div>

   
    <div class="job-tags">
      <el-tag
      :type="getTagType(job.tags)" 
      effect="plain" 
    >
      {{ job.tags }} 
    </el-tag>
    </div>
  </div>
</template>

<script>
export default {
  name: "JobDetailHeader",
  props: {
    job: {
      type: Object,
      required: true,
    },
  },
  methods: {
    formatDate(dateString) {
      // Format the date (e.g., "2024/12/03")
      const date = new Date(dateString);
      return `${date.getFullYear()}/${(date.getMonth() + 1).toString().padStart(2, "0")}/${date
        .getDate()
        .toString()
        .padStart(2, "0")}`;
    },
    maskPhone(phone) {
      const numberBeforeSlash = phone.split('/')[0];
      return numberBeforeSlash.replace(/(\d{3})\d{4}(\d{4})/, "$1****$2"); 
    },
    getTagType(tag) {
      switch (tag) {
        case "全职":
          return "primary"; 
        case "兼职":
          return "warning";
        case "短工":
          return "success"; 
        default:
          return ""; 
      }
    }
  },
};
</script>

<style scoped>
.job-detail-header {
  padding: 20px;
  font-family: "Arial", sans-serif;
}

.header-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.job-title {
  font-size: 20px;
  color: #333;
}

.job-salary {
  font-size: 20px;
  color: #ff7f00; 
}

.header-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  font-size: 14px;
  color: #666;
  margin-bottom: 15px;
}

.header-meta span {
  white-space: nowrap; 
}

.job-tags {
  display: flex;
  gap: 10px;
}

.tag {
  display: inline-block;
  padding: 5px 10px;
  font-size: 12px;
  border-radius: 4px;
  color: white;
  margin-right: 5px;
  text-align: center;
}
/* Blue for 全职 */
.fulltime {
  background-color: #007bff;
}

/* Yellow for 兼职 */
.parttime {
  background-color: #ffc107;
}

/* Green for 短工 */
.shortterm {
  background-color: #28a745;
}
</style>
