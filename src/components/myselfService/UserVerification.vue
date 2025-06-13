<template>
  <div class="user-verification">
    <p class="verification-label">实名认证</p>
    <p class="verification-status">{{ realNameStatus }}</p>
    <el-link v-if="!isRealNameVerified" type="primary" @click="$emit('verify')">实名认证</el-link>
  </div>
</template>

<script>
export default {
  name: "UserVerification",
  props: {
    realNameStatus: String,
    isRealNameVerified: Boolean,
  },
};
</script>

<style scoped>
.user-verification {
  text-align: center;
  flex: 1;
}

.user-verification p, el-link{
  line-height: 2.2
}

.verification-label {
  font-size: 14px;
  color: #888;
}

.verification-status {
  font-size: 18px;
  font-weight: bold;
  color: #333;
  margin-bottom: 5px;
}
</style>
