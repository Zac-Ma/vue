<template>
  <div class="no-company-container">
    <div class="icon-container">
      <img src="@/assets/img/noCompany.png" alt="no-company-icon" class="no-company-icon" />
    </div>
    <div class="message-container">
      <p class="message-text">您暂未关联任何企业</p>
      <p class="sub-message">只有平台管理员或企业管理员才能将您与企业进行关联</p>
    </div>
  </div>
</template>

<script>
export default {
  name: "NoCompanyAssociated",
};
</script>

<style scoped>
.no-company-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 500px;
  width: 800px;
  background-color: #f9f9f9;
  margin: 0 auto;
}

.icon-container {
  margin-bottom: 20px;
}

.no-company-icon {
  width: 150px;
  height: auto;
}

.message-container {
  text-align: center;
  font-size: 16px;
}

.message-text {
  font-size: 18px;
  color: #333;
  margin-bottom: 10px;
}

.sub-message {
  font-size: 14px;
  color: #999;
}
</style>
