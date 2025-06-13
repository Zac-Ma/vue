
<template>
  <div class="service-info">
    <!-- 标题部分 -->
    <div class="title">
      <div class="icon"></div>
      <span>服务商信息</span>
    </div>

    <!-- 信息部分 -->
    <div class="content">
      <!-- 左侧信息表格 -->
      <el-table
        :data="infoData"
        border
        style="width: 70%"
        class="info-table"
      >
        <el-table-column
          prop="label"
          label=""
          width="160"
          align="left"
        ></el-table-column>
        <el-table-column
          prop="value"
          label=""
          align="left"
        ></el-table-column>
      </el-table>

      <!-- 右侧高德地图 -->
      <div class="map-container">
        <div id="amap-container"></div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ServiceInfoWithMap",
  props: {
    infoData: {
      type: Array,
      required: true, // 服务商信息数组
    },
    longitude: {
      required: true, // 经度
    },
    latitude: {
      required: true, // 纬度
    },
  },
  data() {
    return {
      map: null, 
      toolbar: null, 
    };
  },
  mounted() {
    this.loadAMapScript();
  },
  activated() {
    this.reloadMap();
  },
  methods: {
    // 动态加载高德地图脚本
    loadAMapScript() {
      if (typeof window.AMap !== "undefined") {
        this.reloadMap();
        return;
      }

      const script = document.createElement("script");
      script.type = "text/javascript";
      script.src =
        "https://webapi.amap.com/maps?v=2.0&key=d624d6f0c4e97bfcc57462360639eade&plugin=AMap.ToolBar"; // 加载 ToolBar 插件
      script.onload = () => {
        this.reloadMap();
      };
      script.onerror = () => {
        console.error("高德地图脚本加载失败！");
      };
      document.head.appendChild(script);
    },
    reloadMap() {
      if (this.map) {
        this.map.destroy();
      }
      this.map = new AMap.Map("amap-container", {
        center: [this.longitude, this.latitude], // 地图中心点
        zoom: 15, // 地图缩放级别
        resizeEnable: true, // 地图是否可缩放
      });
      const marker = new AMap.Marker({
        position: [this.longitude, this.latitude], // 标记点位置
      });
      this.map.add(marker);
      this.toolbar = new AMap.ToolBar();
      this.map.addControl(this.toolbar);
    },
  },
  beforeDestroy() {
    if (this.map) {
      this.map.destroy();
    }
  },
};
</script>



<script>
export default {
  name: "ServiceInfoWithMap",
  props: {
    infoData: {
      type: Array,
      required: true, // 服务商信息数组
    },
    longitude: {
      required: true, // 经度
    },
    latitude: {
      required: true, // 纬度
    },
  },
  data() {
    return {
      map: null, 
      toolbar: null, 
    };
  },
  mounted() {
    this.loadAMapScript();
  },
  methods: {
    // 动态加载高德地图脚本
    loadAMapScript() {
      if (typeof window.AMap !== "undefined") {
        this.initMap();
        return;
      }

      const script = document.createElement("script");
      script.type = "text/javascript";
      script.src =
        "https://webapi.amap.com/maps?v=2.0&key=d624d6f0c4e97bfcc57462360639eade&plugin=AMap.ToolBar"; // 加载 ToolBar 插件
      script.onload = () => {
        this.initMap();
      };
      script.onerror = () => {
        console.error("高德地图脚本加载失败！");
      };
      document.head.appendChild(script);
    },

    // 初始化地图
    initMap() {
      if (this.map) {
        this.map.destroy();
      }
      this.map = new AMap.Map("amap-container", {
        center: [this.longitude, this.latitude], // 地图中心点
        zoom: 15, // 地图缩放级别
        resizeEnable: true, // 地图是否可缩放
      });

      // 添加标记点
      const marker = new AMap.Marker({
        position: [this.longitude, this.latitude], // 标记点位置
      });
      this.map.add(marker);

      // 添加工具条
      this.toolbar = new AMap.ToolBar();
      this.map.addControl(this.toolbar);
    },
  },
  beforeDestroy() {
    if (this.map) {
      this.map.destroy();
    }
  },
};
</script>

<style scoped>
.service-info {
  font-family: Arial, sans-serif;
  max-width: 800px;
  margin: 20px auto;
}

/* 标题部分样式 */
.title {
  display: flex;
  align-items: center;
  font-size: 18px;
  color: #333;
  margin-bottom: 20px;
}

.icon {
  width: 8px;
  height: 8px;
  background-color: #007bff; /* 蓝色小方块 */
  margin-right: 20px;
  border-radius: 2px;
}

/* 内容部分样式 */
.content {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 20px;
}

/* 表格样式 */
.info-table {
  width: 70%;
}

.el-table .cell {
  font-size: 14px;
  color: #333;
}

/* 高德地图容器 */
.map-container {
  width: 30%;
  height: 260px;
}

#amap-container {
  width: 100%;
  height: 100%;
  border-radius: 6px;
  box-shadow: 0px 2px 8px rgba(0, 0, 0, 0.1); /* 地图阴影 */
}
</style>
