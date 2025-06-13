<template>
  <div class="activity-card" @click="handleCardClick">
    <img :src="activity.image" alt="活动图片" class="activity-image" />
    <div class="activity-info">
      <h3 class="activity-title">{{ activity.title }}</h3>
      <div class="activity-tags">
        <span v-for="(tag, index) in activity.tags" :key="index" class="activity-tag">
          {{ tag }}
        </span>
      </div>
      <p class="activity-details">
        活动时间：{{ activity.date }} 报名截止：{{ activity.deadline }}
      </p>
      <p class="activity-location">活动地点：{{ activity.location }}</p>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    activity: {
      type: Object,
      required: true
    }
  },
  methods: {
    handleCardClick() {
      if (this.activity.id == "1") {
        this.$router.push(`/hiringActivity`);
      } else {
        console.log('该活动不可跳转');
      }
    }
  }
};
</script>


<style scoped>
.activity-card {
  display: flex;
  background-color: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 16px;
  cursor: pointer;
}

.activity-image {
  width: 150px;
  object-fit: cover;
}

.activity-info {
  padding: 12px;
  flex: 1;
}

.activity-title {
  font-size: 16px;
  margin-bottom: 8px;
}

.activity-tags {
  margin-bottom: 8px;
}

.activity-tag {
  display: inline-block;
  background-color: #f7e3cd;
  color: #FF9B26;
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 4px;
  margin-right: 8px;
}

.activity-details,
.activity-location {
  font-size: 14px;
  color: #666;
  white-space: nowrap; /* 禁止换行 */
  overflow: hidden; /* 超出部分隐藏 */
  text-overflow: ellipsis; /* 超出部分显示省略号 */
}
</style>
