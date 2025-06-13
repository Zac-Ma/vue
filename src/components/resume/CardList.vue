<template>
  <div class="card-list">
    <!-- 遍历数据列表，渲染每个卡片 -->
    <CardComponent
      v-for="(card, index) in cards"
      :key="index"
      :imageUrl="card.imageUrl"
      :title="card.title"
      :company="card.company"
      :tags="card.tags"
      :description="card.description"
      :link="card.link"
    />
  </div>
</template>

<script>
import CardComponent from "@/components/resume/CardComponent.vue";

export default {
  name: "CardList",
  components: {
    CardComponent,
  },
  props: {
    cards: {
      type: Array,
      required: true, // 接收父组件传递的卡片数据列表
    },
  },
};
</script>

<style scoped>
.card-list {
  display: flex;
  flex-direction: column;
  gap: 20px; /* 卡片之间的间距 */
}
</style>
