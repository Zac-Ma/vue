<template>
  <div class="service-hall">
    <div class="blue-bar"></div>

    <h2 class="title">{{ title }}</h2>

    <!-- 内容区域 -->
    <div class="content">
      <!-- 左侧区域：插图和服务列表 -->
      <div class="left">
        <div class="leftTop">
          <img :src="illustration" alt="illustration" class="illustrationTop" />
        </div>
        
        
        <div class="rightTop">
          <h2 class="titleTop">{{ title }}</h2>
          <p class="descriptionTop">{{ description }}</p>
          <router-link :to="link" class="enter-link">点击进入 >></router-link>
      </div>
      </div>

      <!-- 右侧区域：服务项 -->
      <div class="right">
        <!-- 区分内部和外部链接 -->
        <template v-for="(item, index) in rightList">
          <router-link
            v-if="!item.link.startsWith('http')"
            :key="index"
            :to="item.link"
            class="item"
          >
            <div class="icon-container">
              <div class="hover-bg"></div>
              <img :src="item.icon" alt="icon" class="icon" />
            </div>
            <span>{{ item.label }}</span>
          </router-link>
          <a
            v-else
            :key="index+1"
            :href="item.link"
            target="_blank"
            class="item"
          >
            <div class="icon-container">
              <div class="hover-bg"></div>
              <img :src="item.icon" alt="icon" class="icon" />
            </div>
            <span>{{ item.label }}</span>
          </a>
        </template>
      </div>
    </div>
  </div>
</template>


<script>
export default {
  name: "PersonalServiceHall",
  props: {
    title: {
      type: String,
      required: true,
    },

    description:{
      required: true,
    },
    link:{
       type: String,
      required: true,
    },
    illustration: {
      type: String,
      required: true,
    },
    leftList: {
      type: Array,
      required: true,
      default: () => [],
    },
    rightList: {
      type: Array,
      required: true,
      default: () => [],
    },
  },
};
</script>

<style scoped>

.service-hall {
  position: relative;
  background: #fff;
  border-radius: 8px;
  padding: 16px;
  padding-top: 24px; 
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  margin-top: 30px;
  border: 1px solid #ebeaea
}


.blue-bar {
  position: absolute;
  top: 0;
  left: 20px;
  width: 40px;
  height: 6px;
  background: #007bff;
  z-index: 1000;
}

/* 标题样式 */
.title {
  font-size: 20px;
  margin-bottom: 16px;
  text-align: left;
}

/* 内容布局 */
.content {
  display: flex;
  justify-content: space-between;
}

/* 左侧区域 */
.left {
  display: flex;
  align-items: center; 
  flex: 1;
  margin-right: 16px;
}

.illustration {
  width: 80px;
  height: auto;
  margin-right: 16px;
}

.service-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.service-list li {
  font-size: 14px;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  
}

.bullet {
  width: 6px;
  height: 6px;
  background: #007bff;
  border-radius: 50%;
  display: inline-block;
  margin-right: 8px;
}

/* 右侧区域 */
.right {
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* 三列 */
  grid-template-rows: repeat(2, auto); /* 两行 */
  gap: 16px;
  flex: 2;
}

.item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  transition: all 0.3s ease;
}
.icon-container {
  position: relative;
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 悬停背景 */
.hover-bg {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 64px;
  height: 64px;
  background: #f5f5f5; 
  border-radius: 8px;
  transform: translate(-50%, -50%) scale(0); 
  transition: all 0.3s ease;
  z-index: 0; 
}

/* 图标样式 */
.icon {
  position: relative;
  width: 40px;
  height: 40px;
  z-index: 1; 
}

/* 悬停效果 */
.item:hover .hover-bg {
  transform: translate(-50%, -50%) scale(1); 
}

.item span {
  font-size: 14px;
  color: #333;
  margin-top: 8px;
}


.leftTop {
  flex: 1;
  text-align: center;
}
.illustrationTop {
  width: 100px; /* 根据截图调整 */
  height: auto;
}
.rightTop {
  flex: 2;
  padding-left: 20px;
}
.titleTop {
  font-size: 18px;
  margin-bottom: 10px;
  color: #333;
}
.descriptionTop {
  font-size: 14px;
  color: #666;
  margin-bottom: 20px;
}
.enter-link {
  color: #007bff;
  text-decoration: none;
  font-size: 16px;
}
.enter-link:hover {
  text-decoration: underline;
}
</style>
