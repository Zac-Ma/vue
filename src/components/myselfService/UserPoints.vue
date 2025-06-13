<template>
  <div class="user-points">
    <p class="points-label">用户积分</p>
    <p class="points-value">{{ points }}</p>
    <p class="points-today">今日获得+{{ todayPoints }}</p>
  </div>
</template>

<script>
export default {
  name: "UserPoints",
  props: {
    points: Number,
    todayPoints: Number,
  },
};
</script>

<style scoped>
.user-points {
  text-align: center;
  flex: 1;
}

.user-points p{
    line-height: 1.9
}

.points-label {
  font-size: 14px;
  color: #888;
}

.points-value {
  font-size: 24px;
  color: #333;
}

.points-today {
  font-size: 14px;
  color:#E6A23C;
}
</style>
