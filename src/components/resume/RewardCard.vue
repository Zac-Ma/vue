<template>
  <div class="reward-card">
    <!-- 标题部分 -->
    <div class="card-header">
      <p class="title">{{ title }}</p>
      <div class="deadline">
        {{ deadlineLabel }}
        <span class="date">{{ deadline }}</span>
      </div>
    </div>

    <!-- 悬赏金额和按钮 -->
    <div class="reward-info">
      <div class="amount value">
        {{ rewardLabel }}¥ {{ rewardAmount }}
      </div>
      <el-button
        type="primary"
        size="small"
        class="consult-button"
        @click="handleConsult"
      >
        {{ buttonText }}
      </el-button>
    </div>
  </div>
</template>

<script>
export default {
  name: "RewardCard",
  props: {
    title: {
      type: String,
      required: true, // 项目标题
    },
    deadlineLabel: {
      type: String,
      required: true, // 截止日期标签，例如 "截止日期："
    },
    deadline: {
      type: String,
      required: true, // 截止日期，例如 "2025-12-31"
    },
    rewardLabel: {
      type: String,
      required: true, // 悬赏金额标签，例如 "悬赏金额："
    },
    rewardAmount: {
      type: String,
      required: true, // 悬赏金额，例如 "1200万"
    },
    buttonText: {
      type: String,
      required: true, // 按钮文字，例如 "合作咨询"
    },
  },
  methods: {
    handleConsult() {
      // 按钮点击事件
      this.$emit("consult");
    },
  },
};
</script>

<style scoped>
.reward-card {
  width: 800px;
  background-color: #fff;
  padding: 20px;
  font-family: Arial, sans-serif;
}

/* 标题部分 */
.card-header {
  margin-bottom: 16px;
}

.title {
  font-size: 24px;
  color: #333;
  margin-bottom: 8px;
}

.deadline {
  font-size: 14px;
  color: #888;
}

.date {
  background-color: #fff7e6;
  padding: 2px 8px;
  border-radius: 4px;
  color: #fa8c16;
}

/* 悬赏金额部分 */
.reward-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  background-color: #f6f8fc;
  border-radius: 8px;
}

.amount {
  font-size: 24px;
  margin-left: 20px;

}

.value {
  color: #007aff;
}

/* 合作咨询按钮 */
.consult-button {
  font-size: 14px;
}
</style>
