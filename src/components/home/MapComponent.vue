<template>
  <div class="map-container" ref="map"></div>
</template>

<script>
export default {
  name: "MapComponent",
  props: {
    mapCenter: {
      type: Array,
      required: true, 
    },
    polygonPoints: {
      type: Array,
      required: true, 
    },
    zoom: {
      type: Number,
      default: 14, 
    },
  },
  data() {
    return {
      map: null, 
    };
  },
  mounted() {
    this.loadAMapScript().then(() => {
      this.initMap(); 
    });
  },
  methods: {
    loadAMapScript() {
      return new Promise((resolve, reject) => {
        if (typeof AMap !== "undefined") {
          
          resolve();
        } else {
          
          const script = document.createElement("script");
          script.type = "text/javascript";
          script.src =
            "https://webapi.amap.com/maps?v=1.4.15&key=d624d6f0c4e97bfcc57462360639eade"; 
          script.onerror = reject;
          script.onload = resolve;
          document.head.appendChild(script);
        }
      });
    },
    initMap() {
      // 初始化地图
      this.map = new AMap.Map(this.$refs.map, {
        zoom: this.zoom, // 缩放级别
        center: this.mapCenter, // 地图中心点
        viewMode: "2D", // 2D视图
        resizeEnable: true, // 地图是否可缩放
      });

      // 绘制多边形区域
      const polygon = new AMap.Polygon({
        path: this.polygonPoints, // 设置多边形的点
        strokeColor: "#FF33FF", // 描边颜色
        strokeWeight: 2, // 描边宽度
        fillColor: "#FF99FF", // 填充颜色
        fillOpacity: 0.5, // 填充透明度
      });

      // 添加多边形到地图
      this.map.add(polygon);

      // 地图自适应显示多边形区域
      this.map.setFitView([polygon]);
    },
  },
  beforeDestroy() {
    if (this.map) {
      this.map.destroy(); // 销毁地图实例
    }
  },
};
</script>

<style scoped>
.map-container {
  width: 440px; 
  height: 150px; 
  border-radius: 8px; 
  overflow: hidden;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1); 
}
</style>
