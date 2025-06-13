<template>
  <div class="event-details">
    
    <div class="event-container">
     
      <img class="event-image" :src="event.image" alt="活动图片" />

    
      <div class="event-content">
       
        <h2 class="event-title">{{ event.title }}</h2>

       
        <div class="event-meta">
          <div class="event-tags">
            <button
              v-for="(tag, index) in event.tags"
              :key="index"
              :class="['tag-button', tag.active ? 'active' : 'inactive']"
            >
              {{ tag.name }}
            </button>
          </div>
          <p class="event-publish-time">发布时间：{{ event.publishTime }}</p>
        </div>

        
        <table class="event-table">
          <tbody>
            <tr>
              <td>活动时间</td>
              <td>{{ event.date }}</td>
            </tr>
            <tr>
              <td>活动地点</td>
              <td>{{ event.location }}</td>
            </tr>
            <tr>
              <td>报名截止</td>
              <td>{{ event.deadline }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    event: {
      type: Object,
      required: true,
    },
  },
};
</script>

<style scoped>
.event-details {
  font-family: Arial, sans-serif;
  background-color: #fff;
  max-width: 800px;
  margin: 30px auto;
}

.event-container {
  display: flex;
  align-items: flex-start; 
}

.event-image {
  width: 300px;
  height: auto;
  object-fit: cover;
  border-radius: 4px;
  margin-right: 16px;
}

.event-content {
  flex: 1; 
}

.event-title {
  font-size: 20px;
  margin: 0 0 8px;
}

.event-meta {
  display: flex;
  justify-content: space-between; 
  align-items: center;
  margin-bottom: 16px;
}

.event-tags {
  display: flex;
}

.tag-button {
  border: none;
  border-radius: 4px;
  padding: 6px 12px;
  margin-right: 8px;
  font-size: 14px;
  cursor: pointer;
}

.tag-button.active {
  background-color: #ff9900;
  color: #fff;
}

.tag-button.inactive {
  background-color: #f5f5f5;
  color: #666;
}

.event-publish-time {
  font-size: 14px;
  color: #999;
}

.event-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 30px;
}

.event-table td {
  padding: 8px 12px;
  border: 1px solid #ddd;
  font-size: 14px;
  color: #333;
}

.event-table td:first-child {
  background-color: #f9f9f9;
  font-weight: bold;
  width: 30%;
}
</style>
