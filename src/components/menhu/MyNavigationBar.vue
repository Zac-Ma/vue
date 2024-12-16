<template>
  <div class="daohanglan">
    <ul ref="list">
      <li class="title-css"><a @click="to('/', $event)">首页</a></li>
      <li class="title-css">
        <el-dropdown >
          <span style="color:white;    font-size: 1.8rem;    padding: 0.8rem 1rem;">
            转型服务
          </span>
          <el-dropdown-menu>
            <el-dropdown-item>
              <div @click="toUrl('/publicService/service')"  class="flexmenu">
                <img class="menuImg" src="../../assets/menu/fws.png"><span>找服务商</span>
              </div>

            </el-dropdown-item>
            <el-dropdown-item>
              <div @click="toUrl('/publicService/products')" class="flexmenu">
                <img class="menuImg" src="../../assets/menu/product.png"><span>找产品</span>
              </div>


            </el-dropdown-item>
            <el-dropdown-item >
              <div @click="toUrl('/publicService/scheme')" class="flexmenu">
                <img class="menuImg" src="../../assets/menu/search.png"><span>找方案</span>
              </div>
            </el-dropdown-item>
            <el-dropdown-item>
            
              <div  @click="toUrl('/publicService/project')" class="flexmenu">
                <img class="menuImg" src="../../assets/menu/anli.png"> <span>找案例</span>
              </div>
              </el-dropdown-item>
            <el-dropdown-item>
              <div  @click="toUrl('/industrialProject/projectApplication')" class="flexmenu">
                <img class="menuImg" src="../../assets/menu/gaizao.png"> <span>要改造</span>
              </div>

            </el-dropdown-item>
            <el-dropdown-item>
              <div  @click="toUrl('/publicService/questionnaire')" class="flexmenu">
                <img class="menuImg" src="../../assets/menu/zhenduan.png"> <span>要诊断</span>
              </div>

            </el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
      </li>
      <li class="title-css"><a @click="to('/industrialProject/projectManage', $event)">项目管理</a></li>
      <!-- <li class="title-css"><a @click="to('/publicService/service', $event)">服务商</a></li> -->
      <!-- <li class="title-css"><a @click="to('/publicService/products', $event)">产品服务</a></li> -->
      <!-- <li class="title-css"><a @click="to('/publicService/scheme', $event)">解决方案</a></li> -->
      <!-- <li class="title-css"><a @click="to('/publicService/project', $event)">项目案例</a></li> -->
      <li class="title-css"><a @click="to('/publicService/policy', $event)">政策服务</a></li>
      <li class="title-css"><a @click="to('/publicService/need', $event)">数改需求</a></li>
      <li class="title-css"><a @click="to('/publicService/news', $event)">产业资讯</a></li>
      <li class="title-css"><a @click="to('/publicService/live', $event)">数字直播</a></li>

      <!-- <li class="title-css"><a @click="to('/publicService/questionnaire', $event)">企业诊断</a></li> -->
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
    toUrl(url) {

      if (this.$route.path != url) {
        this.$router.push(url)
      }
    },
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
.menuImg {
  padding: 0 1.4rem 0 0;
  box-sizing: content-box;
  width: 1.5rem;

  // margin-bottom: 1rem;
}
.flexmenu{
  display: flex;
  font-size: 14px;  color:#919191;
  align-items: center;
}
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

.title-css {
  cursor: pointer;
}

.active {
  background-color: #1492FF;
  color: white;
}
</style>