<template>
  <el-button type="text" class="post-button" @click="handleClick">
    {{ buttonText }}
  </el-button>
</template>

<script>
export default {
  name: "PostJobButton",
  props: {
    buttonText: {
      type: String,
      default: "发布难题", 
    },
  },
  methods: {
    handleClick() {
      this.$emit("postIssue");
    },
  },
};
</script>

<style scoped>
.post-button {
  height: 36px;
  font-size: 14px;
  border: 1px solid #409eff;
  color: #409eff;
  background-color: white;
  padding: 0 20px;
  margin-left: 10px;
}
</style>
