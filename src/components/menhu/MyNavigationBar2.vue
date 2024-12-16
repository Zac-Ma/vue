<template>
  <div class="daohanglan">
    <ul ref="list">
      <li class="title-css"><a @click="to('/', $event)">首页</a></li>
  
      <li class="title-css"><a @click="to('/publicService/service', $event)">服务商</a></li>
      <li class="title-css"><a @click="to('/publicService/products', $event)">产品服务</a></li>
      <li class="title-css"><a @click="to('/publicService/scheme', $event)">解决方案</a></li>
      <li class="title-css"><a @click="to('/publicService/project', $event)">项目案例</a></li>
      <li class="title-css"><a @click="to('/publicService/need', $event)">数改需求</a></li>
      <li class="title-css"><a @click="to('/publicService/policy', $event)">政策支持</a></li>
      <li class="title-css"><a @click="to('/publicService/live', $event)">数字直播</a></li>
      <li class="title-css"><a @click="to('/publicService/news', $event)">产业资讯</a></li>
      <li class="title-css"><a @click="to('/publicService/questionnaire', $event)">企业诊断</a></li>
    </ul>
  </div>
</template>


<script>
export default {
  data() {
    return {
      isLogin: false,
      username: ''
    }
  },

  props: ['faMsg'],

  methods: {
    to(url, e) {
      e.target.className = 'active'
      for (let i = 0; i < e.target.parentElement.parentElement.children.length; i++) {
        if (e.target.parentElement.parentElement.children[i].children[0] != e.target) {
          e.target.parentElement.parentElement.children[i].children[0].className = ''
        }
      }
      if (this.$route.path != url) {
        this.$router.push(url)
      }
    },
  },

  mounted() {
    for (let i = 0; i < this.$refs.list.children.length; i++) {
      if (this.faMsg == this.$refs.list.children[i].innerText) {
        this.$refs.list.children[i].className = 'active'
      }
    }
  }

}
</script>

<style lang="scss" scoped>
.daohanglan {
  margin: 0;
  padding: 0;
  width: 100%;
  background-color: #1492FF;
  display: flex;
  justify-content: space-between;

  ul {
    width: 100%;
    display: flex;
    justify-content: center;

    li {
      display: block;
      padding: 0.8rem 3rem;
      font-size: 1.8rem;
      color: #fff;
    }

    .active {
      font-weight: bold;
    }

  }

}

.title-css{
    cursor: pointer;
}

.active {
  background-color: #1492FF;
  color: white;
}
</style>