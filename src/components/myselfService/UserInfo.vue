<template>
  <div class="user-info">
    <el-avatar class="user-avatar" :size="80" src="https://example.com/avatar.png">
      <i class="el-icon-user"></i>
    </el-avatar>
    <div class="user-details">
      <div class="user-name-row">
        <span class="user-name">{{ userName }}</span>
        <el-tag class="gender-tag" type="info">{{ gender }}</el-tag>
        <el-tag class="age-tag" type="info">{{ age }}岁</el-tag>
      </div>
      <p class="user-phone">{{ phone }}</p>
    </div>
  </div>
</template>

<script>
export default {
  name: "UserInfo",
  props: {
    userName: String,
    gender: String,
    age: Number,
    phone: String,
  },
};
</script>

<style scoped>
.user-info {
  display: flex;
  align-items: center;
}

.user-avatar {
  margin-right: 20px;
}

.user-details {
  flex: 1;
}

.user-name-row {
  display: flex;
  align-items: center;
  margin-bottom: 8px;
}

.user-name {
  font-size: 20px;
  font-weight: bold;
  color: #333;
  margin-right: 10px;
}

.gender-tag,
.age-tag {
  font-size: 12px;
  padding: 2px 6px;
}

.user-phone {
  font-size: 16px;
  color: #888;
}
</style>
