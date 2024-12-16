<template>
  <section class="out-body">
    <div class="body-img">
      <img v-if="data.img[0]" :src="'/api'+data.img[0]" alt="">
      <img v-else src="@/assets/img/login.png" alt="">
    </div>
    <div class="body-p">
      <div class="body-p-1">
        <p>
          <strong>{{data.themeName}}</strong>
          <!-- <strong>这是标题</strong> -->
        </p>
      </div>
      <div class="body-p-2">
        <!-- <span class="body-p-2-span1">{{data.author}}</span> -->
        <span class="body-p-2-span1">{{data.author}}</span>
        <span class="body-p-2-span3">{{data.commentCount}}评论</span>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "four",
  props:['data'],
  methods:{
    goto(x){
      // console.log(x)
    }
  }
}
</script>

<style scoped>
.out-body{
  background-color: white;
  display: flex;
  height: 150px;
  width: 100%;
  border-bottom: 1px solid #d3d6d8 ;
}
.body-img{
  flex: 2.2;
  height: 120px;
  margin: 10px 5px 5px 5px;
}
.body-img img{
  height: 100%;
  width: 100%;
}
.body-p{
  flex: 2.8;
  height: 120px;
  width: 75%;
  margin: 10px 5px 5px 0px;
}
.body-p-1{
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 4;
  height: 80%;
  overflow: hidden;
  margin: 5px 5px 5px 5px;
}
.body-p-2{
  color: darkgray;
  display: flex;
  height: 20%;
  margin: 0px 5px 5px 5px;
}
.body-p-2-span1{
  font-size: 0.6rem;
  flex: 1;
}
.body-p-2-span2{
  color: darkgray;
  text-align: left;
  font-size: 0.6rem;
  flex: 2;
  /*background-color: black;*/
}
.body-p-2-span3{
  text-align: right;
  font-size: 0.6rem;
  flex: 2;

}
</style>