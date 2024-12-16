<template>
  <section class="out-body">
    <div class="body-title">
      <p><strong>{{data.themeName}}</strong></p>
      <!-- <p><strong>这是标题</strong></p> -->
    </div>
    <div class="body-img">
      <img v-if="data.img[0]" :src="'/api'+data.img[0]" alt="">
      <img v-else src="@/assets/img/login.png" alt="">
    </div>
    <div class="body-span">
      <span class="body-span-1">{{data.author}}</span>
      <span class="body-span-3">{{data.commentCount}}评论</span>
    </div>
  </section>
</template>

<script>
export default {
  name: "three",
  props:['data']
}
</script>
<style scoped>
img{
  height: 100%;
  width: 100%;
}
.out-body{
  border-bottom: 1px solid #d3d6d8;
  display: flex;
  flex-direction: column;
  height: 320px;
}
.body-title{
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  flex: 0.9;
  margin: 10px 0px 0px 5px;
  height: 50px;
}
.body-img{
  margin: 5px 5px 5px 5px;
  height: 200px;
  flex: 4;
}
.body-span{
  color: darkgray;
  flex: 0.5;
  display: flex;
  margin: 5px 5px 0px 5px;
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