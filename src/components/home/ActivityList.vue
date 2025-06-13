<template>
  <div class="activity-list">
    <ActivityCard
      v-for="(activity, index) in activities"
      :key="index"
      :activity="activity"
    />
  </div>
</template>

<script>
import ActivityCard from '@/components/home/ActivityCard.vue';

export default {
  components: {
    ActivityCard,
  },
  props: {
    activities: {
      type: Array,
      required: true,
    },
  },
};
</script>

<style scoped>
.activity-list {
  width: 480px; /* 右侧宽度占比 */
}
</style>
