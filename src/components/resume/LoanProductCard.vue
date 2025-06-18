<template>
  <div class="loan-product-card">
    <!-- 左侧 Logo -->
    <div class="loan-product-card__logo-container">
      <img :src="logoUrl" alt="logo" class="loan-product-card__logo" />
    </div>

    <!-- 中间信息 -->
    <div class="loan-product-card__info-container">
      <!-- 标题和银行分行名称 -->
      <div class="loan-product-card__title-group">
        <h2 class="loan-product-card__title">{{ title }}</h2>
        <p class="loan-product-card__subtitle">{{ bankBranch }}</p>
      </div>

      <!-- 贷款额度、年化利率、担保方式、贷款期限 -->
      <div class="loan-product-card__detail-row">
        <div class="loan-product-card__detail-item">
          <span class="loan-product-card__detail-label">{{ loanAmountRangeLabel }}</span>
          <span class="loan-product-card__detail-value loan-product-card__highlight">
            {{ loanAmountRange }}
          </span>
        </div>
        <div class="loan-product-card__detail-item">
          <span class="loan-product-card__detail-label">{{ annualInterestRangeLabel }}</span>
          <span class="loan-product-card__detail-value loan-product-card__highlight">
            {{ annualInterestRange }}
          </span>
        </div>
        <div class="loan-product-card__detail-item">
          <span class="loan-product-card__detail-label">{{ guaranteeTypeLabel }}</span>
          <span class="loan-product-card__detail-value loan-product-card__highlight">
            {{ guaranteeType }}
          </span>
        </div>
        <div class="loan-product-card__detail-item">
          <span class="loan-product-card__detail-label">{{ loanTermLabel }}</span>
          <span class="loan-product-card__detail-value loan-product-card__highlight">
            {{ loanTerm }}
          </span>
        </div>
      </div>
    </div>

    <!-- 右侧按钮 -->
    <div class="loan-product-card__action-container">
      <button class="loan-product-card__consult-btn" @click="handleConsultClick">
        {{ consultButtonText }}
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: "LoanProductCard",
  props: {
    // 内容
    title: { type: String, required: true },
    bankBranch: { type: String, required: true },
    logoUrl: { type: String, required: true },

    // 字段数据
    loanAmountRange: { type: String, required: true },
    annualInterestRange: { type: String, required: true },
    guaranteeType: { type: String, required: true },
    loanTerm: { type: String, required: true },

    // 字段标签文案
    loanAmountRangeLabel: { type: String, required: true },
    annualInterestRangeLabel: { type: String, required: true },
    guaranteeTypeLabel: { type: String, required: true },
    loanTermLabel: { type: String, required: true },

    // 按钮文案
    consultButtonText: { type: String, required: true },
    id: { type: String, required: true },
    tenantId: { type: String, required: true },
  },
  methods: {
    handleConsultClick() {
      this.$router.push(`/companyService/productInquire/${this.id}/${this.tenantId}`);
    },
  },
};
</script>

<style scoped>
/* 最外层容器，横向布局 */
.loan-product-card {
  display: flex;
  align-items: center;
  /* 让卡片有点阴影、圆角、以及适度留白 */
  background-color: #fff;
  padding: 20px 24px;
  min-width: 800px; 
  box-sizing: border-box;
  font-family: sans-serif;
}

/* 左侧 Logo 区 */
.loan-product-card__logo-container {
  margin-right: 20px; 
}
.loan-product-card__logo {
  width: 64px; 
  height: 64px;
  object-fit: contain;
  border-radius: 4px; /* 如果 logo 是方形，可以留个小圆角；如果是圆形就不需要了 */
}

/* 中间信息区 */
.loan-product-card__info-container {
  flex: 1; /* 占据剩余空间 */
  display: flex;
  flex-direction: column;
  justify-content: center;
}

/* 标题、银行分行 */
.loan-product-card__title-group {
  margin-bottom: 12px;
}
.loan-product-card__title {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
}
.loan-product-card__subtitle {
  margin: 4px 0 0 0;
  color: #666;
  font-size: 14px;
}

/* 详细字段：贷款额度、利率 等 */
.loan-product-card__detail-row {
  display: flex;
  /* 让它们等分排列，也可用 gap 来分隔 */
  justify-content: flex-start;
  flex-wrap: wrap; /* 超过某些宽度时可自动换行 */
}
.loan-product-card__detail-item {
  display: flex;
  flex-direction: column; 
  margin-right: 40px; /* 控制每个字段的间距 */
  margin-bottom: 8px; /* 换行后也有些间隙 */
}
.loan-product-card__detail-label {
  font-size: 14px;
  color: #999;
  margin-bottom: 4px;
}
.loan-product-card__detail-value {
  font-size: 16px;
  color: #333;
}
.loan-product-card__highlight {
  color: #1677ff; /* 给数值一点主色强调 */
  font-weight: 500;
}

/* 右侧按钮区 */
.loan-product-card__action-container {
  margin-left: auto; /* push 按钮到最右 */
}
.loan-product-card__consult-btn {
  border: none;
  background-color: #1677ff;
  color: #fff;
  padding: 8px 16px;
  font-size: 14px;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s;
}
.loan-product-card__consult-btn:hover {
  background-color: #005ce6;
}
</style>
