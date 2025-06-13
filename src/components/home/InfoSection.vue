<template>
  <div class="info-section">
   
    <div class="info-header">
      <h3>{{ title }}</h3>
      
      <router-link :to="moreLink" class="more-link">更多</router-link>
    </div>

    <!-- 列表内容 -->
    <ul class="info-list">
      <li v-for="(item, index) in items" :key="index" class="info-item">
        <router-link :to="item.link" class="item-link">{{ item.text }}</router-link>
        <span class="info-date">{{ item.date }}</span>
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  props: {
    title: {
      type: String,
      required: true, 
    },
    items: {
      type: Array,
      required: true, 
    },
    moreLink: {
      type: String,
      required: true, 
    },
  },
};
</script>


<style scoped>
.info-section {
  width: 45%;
}

.info-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.info-header h3 {
  margin: 0;
  font-size: 18px;
}

.info-header .more-link {
  font-size: 14px;
  color: #007bff;
  text-decoration: none;
}

.info-header .more-link:hover {
  text-decoration: underline;
}

.info-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
  font-size: 14px;
}

.item-link {
  text-decoration: none;
  color: #333;
}

.item-link:hover {
  color: #007bff;
}

.info-item .info-date {
  color: #888;
  margin-left: 10px;
}
</style>
