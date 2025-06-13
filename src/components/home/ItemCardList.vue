<template>
  <div class="card-container">
    <div
      v-for="(item, index) in items"
      :key="index"
      class="card"
      @click = "goDetails(item.id)"
    >
      <!-- 蓝色长方形 -->
      <span class="rectangle"></span>

      <!-- 图片 -->
       <img :src="item.image.split(',')[0]" :alt="item.title" class="card-image" />




      <!-- 价格 -->
      <div class="card-price">
        ¥ {{ item.price }}
      </div>

      <!-- 标题 -->
      <div class="card-title">{{ item.title }}</div>

      <!-- 时间 -->
      <div class="card-date">{{ item.date }}</div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ItemCardList",
  props: {
    items: {
      type: Array,
      required: true, // 必须传递一个数组
    },
  },
  methods: {
    goDetails(data) {
      this.$emit("goDetails", data); 
    }
  }

};
</script>

<style scoped>

.card-container {
  margin-top:20px;
  display: grid;
  grid-template-columns: repeat(3, 1fr); 
  gap: 20px; 
}


.card {
  position: relative; 
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0px 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
  transition: transform 0.3s, box-shadow 0.3s;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0px 4px 16px rgba(0, 0, 0, 0.15);
}


.rectangle {
  position: absolute;
  top: 222px; 
  left: 0; 
  width: 6px; 
  height: 10px; 
  background-color: #007bff;
}


.card-image {
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: 8px;
}


.card-price {
  margin-top: 15px;
  font-size: 20px;
  color: #007bff;
  text-align: left;
  width: 100%;
}


.card-title {
  margin-top: 10px;
  font-size: 16px;
  color: #333;
  text-align: center;
  position: relative;
  text-align: left;
  width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}


.card-date {
  margin-top: 8px;
  font-size: 14px;
  color: #999;
  text-align: left;
  width: 100%;
}


@media (max-width: 768px) {
  .card-container {
    grid-template-columns: repeat(2, 1fr); /* 每行两列 */
  }
}
@media (max-width: 480px) {
  .card-container {
    grid-template-columns: repeat(1, 1fr); /* 每行一列 */
  }
}
</style>
