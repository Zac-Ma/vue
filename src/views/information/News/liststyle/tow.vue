<template>
<section class="out-body">
  <div class="body-title">
    <p><strong>{{data.themeName}}</strong></p>
  </div>
  <div class="body-img">
    <div class="imgout-1">
      <img v-if="data.img[0]" :src="'/api'+data.img[0]" alt="">
      <img v-else src="@/assets/img/login.png" alt="">
    </div>
    <div class="imgout-2">
      <img v-if="data.img[1]" :src="'/api'+data.img[1]" alt="">
      <img v-else src="@/assets/img/login.png" alt="">
    </div>
    <div class="imgout-3">
      <img v-if="data.img[2]" :src="'/api'+data.img[2]" alt="">
      <img v-else src="@/assets/img/login.png" alt="">
    </div>
  </div>
  <div class="body-span">
      <!-- <span class="body-span-1">{{data.author}}</span> -->
      <span class="body-span-1">{{data.author}}</span>
      <span class="body-span-3">{{data.commentCount}}评论</span>
  </div>
</section>
</template>

<script>
export default {
  name: "tow",
  props:['data']
}
</script>

<style scoped>
img{
  height: 100%;
  width: 100%
}
.out-body{
  margin: 5px 0px 5px 0px;
  background-color: white;
  flex-direction: column;
  width: 100%;
  border-bottom: 1px solid #d3d6d8 ;
}
.body-title {
  margin: 10px 5px 10px 5px;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  font-size: 1rem;
}
.body-img{
  height: 100px;
  display: flex;
}
.imgout-1{
  flex: 1;
  margin: 5px;
}
.imgout-2{
  flex:1;
  margin: 5px;
}
.imgout-3{
  flex: 1;
  margin: 5px;
}
.body-span{
  color: darkgray;
  display: flex;
  height: 30%;
  margin: 10px 5px 10px 5px;
}
.body-span-1{
  font-size: 0.6rem;
  flex: 1;
}
.body-span-2{
  text-indent: 4em;
  font-size: 0.6rem;
  flex: 3;
}
.body-span-3{
  text-align: right;
  font-size: 0.6rem;
  flex: 2;
}
</style>