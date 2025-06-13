<template>
  <div class="card-list" >
    <div
      class="card-item"
      v-for="(item, index) in items"
      :key="index"
      @click="handleCardClick(item.id)"
    >
      <!-- 图片部分 -->
      <img :src="item.image" alt="图片" class="card-image" />

      <!-- 描述部分 -->
      <div class="card-content">
        <div class="card-title">{{ item.title }}</div>
        <div class="card-info">
          <span class="card-date">{{ item.publishTime }}</span>
          <div class="card-likes">
            <!-- 使用 Base64 点赞图标 -->
            <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iI2ZmOTgwMCIgdmlld0JveD0iMCAwIDM1MCAzNTAiPjxwYXRoIGQ9Ik0xNzUuNiAxMi40aC0xLjZsLTUgMjMuNmgtMjhsLTEyLjMtNTcuOXYtLjJsLS43LTMuM2gtMS42Yy0xMi45IDAtMjYuMyA3LjgtMzEuMyAxOS41TDggMjE2LjZjLTUuNyAxNC40LjcgMzAuOCAxNS4xIDM2LjVsMTU2IDU5YzEyLjEgNC41IDI1LjcgMS41IDM0LjctNy42IDkuNC0xMC4xIDEyLjktMjUuOSAyLjMtMzguOWwtMzMuNC00NS40Yy0yLjUtMy40LTIuMS04LjIgMS4zLTExLjFsNTktNTMuN2MyOS4yLTI2LjQgMjIuMy03My4zLTI2LjMtNzMuM3oiIC8+PC9zdmc+" alt="点赞图标" class="like-icon" />
            <span>{{ item.favorCount }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "CardList",
  props: {
    items: {
      type: Array,
      required: true, // 动态传递的卡片数据
    },
  },
  methods: {
    handleCardClick(id) {
      this.$emit("card-click", id); 
    },

  },
  
};
</script>

<style scoped>
.card-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: space-between;
  width: 800px;
}

.card-item {
  width: 32%;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
  margin-top: 20px;
}

.card-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
}

.card-image {
  width: 100%;
  height: 150px;
  object-fit: cover;
}

.card-content {
  padding: 10px 15px;
}

.card-title {
  font-size: 16px;
  color: #333;
  margin-bottom: 10px;
  line-height: 1.4;
}

.card-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-date {
  font-size: 14px;
  color: #999;
}

.card-likes {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 14px;
  color: #ff9800;
}

.like-icon {
  width: 16px;
  height: 16px;
}
</style>
