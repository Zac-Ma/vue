<template>
  <div class="video-container">
    <!-- 视频播放器 -->
    <div class="video-player">
      <video
        :src="videoSource"
        :poster="videoPoster"
        controls
      ></video>
    </div>

    <!-- 视频详情 -->
    <div class="video-details">
      <!-- 标题和点赞按钮 -->
      <div class="title-row">
        <h3 class="title">{{ title }}</h3>
        <button class="like-button" @click="$emit('like')">
          <img
            src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iI2ZmOTgwMCIgdmlld0JveD0iMCAwIDM1MCAzNTAiPjxwYXRoIGQ9Ik0xNzUuNiAxMi40aC0xLjZsLTUgMjMuNmgtMjhsLTEyLjMtNTcuOXYtLjJsLS43LTMuM2gtMS42Yy0xMi45IDAtMjYuMyA3LjgtMzEuMyAxOS41TDggMjE2LjZjLTUuNyAxNC40LjcgMzAuOCAxNS4xIDM2LjVsMTU2IDU5YzEyLjEgNC41IDI1LjcgMS41IDM0LjctNy42IDkuNC0xMC4xIDEyLjktMjUuOSAyLjMtMzguOWwtMzMuNC00NS40Yy0yLjUtMy40LTIuMS04LjIgMS4zLTExLjFsNTktNTMuN2MyOS4yLTI2LjQgMjIuMy03My4zLTI2LjMtNzMuM3oiIC8+PC9zdmc+"
            alt="点赞图标"
            class="like-icon"
          />
          {{ likes }}
        </button>
      </div>
      <!-- 发布时间和浏览量 -->
      <div class="meta-data">
        <span>发布时间: {{ publishedTime }}</span>
        <span>浏览量: {{ views }}</span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    title: {
      type: String,
      required: true,
    },
    likes: {
      type: Number,
      required: true,
    },
    publishedTime: {
      type: String,
      required: true,
    },
    views: {
      type: Number,
      required: true,
    },
    videoSource: {
      type: String,
      required: true,
    },

    videoPoster: {
      type: String,
      required: true,
    },
  },

  created() {
    this.processVideoSource();
  },

  watch: {
    videoSource: {
      immediate: true,
      handler(newVal) {
        this.processVideoSource();
      }
    }
  },

  methods: {
    processVideoSource() {
      if (this.videoSource && this.videoSource.includes(',')) {
        const firstVideo = this.videoSource.split(',')[0];
        this.videoSource = 'https://www.afgxq.com:17088/' + firstVideo;
      }
      console.log(this.videoSource);
    },
  },
};
</script>

<style scoped>
.video-container {
  width: 100%;
  max-width: 800px;
  margin: 30px auto;
  font-family: Arial, sans-serif;
  overflow: hidden;
  background: #fff;
  border-bottom: 1px solid #ddd;
}

.video-player video {
  width: 100%;
  height: auto;
  display: block;
}

.video-details {
  padding: 16px;
}

.title-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.title {
  font-size: 18px;
  margin: 0;
}

.meta-data {
  font-size: 14px;
  color: #666;
}

.meta-data span {
  margin-right: 16px;
}

.like-button {
  display: flex;
  align-items: center;
  background: #007bff;
  color: white;
  border: none;
  padding: 8px 16px;
  font-size: 14px;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.3s;
}

.like-button:hover {
  background: #0056b3;
}

.like-icon {
  width: 16px;
  height: 16px;
  margin-right: 8px;
}
</style>
