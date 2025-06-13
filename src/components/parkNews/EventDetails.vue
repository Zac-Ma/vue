<template>
  <div class="event-details">
    <!-- 活动对象 -->
    <section class="event-section">
      <h2><span class="square"></span>活动对象</h2>
      <p>{{ eventData.object }}</p>
    </section>

    <!-- 活动介绍 -->
    <section class="event-section">
      <h2><span class="square"></span>活动介绍</h2>
      <p>{{ eventData.introduce }}</p>
    </section>

    <!-- 注意事项 -->
    <section class="event-section">
      <h2><span class="square"></span>注意事项</h2>
      <ul>
        <li>
          {{ eventData.precautions }}
        </li>
      </ul>
    </section>

    <!-- 立即报名按钮 -->
    <button class="register-button" @click="handleRegister">
      立即报名
    </button>
  </div>
</template>

<script>
export default {
  name: "EventDetails",
  props: {
    eventData: {
      type: Object,
      required: true,
      default: () => ({
        object: "",
        introduce: "",
        precautions: "",
      }),
    },
  },
  methods: {
    handleRegister() {
      this.$emit("register");
    },
  },
};
</script>

<style scoped>
/* 整体布局 */
.event-details {
  font-family: Arial, sans-serif;
  color: #333;
  max-width: 800px;
  margin: 40px auto;
  background-color: #fff;
}

/* 每个部分 */
.event-section {
  margin-bottom: 30px;
}

.event-section h2 {
  font-size: 18px;
  color: #333;
  display: flex;
  align-items: center; /* 垂直居中对齐 */
  margin-bottom: 10px;
}

.event-section h2 .square {
  width: 8px; 
  height: 8px; 
  background-color: #007bff; 
  margin-right: 20px; 
  
}

.event-section p,
.event-section ul {
  font-size: 16px;
  line-height: 1.8;
  color: #555;
}

/* 列表样式 */
.event-section ul {
  list-style-type: none; /* 移除列表符号 */
  padding-left: 0;
}

.event-section ul li {
  margin-bottom: 10px;
  padding-left: 0; /* 取消缩进 */
}

/* 报名按钮 */
.register-button {
  display: block;
  width: 200px;
  padding: 12px;
  font-size: 18px;
  color: #fff;
  background-color: #007bff;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  text-align: center;
  transition: background-color 0.3s ease;
  margin:10px auto
}

.register-button:hover {
  background-color: #007bff;
}
</style>
