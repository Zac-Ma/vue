<template>
  <div class="product-info">
   
    <h2 class="product-title">{{ title }}</h2>

    <!-- 售信息单独一行 -->
    <div class="sale-info">
      <span class="badge">{{ status }}</span>
    </div>

    <!-- 价格和发布时间 -->
    <div class="price-time-row">
      <span class="price">
        价格：
        <span class="negotiable">{{ price }}</span>
      </span>
      <span class="publish-time">
        发布时间：{{ publishTime }}
      </span>
    </div>

    <!-- 联系信息表格 -->
    <table class="contact-table">
      <tr>
        <td class="contact-label">联系人</td>
        <td class="contact-value">{{ contactName }}</td>
        <td class="contact-label">联系电话</td>
        <td class="contact-value">{{ contactPhone }}</td>
      </tr>
    </table>
  </div>
</template>

<script>
export default {
  name: "ProductInfo",
  props: {
    title: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      required: true,
    },
    price: {
      type: String,
      required: true,
    },
    publishTime: {
      type: String,
      required: true,
    },
    contactName: {
      type: String,
      required: true,
    },
    contactPhone: {
      type: String,
      required: true,
    },
  },
};
</script>

<style scoped>

.product-info {
  width:500px;
  font-family: Arial, sans-serif;
  color: #333;
  background-color: #fff;
}


.product-title {
  font-size: 22px;
  margin-bottom: 10px;
  line-height: 1.5;
  color: #333;
}


.sale-info {
  margin-bottom: 38px;
}

.badge {
  background-color: #ffe7c2;
  color: #f08c00;
  padding: 3px 8px;
  font-size: 12px;
  border-radius: 4px;
}


.price-time-row {
  display: flex;
  justify-content: space-between; 
  align-items: center;
  margin-bottom: 20px;
  font-size: 14px;
  color: #666;
}

.price {
  font-size: 16px;
  font-weight: bold;
  color: #333;
}

.negotiable {
  color: #0073ff;
  font-size:28px;
}

.publish-time {
  color: #aaa;
  font-size: 14px;
}


.contact-table {
  width: 100%;
  border-collapse: collapse; 
  margin-top: 10px;
}

.contact-table td {
  border: 1px solid #eaeaea; 
  padding: 10px;
  text-align: center;
  font-size: 14px;
}

.contact-label {
  background-color: #f5f5f5; 
  color: #666;
}

.contact-value {
  color: #333;
  background-color: #fff;
}
</style>
