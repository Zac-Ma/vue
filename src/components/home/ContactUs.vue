<template>
  <div class="contact-us">
    <!-- 标题部分 -->
    <div class="contact-header">
      <h2>{{ title }}</h2>
      <p>{{ subtitle }}</p>
    </div>

    <!-- 内容部分 -->
    <div class="contact-content">
      <!-- 联系信息 -->
      <div class="contact-info">
        <h3>联系地址</h3>
        <p>{{ address }}</p>
        <h3>联系电话</h3>
        <p>{{ phone }}</p>
      </div>

      <!-- 地图部分 -->
      <div id="map" class="contact-map"></div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ContactUs",
  props: {
    title: {
      type: String,
      required: true,
      default: "联系我们",
    },
    subtitle: {
      type: String,
      required: false,
      default: "Contact Us",
    },
    address: {
      type: String,
      required: true,
      default: "请输入联系地址",
    },
    phone: {
      type: String,
      required: true,
      default: "请输入联系电话",
    },
    latitude: {
      type: Number,
      required: true,
      default: 0, // 默认纬度
    },
    longitude: {
      type: Number,
      required: true,
      default: 0, // 默认经度
    },
    mapKey: {
      type: String,
      required: true,
    },
  },
  mounted() {
    this.loadMap();
  },
  methods: {
    loadMap() {
      // 动态加载高德地图 API
      const script = document.createElement("script");
      script.src = `https://webapi.amap.com/maps?v=2.0&key=${this.mapKey}`;
      script.async = true;
      script.onload = this.initMap;
      document.head.appendChild(script);
    },
    initMap() {
      const map = new AMap.Map("map", {
        center: [this.longitude, this.latitude], // 中心点
        zoom: 15, // 缩放级别
      });

      // 添加标记
      const marker = new AMap.Marker({
        position: [this.longitude, this.latitude],
        title: this.address,
      });
      map.add(marker);

      // 设置地图显示的文字内容（可选）
      marker.on("click", () => {
        const infoWindow = new AMap.InfoWindow({
          content: `<strong>${this.address}</strong>`,
        });
        infoWindow.open(map, marker.getPosition());
      });
    },
  },
};
</script>

<style scoped>
.contact-us {
  background-color: #f9f9f9;
  padding: 20px;
  border-radius: 10px;
  font-family: Arial, sans-serif;
  width: 800px; 
  margin: 0 auto;
}

.contact-header {
  text-align: center;
  margin-bottom: 20px;
}

.contact-header h2 {
  margin: 0;
  font-size: 24px;
  color: #333;
}

.contact-header p {
  margin: 0;
  font-size: 14px;
  color: #888;
}

.contact-content {
  display: flex; 
  justify-content: space-between;
  gap: 20px; 
}

.contact-info {
  flex: 1; 
  padding: 20px;
  height: 150px; 
}

.contact-info h3 {
  margin: 0 0 10px;
  font-size: 16px;
  color: #333;
}

.contact-info p {
  margin: 0 0 20px;
  font-size: 14px;
  color: #555;
}

.contact-map {
  flex: 2; 
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}
</style>
