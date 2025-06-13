<template>
  <div class="company-detail-container">
    <!-- Company Header -->
    <div class="company-header">
      <div class="company-title">
        <i class="iconfont icon-company"></i>
        {{ companyName }}
      </div>
      <div class="company-address">
        <span>企业地址：</span>{{ companyAddress }}
      </div>
    </div>

    <!-- Map Section -->
    <div id="map-container" class="map-container"></div>

    <!-- Company Description -->
    <div class="company-description">
      {{ companyDescription }}
    </div>
  </div>
</template>

<script>
import AMapLoader from "@amap/amap-jsapi-loader";

export default {
  name: "CompanyDetail",
  props: {
    companyName: {
      type: String,
      // default: "比亚迪汽车工业有限公司",
    },
    companyAddress: {
      type: String,
      // default: "深圳市坪山新区坪山横坪公路3001，3007号",
    },
    companyDescription: {
      type: String,
      // default: `比亚迪公司创立于1995年，现拥有IT、汽车、新能源、轻轨四大产业。比亚迪是目前全球最具竞争力的手机部件及组装业务的供应商之一；汽车领域比亚迪已快速成长为最具创新的新能源汽车品牌，更以独特技术领先全球混动、电动私家车、商务车、大巴车市场；在新能源方面，比亚迪成功推出了太阳能电站、储能电站、电动车、LED等绿色产品，立志于继续引领全球新能源变革！比亚迪依靠自己雄厚的电池等相关技术储备于2016年10月全球首发电动单轨跨座式轻轨，宣布进入轻轨领域，为我国乃至世界交通拥堵、空气雾霾问题解决提供新方案。`,
    },
    mapCoordinates: {
      type: Object,
      default: () => ({
        lng: 114.37219, // 默认经度
        lat: 22.72688, // 默认纬度
      }),
    },
  },
  mounted() {
  this.$nextTick(() => {
    setTimeout(() => {
      this.initMap();  // 延迟初始化地图
    }, 500);  // 延迟 500 毫秒，给容器时间渲染
  });
},

  methods: {
    async initMap() {
      try {
        // 加载 AMap API
        const AMap = await AMapLoader.load({
          key: "d624d6f0c4e97bfcc57462360639eade", // 你自己的 key
          version: "2.0", 
          plugins: ["AMap.ToolBar"], 
        });

        // 获取坐标
        const { lng, lat } = this.mapCoordinates;

        if (!lng || !lat || isNaN(lng) || isNaN(lat)) {
          console.error("无效的坐标:", this.mapCoordinates);
          return;
        }

        console.log("地图坐标:", lng, lat); // 查看坐标是否正确

        // 创建地图实例
        const map = new AMap.Map("map-container", {
          resizeEnable: true,
          zoom: 15,
          center: [lng, lat],
        });

        // 添加一个标记
        new AMap.Marker({
          position: [lng, lat],
          map: map,
        });

        // 添加工具栏
        const toolbar = new AMap.ToolBar();
        map.addControl(toolbar);

        console.log("地图加载成功"); // 调试成功日志
      } catch (error) {
        console.error("地图加载失败:", error); // 错误日志
      }
    },
  },
};
</script>

<style scoped>
.company-detail-container {
  background: #fff;
  padding: 20px;
  font-family: Arial, sans-serif;
}

.company-header {
  margin-bottom: 20px;
}

.company-title {
  font-size: 20px;
  font-weight: bold;
  display: flex;
  align-items: center;
  margin-bottom: 10px;
}

.company-title .iconfont {
  font-size: 24px;
  color: #007bff;
  margin-right: 8px;
}

.company-address {
  font-size: 14px;
  color: #555;
}

.map-container {
  width: 100%;
  height: 300px; /* 关键：设置一个固定高度 */
  border-radius: 8px;
  margin-bottom: 20px;
  background: #eee; /* 防止地图加载失败时一片空白 */
}

.company-description {
  font-size: 14px;
  line-height: 1.6;
  color: #333;
}
</style>

