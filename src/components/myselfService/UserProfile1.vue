<template>
  <div v-if="visible" class="modal-overlay" @click="closeModal">
    <div class="modal" @click.stop>
      <div class="modal-header">
        <button class="close-button" @click="closeModal">X</button>
      </div>
      <div class="modal-body">
        <div class="profile-header">
          <img :src="avatar" alt="avatar" class="avatar" />
          <div class="profile-info">
            <h2>{{ name }}</h2>
            <p class="age">{{ age }}岁</p>
          </div>
        </div>
        <div class="profile-details">
          <div><strong>最高学历：</strong>{{ education }}</div>
          <div><strong>期望薪资：</strong>{{ salary }}</div>
          <div><strong>求职岗位：</strong>{{ jobTitle }}</div>
          <div><strong>个人描述：</strong>{{ description }}</div>
        </div>
        <div class="contact">
          <p><strong>联系电话：</strong>{{ contact }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    name: String,
    age: Number,
    education: String,
    salary: String,
    jobTitle: String,
    description: String,
    contact: String,
    avatar: String,  // 头像路径
    visible: Boolean // 控制弹框的显示/隐藏
  },
  methods: {
    closeModal() {
      this.$emit('update:visible', false); // 触发事件，通知父组件关闭弹框
    }
  }
};
</script>

<style scoped>
/* 半透明背景 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5); 
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

/* 弹框样式 */
.modal {
  background-color: #fff;
  padding: 30px;
  width: 400px;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* 头像样式 */
.profile-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 20px;
}

.avatar {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  margin-bottom: 10px;
  object-fit: cover;
}

/* 用户信息 */
.profile-info h2 {
  margin: 0;
  font-size: 22px;
  font-weight: 600;
}

.profile-info .age {
  color: #888;
  font-size: 14px;
}

/* 个人信息显示 */
.profile-details div {
  margin: 10px 0;
  font-size: 16px;
  line-height: 20px;
}

.profile-details strong {
  font-weight: 600;
}

/* 联系方式样式 */
.contact {
  margin-top: 20px;
}

.contact p {
  font-size: 16px;
  font-weight: 600;
  color: #007bff;
  cursor: pointer;
}

/* 关闭按钮样式 */
.modal-header {
  width: 100%;
  text-align: right;
}

.close-button {
  background: none;
  border: none;
  font-size: 20px;
  color: #888;
  cursor: pointer;
}
</style>
