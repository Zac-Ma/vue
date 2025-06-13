<template>
  <div class="video-list">
    <h2>最新视频</h2>
    <div class="video-grid">
      <div class="video-card" v-for="(video, index) in videos" :key="index">
        <img :src="video.poster" :alt="video.title" class="video-thumbnail" />
        <div class="video-info">
          <p class="video-title">{{ video.title }}</p>
          <div class="video-meta">
            <span class="video-date">{{ video.date }}</span>
            <div class="video-likes">
              <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iI2ZmOTgwMCIgdmlld0JveD0iMCAwIDM1MCAzNTAiPjxwYXRoIGQ9Ik0xNzUuNiAxMi40aC0xLjZsLTUgMjMuNmgtMjhsLTEyLjMtNTcuOXYtLjJsLS43LTMuM2gtMS42Yy0xMi45IDAtMjYuMyA3LjgtMzEuMyAxOS41TDggMjE2LjZjLTUuNyAxNC40LjcgMzAuOCAxNS4xIDM2LjVsMTU2IDU5YzEyLjEgNC41IDI1LjcgMS41IDM0LjctNy42IDkuNC0xMC4xIDEyLjktMjUuOSAyLjMtMzguOWwtMzMuNC00NS40Yy0yLjUtMy40LTIuMS04LjIgMS4zLTExLjFsNTktNTMuN2MyOS4yLTI2LjQgMjIuMy03My4zLTI2LjMtNzMuM3oiIC8+PC9zdmc+" 
                   alt="点赞图标" 
                   class="like-icon" />
              <span>{{ video.likes }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    videos: {
      type: Array,
      required: true,
    },
  },
};
</script>

<style scoped>
.video-list {
  max-width: 800px;
  margin: 0 auto 50px;
  font-family: Arial, sans-serif;
}

h2 {
  font-size: 20px;
  margin-bottom: 16px;
}

.video-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* 固定三列 */
  gap: 16px;
}

.video-card {
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;
}

.video-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 6px 10px rgba(0, 0, 0, 0.15);
}

.video-thumbnail {
  width: 100%;
  height: 180px;
  object-fit: cover;
}

.video-info {
  padding: 12px;
}

.video-title {
  font-size: 16px;
  margin: 0 0 8px;
  color: #333;
  display: -webkit-box;
  -webkit-line-clamp: 1; /* 显示两行 */
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

.video-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  color: #666;
}

.video-likes {
  display: flex;
  align-items: center;
}

.like-icon {
  width: 16px;
  height: 16px;
  margin-right: 4px;
}
</style>
