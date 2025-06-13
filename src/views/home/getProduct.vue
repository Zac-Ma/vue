

<template>
  <div v-loading="loading">
    <MyHeader />
    <div class="content">
      <ImageGallery :images="galleryImages" :interval="3000" />
      <div class="parent-container">
        <MapComponent
          :key="mapCenter.toString() + polygonPoints.length"
          :mapCenter="mapCenter"
          :polygonPoints="polygonPoints"
          :zoom="14"
        />
        <DescriptionComponent :title="title" :paragraphs="paragraphs" />
      </div>
      <InformationTable :tableData="factoryData" />
    </div>
    <MyFoots />
  </div>
</template>

<script>
import { packInfo } from '@/api/job/home';
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue';
import ImageGallery from "@/components/home/Gallery.vue";
import MapComponent from "@/components/home/MapComponent.vue";
import DescriptionComponent from "@/components/home/DescriptionComponent.vue";
import InformationTable from '@/components/home/InformationTable.vue';

export default {
  components: {
    MyHeader,
    MyFoots,
    ImageGallery,
    MapComponent,
    DescriptionComponent,
    InformationTable
  },
  data() {
    return {
      loading: false,
      mapCenter: [114.693624, 27.411179],
      polygonPoints: [],
      title: "",
      paragraphs: [],
      factoryData: [
        { label: "厂房租金", value: "" },
        { label: "物业费", value: "" },
        { label: "楼宇数量", value: "" },
        { label: "楼层区间", value: "" },
        { label: "承重区间", value: "" },
        { label: "层高区间", value: "" },
        { label: "招商联系人", value: "" },
        { label: "联系电话", value: "" },
        { label: "办公时间", value: "" }
      ],
      galleryImages: [],
    };
  },
  created() {
    this.loading = true; // 请求开始时显示加载动画
    packInfo(8)
      .then(res => {
        if (res && res.data) {
          const { centerLongitude, centerLatitude, polygonVertices, parkName, policies, parkImages} = res.data;
          this.title = parkName;
          this.paragraphs = policies.split('\n')
          let imageUrls = parkImages.split('，');
          this.galleryImages = imageUrls.map((url, index) => {
            return {
              src: url,
              alt: `图片 ${index + 1}`,  
            };
          });
         const fieldMap = {
              "厂房租金": factoryRent,
              "物业费": maintenanceFee,
              "楼宇数量": buildingCount ? `${buildingCount}栋` : "",
              "楼层区间": floorRange,
              "承重区间": weightBearingRange,
              "层高区间": floorHeightRange,
              "招商联系人": contactName,
              "联系电话": contactPhone,
              "办公时间": workTime
            };
            this.factoryData = this.factoryData.map(item => ({
              ...item,
              value: fieldMap[item.label] || ""
            }));
         
          try {
            this.polygonPoints = JSON.parse(polygonVertices.replace(/'/g, '"'))
              .map(point => [
                Number(point[0]) || 114.693624,
                Number(point[1]) || 27.411179
              ])
              .filter(point => point.every(coord => coord >= -180 && coord <= 180));
            this.mapCenter = [
              Number(centerLongitude) || 114.693624,
              Number(centerLatitude) || 27.411179
            ].filter(coord => coord >= -180 && coord <= 180);
          } catch (parseError) {
            console.error('Polygon parsing 错误:', parseError);
            this.polygonPoints = [];
          }
        } else {
          console.error(res);
        }
      })
      .catch(error => {
        console.error('地图数据请求失败:', error);
        this.mapCenter = [114.693624, 27.411179];
        this.polygonPoints = [];
      })
      .finally(() => {
        this.loading = false; // 请求完成，隐藏加载动画
      });
  }
};
</script>

<style scoped>
.content{
    width: 800px;
    margin: 20px auto;
}
.parent-container {
  display: flex;
  gap: 20px; 
  align-items: flex-start; 
  max-width: 800px;
  margin: 20px auto; 
}


</style>