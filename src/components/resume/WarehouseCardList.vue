<template>
  <div class="warehouse-card-list">
    <!-- 遍历数据列表，渲染每个卡片 -->
    <WarehouseCard
      v-for="(item, index) in cards"
      :key="index"
      :imageUrl="item.imageUrl || 'https://via.placeholder.com/160x120?text=暂无图片'"
      :title="item.title"
      :company="item.company"
      :maxTags="maxTags"
      :link = "item.link"
    />
  </div>
</template>

<script>
import WarehouseCard from "@/components/resume/WarehouseCard.vue";

export default {
  name: "WarehouseCardList",
  components: {
    WarehouseCard,
  },
  props: {
    cards: {
      type: Array,
      required: true, // 接收父组件传递的卡片数据列表
    },
    maxTags: {
      type: Number,
      default: 3, // 默认每个卡片最多显示3个标签
    },
  },
};
</script>

<style scoped>
.warehouse-card-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* 每行显示 3 个卡片 */
  gap: 20px; 
}

@media (max-width: 1024px) {
  .warehouse-card-list {
    grid-template-columns: repeat(2, 1fr); /* 中等屏幕每行显示 2 个卡片 */
  }
}

@media (max-width: 768px) {
  .warehouse-card-list {
    grid-template-columns: repeat(1, 1fr); /* 小屏幕每行显示 1 个卡片 */
  }
}
</style>
