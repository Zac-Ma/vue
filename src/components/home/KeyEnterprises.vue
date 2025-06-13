<template>
    <div class="enterprise-carousel-container">
        <div class="blue-bar"></div>
        <h2 class="main-title">重点企业</h2>
  
      <div v-for="(group, index) in categories" :key="index" class="category-group">
        <h3 class="category-title">{{ group.name }}</h3>
  
        <el-carousel :interval="4000" type="card" height="240px">
          <el-carousel-item
            v-for="(item, i) in group.enterprises"
            :key="i"
          >
            <el-card class="carousel-card" shadow="hover">
              <div class="card-header">{{ item.name }}</div>
              <div class="image-container">
                <div class="tags">
                  <span
                    v-for="(tag, tIndex) in item.tags"
                    :key="tIndex"
                    class="tag"
                    :class="getTagClass(tag)"
                  >
                    {{ tag }}
                  </span>
                </div>
                <div
                class="image-placeholder"
                  :class="{'no-image': !item.logo}"
                  :style="getBackgroundStyle(item.logo)"
                ></div>
              </div>
            </el-card>
          </el-carousel-item>
        </el-carousel>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: "KeyEnterprisesCardCarousel",
    props: {
      categories: {
        type: Array,
        default: () => [],
      },
    },
    methods: {
      getTagClass(tag) {
        const map = {
          '上市企业': 'tag-red',
          '规上企业': 'tag-green',
          '高新技术企业': 'tag-orange',
        };
        return map[tag] || 'tag-default';
      },
      getBackgroundStyle(logo) {
        return {
          backgroundImage: logo ? `url(${logo})` : 'none',
          backgroundColor: logo ? 'transparent' : '#f5f7fa'
        }
      }
    },
  };
  </script>
  
  <style scoped>
  .enterprise-carousel-container {
    position: relative;
    background: #fff;
    border-radius: 8px;
    padding: 16px;
    padding-top: 24px;
    -webkit-box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    overflow: hidden;
    margin-top: 30px;
    border: 1px solid #ebeaea;
    width: 800px;
    margin: 30px auto;
  }
  
  .main-title {
    font-size: 20px;
    margin-bottom: 20px;
  }
  
  .category-title {
    font-size: 16px;
    margin: 10px 0 10px;
  }
  
  .carousel-card {
    width: 100%;
    height: 100%;
    padding: 10px;
    box-sizing: border-box;
  }
  
  .card-header {
    font-size: 14px;
    margin-bottom: 12px;
  }
  
  .image-container {
    position: relative;
  }
  
  .image-placeholder {
  height: 160px;
  background-color: #409eff;
  border-radius: 8px;
  background-size: cover;
  background-position: center;
}

  .no-image {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .no-image::after {
    content: '暂无图片';
    color: #909399;
    font-size: 14px;
    position: absolute;
  }
  
  .tags {
    position: absolute;
    top: 6px;
    right: 6px;
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    z-index: 2;
  }
  
  .tag {
    font-size: 10px;
    padding: 2px 6px;
    border-radius: 10px;
    color: white;
    white-space: nowrap;
  }
  
  .tag-red {
    background-color: #e74c3c;
  }
  
  .tag-green {
    background-color: #27ae60;
  }
  
  .tag-orange {
    background-color: #f39c12;
  }
  
  .tag-default {
    background-color: #7f8c8d;
  }

  .blue-bar{
    position: absolute;
    top: 0;
    left: 20px;
    width: 40px;
    height: 6px;
    background: #007bff;
    z-index: 1000;
}
  </style>
  