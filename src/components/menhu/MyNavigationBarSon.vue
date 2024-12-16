<template>
  <div class="daohanglan">
    <ul ref="list">
      <li class="title-css"><a @click="to('/industrialProject/index', $event)">首页</a></li>
      <li class="title-css"><a @click="to('/industrialProject/projectApplication', $event)">立项报批</a></li>
      <li class="title-css"><a @click="to('/industrialProject/projectManage', $event)">项目管理</a></li>
      <li class="title-css"><a @click="to('/industrialProject/projectProcess', $event)">进度管理</a></li>
      <li class="title-css"><a @click="to('/industrialProject/projectAttachFile', $event)">项目档案</a></li>
      <li class="title-css"><a>项目验收</a></li>
      <li class="title-css"><a>资金兑付</a></li>
      <li class="title-css"><a>政策支持</a></li>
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
      font-size: 2rem;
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