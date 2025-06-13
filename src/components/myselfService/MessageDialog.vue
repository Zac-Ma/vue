<template>
  <div v-if="visible" class="dialog-overlay">
    <div class="dialog">
      <p class="dialog-title">留言信息</p>
      <div class="message-list">
        <div v-for="(message, index) in messages" :key="index" class="message-item">
          <div class="message-header">
            <div class="message-info">
              <strong>{{ message.name }}</strong> | {{ message.phone }}
            </div>
            <div class="message-date">
              {{ message.date }}
            </div>
          </div>
          <div class="message-content">{{ message.message }}</div>
        </div>
      </div>
      <button @click="closeDialog" class="close-btn">关闭</button>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    messages: {
      type: Array,
      required: true
    },
    visible: {
      type: Boolean,
      required: true
    }
  },
  methods: {
    closeDialog() {
      this.$emit('close');
    }
  }
};
</script>

<style scoped>
.dialog-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.dialog {
  background-color: white;
  padding: 20px;
  border-radius: 2px;
  width: 60%;
  max-width: 600px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.dialog-title {
  font-size: 18px;
  color: black;
  text-align: left;
  margin-bottom: 20px;
}

.message-list {
  margin: 0;
  padding: 0;
  max-height: 300px;
  overflow-y: auto;
}

.message-item {
  margin-bottom: 15px;
  padding: 15px;
  border-radius: 5px;
  background-color: #f9f9f9;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.message-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.message-info {
  font-size: 16px;
  font-weight: bold;
  color: #333;
}

.message-date {
  font-size: 12px;
  color: #aaa;
}

.message-content {
  font-size: 14px;
  color: #666;
  margin: 10px 0;
  line-height: 1.5;
}

.close-btn {
  display: block;
  width: 150px;
  padding: 12px;
  background-color: #409EFF;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  margin-top: 20px;
  font-size: 16px;
  margin-left: auto;
  margin-right: auto;
}

.close-btn:hover {
  background-color: #66b1ff;
}
</style>
