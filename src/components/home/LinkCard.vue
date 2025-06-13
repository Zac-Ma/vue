<template>
  <router-link :to="link" class="card">
    <div class="icon-container">
      <img :src="require('@/assets/img/chatbot.svg')" alt="图标" class="icon" />
    </div>
    <div class="label">{{ label }}</div>
  </router-link>
</template>

<script>
export default {
  name: "LinkCard",
  props: {
    icon: {
      type: String,
      required: true,
    },
    label: {
      type: String,
      required: true,
    },
    link: {
      type: String,
      required: true, 
    },
  },
};
</script>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100px;
  height: 100px;
  background-color: #f8f9fa;
  border-radius: 12px;
  text-decoration: none;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  text-align: center;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 12px rgba(0, 0, 0, 0.15);
}

.icon-container {
  width: 60px;
  height: 60px;
  background-color: #e9e7ff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 10px;
}

.icon {
  width: 50px;
  height: 50px;
}

.label {
  font-size: 14px;
  color: #333;
}
</style>