<template>
  <div class="daohanglan" >
    <van-grid :column-num="5" icon-size="12rem" >
      
      <van-grid-item icon-prefix="icon" icon="shouye" text="首页" to="/homeMobile"/>
      <van-grid-item icon-prefix="icon" icon="zhaofuwushang" text="服务商" to="/publicService/serviceMobile"/>
      <van-grid-item icon-prefix="icon" icon="chanpin" text="产品服务" to="/publicService/productsMobile"/>
      <van-grid-item icon-prefix="icon" icon="fangan" text="解决方案" to="/publicService/schemeMobile"/>
      <van-grid-item icon-prefix="icon" icon="anli" text="项目案例" to="/publicService/projectMobile"/>
      <van-grid-item icon-prefix="icon" icon="xuqiu" text="数改需求" to="/publicService/needMobile"/>
      <van-grid-item icon-prefix="icon" icon="zhengce" text="政策支持" to="/publicService/policyMobile"/>
      <van-grid-item icon-prefix="icon" icon="zhibo" text="数字直播" to="/publicService/liveMobile"/>
      <van-grid-item icon-prefix="icon" icon="zixun" text="产业资讯" to="/publicService/newsMobile"/>
      <van-grid-item icon-prefix="icon" icon="wenjuantiaocha" text="企业诊断" to="/publicService/questionnaireMobile"/>
    </van-grid>


  </div>
</template>


<script>
export default {
  data() {
    return {
      
    }
  },


  methods: {
    
  },

  mounted() {

  }

}
</script>

<style lang="scss" scoped>
.daohanglan {
  width: 100%;
  background-color: #ccc;

}
</style>