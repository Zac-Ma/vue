<template>
  <div class="event-card-list">
    <div
      class="event-card"
      v-for="(event, index) in events"
      :key="index"
      @click="handleDetails(event)"
    >
      <!-- 图片部分 -->
      <div class="event-image">
        <div v-if="!event.image" class="no-image">暂无图片</div>
        <img v-else :src="event.image" alt="活动图片" @error="onImgError" />
      </div>

      <!-- 右侧内容 -->
      <div class="event-content">
        <div class="event-header">
          <h3 class="event-title">{{ event.title }}</h3>
          <div class="event-tags">
            <span
              v-for="(tag, tagIndex) in event.tags"
              :key="tagIndex"
              class="event-tag"
            >
              {{ tag }}
            </span>
          </div>
        </div>
        <div class="event-info">
          <p v-if="event.date && type === 'event'">活动时间：{{ event.date }}</p>
          <p v-if="event.date && type === 'task'">活动截止时间：{{ event.date }}</p>
        
          <p class="event-location" v-if="event.introduction && type === 'task'">活动介绍：{{ event.introduction }}</p>
          <p v-if="event.deadline">报名截止：{{ event.deadline }}</p>
          <p v-if="event.endDate">活动截止时间：{{ event.endDate }}</p>
          <p v-if="event.intro">活动介绍：{{ event.intro }}</p>
          <p v-if="event.remark">备注：{{ event.remark }}</p>
          <div class="event-location-action">
            <p class="event-location" v-if="event.location">活动地点：{{ event.location }}</p>

            <p class="event-location" v-if="event.remarks && type === 'task'">备注：{{ event.remarks }}</p>
            <el-button
              v-if="type === 'event'"
              type="primary"
              size="small"
              @click.stop="handleRegister(event)"
              class="event-register-button"
            >
              立刻报名
            </el-button>
            <el-button
              v-if="type === 'task'"
              type="primary"
              size="small"
              @click.stop="handleComplete(event)"
              class="event-register-button"
            >
              完成
            </el-button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "EventCardList",
  props: {
    events: {
      type: Array,
      required: true, // 活动数据列表
    },
    type: {
      type: String,
      default: "event" // 新增类型
    },
  },
  methods: {
    handleRegister(event) {
      this.$emit("register", event); // 触发报名事件并传递当前活动数据
    },
    handleDetails(event) {
      this.$emit("details", event);
    },
    handleComplete(event) {
      this.$emit("complete", event);
    },
    onImgError(e) {
      e.target.style.display = 'none';
    }
  },
};
</script>

<style scoped>
.event-card-list {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: space-between;
  width: 800px;
}

.event-card {
  display: flex;
  width: 100%;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: transform 0.3s, box-shadow 0.3s;
  cursor: pointer;
}

.event-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
}

.event-image {
  width: 300px;
  height: 200px;
  position: relative;
  background: #f5f7fa;
  display: flex;
  align-items: center;
  justify-content: center;
}

.no-image {
  width: 100%;
  height: 100%;
  color: #bfbfbf;
  font-size: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f5f7fa;
  border-radius: 4px;
  text-align: center;
}

.event-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  border-radius: 4px;
}

.event-content {
  flex: 1;
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.event-header {
  margin-bottom: 10px;
}

.event-title {
  font-size: 18px;
  font-weight: bold;
  margin: 0 0 10px;
  color: #333;
}

.event-tags {
  display: flex;
  gap: 10px;
}

.event-tag {
  font-size: 12px;
  color: #fff;
  background: #ff9800;
  padding: 2px 8px;
  border-radius: 4px;
}

.event-info p {
  margin: 5px 0;
  font-size: 14px;
  color: #666;
}

.event-location-action {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 10px;
}

.event-location {
  flex: 1;
  font-size: 14px;
  color: #666;
  margin-right: 20px;
}

.event-register-button {
  flex-shrink: 0;
}
</style>
