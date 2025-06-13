<template>
  <div class="timeline">
    <!-- 标题 -->
    <h2 class="timeline-title">{{ title }}</h2>

    <!-- 时间轴内容 -->
    <div class="timeline-content">
      <div
        v-for="(item, index) in timelineData"
        :key="index"
        class="timeline-item"
      >
        <!-- 圆形图标 -->
        <div
          class="timeline-icon"
          :class="{ active: item.active }"
        >
          <span v-if="item.active" class="checkmark">✔</span>
        </div>

        <!-- 时间轴横线 -->
        <div
          v-if="index < timelineData.length - 1"
          class="timeline-line"
          :class="{ active: item.active }"
        ></div>

        <!-- 时间内容 -->
        <div class="timeline-info">
          <p class="timeline-label">{{ item.label }}</p>
          <p class="timeline-date">{{ item.date }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Timeline",
  props: {
    title: {
      type: String,
      required: true,
      default: "时间轴标题",
    },
    timelineData: {
      type: Array,
      required: true,
      default: () => [
        {
          label: "申请时间",
          date: "2021-03-23",
          active: true,
        },
        {
          label: "授权时间",
          date: "2022-05-24",
          active: true,
        },
        {
          label: "预估到期",
          date: "2031-03-23",
          active: false,
        },
      ],
    },
  },
};
</script>

<style scoped>
.timeline {
  font-family: Arial, sans-serif;
  margin: 40px auto;
  text-align: center;
}

.timeline-title {
  font-size: 24px;
  color: #333;
  margin-bottom: 30px;
}

.timeline-content {
  display: flex;
  align-items: center;
  justify-content: center;
}

.timeline-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  width: 160px;
}

.timeline-icon {
  width: 24px;
  height: 24px;
  border: 2px solid #ddd;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;
  color: #007bff;
  font-size: 14px;
}

.timeline-icon.active {
  background-color: #007bff;
  border-color: #007bff;
  color: #fff;
}

.checkmark {
  font-size: 14px;
  font-weight: bold;
}

.timeline-line {
  width: 100%;
  height: 2px;
  background-color: #ddd;
  position: absolute;
  top: 12px;
  left: 50%;
  transform: translateX(-50%);
  z-index: -1;
}

.timeline-line.active {
  background-color: #007bff;
}

.timeline-info {
  margin-top: 10px;
}

.timeline-label {
  font-size: 12px;
  color: #999;
  margin: 0;
}

.timeline-date {
  font-size: 14px;
  color: #333;
  margin: 0;
  margin-top: 5px;
}
</style>
