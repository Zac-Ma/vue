<template>
  <div class="carousel" @mouseover="pauseAutoPlay" @mouseleave="startAutoPlay">
    <!-- 图片区域 -->
    <img :src="slides[currentSlide].image" alt="轮播图" class="carousel-image" />

    <!-- 底部覆盖区域 -->
    <div class="carousel-overlay">
      <!-- 标题和点赞区域 -->
      <div class="carousel-header">
        <p class="carousel-title">{{ slides[currentSlide].title }}</p>
        <span class="carousel-likes">
          <i class="like-icon">👍</i> {{ slides[currentSlide].likes }}
        </span>
      </div>

      <!-- 底部指示器 -->
      <div class="carousel-indicators">
        <span
          v-for="(slide, index) in slides"
          :key="index"
          class="indicator"
          :class="{ active: index === currentSlide }"
          @click="goToSlide(index)"
        ></span>
      </div>

      <!-- 切换按钮 -->
      <!-- <div class="carousel-buttons">
        <button @click="prevSlide" class="carousel-arrow">&lt;</button>
        <button @click="nextSlide" class="carousel-arrow">&gt;</button>
      </div> -->
    </div>
  </div>
</template>

<script>
export default {
  props: {
    slides: {
      type: Array,
      required: true,
    },
    autoPlayInterval: {
      type: Number,
      default: 3000, // 自动轮播间隔时间（默认 3 秒）
    },
  },
  data() {
    return {
      currentSlide: 0,
      autoPlayTimer: null,
    };
  },
  mounted() {
    this.startAutoPlay(); // 启动自动轮播
  },
  beforeDestroy() {
    this.clearAutoPlay(); // 清除计时器
  },
  methods: {
    // 上一张
    prevSlide() {
      this.currentSlide =
        (this.currentSlide - 1 + this.slides.length) % this.slides.length;
    },
    // 下一张
    nextSlide() {
      this.currentSlide = (this.currentSlide + 1) % this.slides.length;
    },
    // 跳转到指定的图片
    goToSlide(index) {
      this.currentSlide = index;
    },
    // 启动自动轮播
    startAutoPlay() {
      this.clearAutoPlay(); // 确保之前的计时器被清除
      this.autoPlayTimer = setInterval(() => {
        this.nextSlide(); // 自动切换到下一张
      }, this.autoPlayInterval);
    },
    // 暂停自动轮播
    pauseAutoPlay() {
      this.clearAutoPlay();
    },
    // 清除计时器
    clearAutoPlay() {
      if (this.autoPlayTimer) {
        clearInterval(this.autoPlayTimer);
        this.autoPlayTimer = null;
      }
    },
  },
};
</script>

<style scoped>
/* 容器 */
.carousel {
  position: relative;
  width: 100%;
  border-radius: 8px;
  overflow: hidden;
  background-color: #000;
  height: 256px;
}

/* 图片样式 */
.carousel-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 覆盖区域 */
.carousel-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(0, 0, 0, 0.6); /* 半透明背景 */
  color: #fff;
  padding: 16px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
}

/* 标题和点赞区域 */
.carousel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%; /* 占满容器 */
}

.carousel-title {
  font-size: 14px;
  margin: 0;
}

.carousel-likes {
  display: flex;
  align-items: center;
  font-size: 16px;
}

.like-icon {
  margin-right: 8px;
  font-size: 18px;
}

/* 控制区域 (指示器和切换按钮) */
.carousel-controls {
  margin-top: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* 底部指示器 */
.carousel-indicators {
  display: flex;
  gap: 8px;
}

.indicator {
  width: 10px;
  height: 10px;
  background: rgba(255, 255, 255, 0.5);
  border-radius: 50%;
  cursor: pointer;
  transition: background 0.3s;
}

.indicator.active {
  background: #007bff;
}

/* 切换按钮 */
.carousel-buttons {
  display: flex;
  gap: 8px;
}

.carousel-arrow {
  background: rgba(0, 0, 0, 0.5);
  border: none;
  color: #fff;
  font-size: 18px;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.3s;
}

.carousel-arrow:hover {
  background: rgba(255, 255, 255, 0.5);
  color: #000;
}
</style>