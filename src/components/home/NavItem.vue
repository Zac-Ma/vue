<template>
  <div class="nav-item" @click="navigate">
    <div class="icon-wrapper">
      <img :src="icon" :alt="title" class="nav-icon" />
    </div>
    <p class="nav-title">{{ title }}</p>
  </div>
</template>

<script>
export default {
  name: "NavItem",
  props: {
    title: {
      type: String,
      required: true,
    },
    icon: {
      type: String,
      required: true,
    },
    link: {
      type: String,
      required: true,
    },
  },
  methods: {
    navigate() {
      this.$emit("navigate", this.link); // 向父组件发送导航事件
    },
  },
};
</script>

<style scoped>
.nav-item {
  display: flex;
  flex-direction: row; 
  align-items: center; 
  cursor: pointer;
  text-align: left;
  background-color: #ffffff; 
  width: 200px; 
}

.icon-wrapper {
  width: 40px;
  height: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-right: 20px; 
}

.nav-icon {
  width: 70px; 
  height: 70px; 
}

.nav-title {
  font-size: 20px; 
  color: #333; 
  line-height: 1.5; 
  word-break: break-all; 
  white-space: normal; 
  display: inline-block; 
  width: 40px; 
  text-align: center; 
}
</style>
