<template>
  <section class="out-body">
    <div class="body-title">
    <p><strong>{{data.themeName}}</strong></p>
    <!-- <p><strong>这是标题</strong></p> -->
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
  name: "five",
  props:['data'],
  methods:{
  }
}
</script>

<style scoped>
.out-body{
  display: flex;
  flex-direction: column;
  height: 100px;
  width: 100%;
  border-bottom: 1px solid #d3d6d8 ;
}
.body-title{
  margin:10px 5px 5px 5px;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  flex: 2;

}
.body-span{
  color: darkgray;
  flex: 1;
  display: flex;
  margin: 10px 5px 0px 5px;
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