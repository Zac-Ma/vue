<template>
  <div class="home">
    <el-container>
      <el-header style="height: 15%;">
        <MyHeader></MyHeader>

        <MyNavigationBar fa-msg="服务商"></MyNavigationBar>

        <div class="tou">
          <div class="cc">数字化服务商</div>
          <div class="ll">健全政府服务保障,助力产业高质量发展</div>
          <div class="ss">
            <!-- 模糊查询 -->
            <el-input placeholder="请输入服务商名称/服务商地址/统一社会信用代码" v-model="input2" @keyup.native.enter="search">
              <i slot="suffix" class="el-icon-search" @click="search"></i>
            </el-input>
          </div>
          <div class="rm">
            热门搜索:<span v-for="(item, i) in hot">{{ item.content }}</span>
          </div>
        </div>
      </el-header>
      <div class="ulparent">
        <ul class="ulborder1">
          <li>对比项目</li>
          <li>注册资本</li>

          <li>实缴资本</li>
          <li>注册时间</li>
          <li>参保人数</li>
          <li>主管收入</li>
          <li>总资产</li>
          <li>销售收入</li>
          <li>研发投入</li>
          <li>服务行业</li>
          <li>案例数量</li>
          <li>产品数量</li>
          <li>方案数量</li>
          <li>属地服务能力</li>
          <li>服务本地企业数量</li>
          <li>企业联系人</li>

        </ul>
        <ul class="ulborder" v-for="(item, index) of targetList" :key="index">
          <li style="display:flex;flex-direction:column">
            <div> <img style="width:100px" :src="'/api' + item.enterpriseLogo" alt=""></div>
           
            
            <div>{{ item.shortName }}</div></li>
          <li>{{ item.registeredCapital }}</li>
          <li>{{ item.paidinCapital }}</li>
          <li>{{ item.dateOfIncorporation }}</li>
          <li>{{ item.numberOfInsuredPersons }}</li>
       
<!-- z主管收入 -->
          <li></li>
          <!-- 总资产 -->
          <li></li>
          <!-- 销售收入 -->
          <li></li>
          <!-- 研发投入 -->
          <li></li>
          <!-- 服务行业 -->
          <li>{{ item.serviceTrade }}</li>
          <!-- 案例数量 -->
          <li></li>
          <!-- 产品数量 -->
          <li></li>
          <!-- 方案数量 -->
          <li></li>
          <!-- 属地服务能力 -->
         <li></li>
         <li>{{ item.enterpriseSize }}</li>
         <!-- 企业联系人 -->
         <li>  {{ item.contacts }}</li>
       
        </ul>
      </div>

      <div class="fixed-toolbar">
        <button @click="toMy()">
          <i class="fa fa-user icon-my"></i>
          <span>我的信息</span>
        </button>
        <button @click="handleToolClick('entry')">
          <i class="fa fa-trophy icon-entry"></i>
          <span>数商遴选</span>
        </button>
        <button @click="handleToolClick('apply')">
          <i class="fa fa-pencil icon-apply"></i>
          <span>数改项目</span>
        </button>
      </div>
      <div>


      </div>

      <el-footer style="height: 5%;">
        <!-- <div class="fff">
          <MyFoot></MyFoot>
        </div>
        <div class="g">

        </div> -->
        <div class="foots">
          <MyFoots></MyFoots>
        </div>
      </el-footer>
    </el-container>
  </div>
</template>

<script>
import MyHeader from '@/components/menhu/MyHeader.vue'
import MyNavigationBar from '@/components/menhu/MyNavigationBar.vue'
import MyFoot from '@/components/menhu/MyFoot.vue'
import MyFoots from '@/components/menhu/MyFoots.vue'
import myaxios from '@/http/MyAxios.js'
import { searchByCondition, UploadCondition, hotSearch } from '@/api/menhu/service'

export default {
  data() {
    return {

      // 选择的项
      selectedItems: [],
      targetList: this.$route.query.targetList,

      hot: [],
      input2: '',
      isShowList: true,
      unfold: '收起',
      condition1: [],
      condition2: [],
      condition3: [],

      selectedCondition: [],
      selectedCondition1: [],
      selectedCondition2: [],
      selectedCondition3: [],
      isShenxu1: true,
      isShenxu2: true,
      isShenxu3: true,
      orderColumnName: 'order_id',
      orderAsc: 'desc',

      count: 0,
      companyData: {},
      companyList: [],
      label: [],
      pageNum: 1,
      pageSize: 10
    }

  },
  //引入组件
  components: {
    MyFoots,
    MyFoot,
    MyHeader,
    MyNavigationBar
  },
  created() {
    console.log(this.$route.query.targetList, '999')
  },
  methods: {



  }





}



</script>
<style lang="scss" scoped>
.ulborder1 {
  
  // border: 1px solid red;
  border-right-color:  white;
  width: 20%;
  background: #FAFAFA;
}
.ulborder {
  
  width: 20%;
  background: #FAFAFA;
}

ul>li {
 
  text-align: center;
  min-height: 100px;
display: flex;
align-items: center;
justify-content: center;
 
}

.ulparent {
 font-size: 14px;
  width: 90%;
  // height: 300px;
  margin:40px auto;
  display: flex;
  li {
    border:1px solid #E6E6E6;
  }
}

.duibi {
  text-align: center;
  position: fixed;
  top: 600px;
  height: 60px;
  text-align: center;
  width: 120px;
  background: white;
  font-size: 14px;
  line-height: 60px;
  ;

  span {
    padding: 8px 15px;
    background: #1492FF;
    color: #e9e9e9;
    border-radius: 20px;
  }
}

.pc {
  position: fixed;
  display: flex;
  width: 120px;
  flex-wrap: wrap;
  top: 300px;
  height: 300px;
  overflow-y: scroll;
  justify-content: flex-start;
  background: white;
  left: 0px;
  // border: 1px solid red;

}

.cha {
  position: absolute;
  right: 5px;
  top: 5px;
  cursor: pointer;
}

.flex-box {
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100px;
  border: 1px solid #EFEFEF;
  position: relative;
  // height: 100px;

  // flex-direction: column;

  .title {
    margin-top: 15px;
    font-size: 10px;
  }
}

.home {
  background-color: #F4F5F7;
}

.el-header {
  width: 100%;

  margin: 0;
  padding: 0;

  .zjzw-head {
    width: 100%;
    height: 10rem;
    display: flex;
    justify-content: center;
    position: relative;
    float: left;

    img {
      position: absolute;
      width: 5rem;
      height: 5rem;
      left: 25rem;
      top: 1.8rem;
    }

    p {
      position: absolute;
      font-size: 1.6rem;
      display: inline-block;
      display: flex;
      top: 1.2rem;
      left: 33rem;

      span {
        display: inline-block;
        position: absolute;
        font-size: 3.2rem;
        font-weight: 500;
        letter-spacing: 2px;
        padding-top: 1.6rem;
        white-space: nowrap;
        left: 0.15rem;

      }

    }

    .qy {
      width: 5rem;
      height: 3rem;
      position: absolute;
      left: 62rem;
      top: 4rem;
      border: 1px solid #999;
      border-radius: 1rem;
      text-align: center;
      line-height: 3rem;
    }

    div {
      height: 2rem;
      position: absolute;
      right: 29rem;
      top: 1.1rem;

      .ce {
        // color: #575757;
        font-size: 1.8rem;
        // font-weight: bold;
        position: absolute;
        right: 30rem;
        top: 1rem;
      }

      span {

        display: inline-block;
        position: absolute;
        font-size: 1rem;
        font-weight: 500;
        letter-spacing: 2px;
        padding-top: 1.6rem;
        white-space: nowrap;
        left: 0.15rem;
        top: 4rem;
      }

      button {
        display: inline-block;
        position: absolute;
        color: red;
        white-space: nowrap;
        left: 9rem;
        top: 5.6rem;
        cursor: pointer;
      }
    }
  }

  .daohanglan {
    margin: 0;
    padding: 0;
    width: 100%;
    display: flex;
    justify-content: space-between;

    background-color: #1492FF;

    ul {
      display: flex;
      justify-content: center;
      padding-left: 19rem;

      li {
        display: block;
        padding: 0.8rem 5rem;
        font-size: 2rem;
        color: #fff;
      }

      .active {
        font-weight: bold;
      }

    }
  }

  .tou {
    position: relative;
    width: 100%;
    height: 25rem;
    background-image: url(../../assets/img/banner.png);
    background-size: cover;
    display: flex;

    // float: left
    .cc {
      width: 100%;
      font-size: 2.5rem;
      color: #fff;
      font-weight: bold;
      display: flex;
      margin-top: 5rem;
      justify-content: center;
      letter-spacing: 3px;
    }

    .ll {
      // width: 100%;
      position: absolute;
      left: 63rem;
      top: 9rem;
      color: #fff;
      padding-top: 1rem;
      font-size: 1.5rem;
      letter-spacing: 4px;
      display: block;
    }

    .ss {
      // width: 100%;
      position: absolute;
      top: 14rem;
      left: 50rem;
      width: 65rem;
      display: block;

      i {
        position: absolute;
        top: 50%;
        left: -2rem;
        transform: translateY(-50%);
        display: block;
      }
    }

    .rm {
      position: absolute;
      top: 20rem;
      left: 65rem;
      color: #fff;
      display: block;

      span {
        margin: 0 1rem;
      }
    }
  }
}

.el-main {
  width: 85%;
  margin: 0 auto;
  padding: 0;
  position: relative;

  ul {
    margin-top: 5rem 0;

    li {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      margin-top: 5px;

      span {
        font-size: 1.5rem;
        width: 5%;
        text-align: center;
        white-space: nowrap;
        // background-color: #2884F1;
        // color: #fff;
      }

      button {
        width: 14.3%;
        height: 3rem;
        margin: 0.5rem 1rem;
        cursor: pointer;

        &:nth-child(5n + 8) {
          margin-left: 29.3rem;
        }

      }

      div {
        transform: translateX(15rem);
        color: #1492FF;
      }


    }
  }

  .unfold {
    width: 100%;
    height: 2rem;
    display: flex;
    justify-content: center;
    /* background-color: rgb(238, 238, 238); */

    span {
      display: inline-block;
      height: 2rem;
      font-size: 1.0rem;
      color: rgb(20, 146, 255);
      line-height: 2rem;
    }

    img {
      height: 2rem;

    }
  }

  .yixuan {
    button {
      height: 4rem;
      margin: 1rem 1rem;
      padding: 0 1rem;
      background-color: white;
      color: rgb(20, 146, 255);
      border: 1px dashed rgb(20, 146, 255);
    }

    .clean {
      color: #999;
      text-decoration: underline
    }
  }

  .hr {
    width: 100%;
    height: 0.2rem;
    background-color: black;
    margin: 2rem 0;
  }

  .query {
    width: 100%;
    height: 5rem;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .cont {
      font-size: 1.2rem;

      span {
        color: #1492FF;
        padding: 0 0.3rem;
      }
    }

    .sort {
      display: flex;

      div {
        display: flex;
        align-items: center;
        padding: 0 1rem;

        img {
          width: 3rem;
        }
      }
    }
  }

  .list {
    border-top: 1px solid #e9e9e9;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 0;
    cursor: pointer;

    img {
      width: 15%;
      // max-height: 15rem;
    }

    .dt {
      width: 12%;
      height: 12rem;
      margin-left: 2.1%;
      background-color: #8CA3CD;
      color: #fff;
      font-size: 2.5rem;
      padding: 1.5rem 2rem 2rem 5rem;
      font-weight: 600;
      line-height: 5rem;
      letter-spacing: 1rem;
      border-radius: 5px;
    }

    /* .dt {
      width: 15%;
      height: 15rem;
      background-color:#8CA3CD;
      color: #fff;
      font-size: 4rem;
      padding: 2.5rem 2rem 2rem 5rem;
      line-height: 5rem;
      letter-spacing: 1rem;
      border-radius: 5px;
    } */

    >div {
      width: 60%;
      display: flex;
      flex-direction: column;
      justify-content: space-evenly;

      .d1 {
        color: #999;
        font-size: 1.25em;

        span {
          font-size: 1.2em;
          /* font-weight: bold; */
          color: black;
          padding-right: 1rem;
        }
      }

      .d2 {
        margin: 1rem 0;
        color: #999;
        font-size: 1.5em;
        overflow: hidden;
        text-overflow: ellipsis;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
      }

      .d3 {
        display: flex;
        align-items: center;
        color: #999;
        font-size: 1.5em;
        height: 5rem;

        div {
          height: 50%;
          display: flex;
          align-items: center;
          background-color: rgb(241, 249, 255);
          color: rgb(48, 154, 255);
          margin: 0 1rem;
          padding: 1rem;
        }
      }
    }

    button {
      width: 10%;
      height: 5rem;
      background-color: rgb(20, 146, 255);
      color: white;
    }
  }
}

.el-footer {
  margin: 0;
  padding: 0;

  .fff {
    width: 100%;
  }

  .g {
    margin-top: 30rem;
  }

  .foots {
    width: 100%;
    // margin-top:20rem;
  }
}

.active {
  background-color: #1492FF;
  color: white;
}

.title-css {

  cursor: pointer;
}

.fixed-toolbar {
  position: fixed;
  top: 50%;
  /* 可以根据需要调整位置 */
  right: 10px;
  /* 距离右侧的距离 */
  transform: translateY(-50%);
  /* 垂直居中 */
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: #fff;
}



.fixed-toolbar button {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 10px;
  height: 60px;
  /* 增加按钮的高度 */
  padding: 10px 20px;
  border: none;
  background-color: #ffffff;
  color: rgb(49, 49, 49);
  cursor: pointer;
}

.fixed-toolbar button i {
  /* 图标样式 */
  margin-bottom: 5px;
  /* 图标和文字之间的间隔 */
}

.fixed-toolbar button span {
  /* 文字样式 */
}

.fixed-toolbar button:hover {
  background-color: #167ce9;
  color: rgb(243, 243, 243);
  font-weight: 600;
}
</style>