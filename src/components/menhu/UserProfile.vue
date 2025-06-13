<template>
  <div class="profile-card">
    <div class="profile-header">
      <!-- 如果 avatar 为空，则显示默认头像 -->
      <el-avatar :src="avatar || defaultAvatar" size="large" />
      <div class="profile-info">
        <h3>{{ name }}</h3>
        <el-tag>{{ age }}岁</el-tag>
        <el-tag>{{ highestDegree }}</el-tag>
        <el-tag>{{ expectedSalary }}</el-tag>
        <el-tag>{{ jobPosition }}</el-tag>
      </div>
    </div>

    <div class="profile-description">
      <p>{{ description }}</p>
    </div>

    <div class="contact-info">
      <el-button type="primary" @click="callContact">联系电话: {{ phone }}</el-button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'UserProfile',  // 新的组件名称
  props: {
    // 接收父组件传入的 id
    userId: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      avatar: '',  // 假设头像路径为空，实际应用中可以从 API 或其他地方获取
      defaultAvatar: 'https://via.placeholder.com/150', // 默认头像链接
      name: '刘欣',
      age: 24,
      highestDegree: '高中/技术校',
      expectedSalary: '3500-5000元/月',
      jobPosition: '机床研究员/机床操作员',
      description:
        '作为一名拥有超过两年数控机床操作经验的机床操作工程师，我精通CAD/CAM软件，能够高效地进行编程和加工。我对机械图纸有着深刻的理解，能够准确地按照图纸要求完成复杂的设计方案。',
      phone: '13988763291',
    };
  },
  methods: {
    // 使用传入的 userId 做一些操作（例如请求用户数据）
    callContact() {
      window.location.href = `tel:${this.phone}`;
    },
  },
  mounted() {
    // 假设你可以使用传入的 id 获取用户数据
    console.log('Received User ID:', this.userId);
    // 示例：你可以根据这个 ID 发起请求来加载数据
    // fetchUserData(this.userId);
  },
};
</script>

<style scoped>
.profile-card {
  max-width: 500px;
  margin: 20px auto;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 10px;
  background-color: #fff;
}

.profile-header {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

.profile-info {
  margin-left: 20px;
}

.profile-description {
  margin-bottom: 20px;
  font-size: 14px;
  color: #555;
}

.contact-info {
  text-align: center;
}
</style>
