<template>
  <div class="home">
    <el-container>
      <el-header style="height: 15%;">
        <MyHeaderMobile></MyHeaderMobile>

        <div class="tou">
          <div class="cc">数字化服务商</div>
          <div class="ll">健全政府服务保障,助力产业高质量发展</div>
          <div class="ss">
            <!-- 模糊查询 -->
            <el-input placeholder="请输入需求名称/需求信息" v-model="input2" @keyup.native.enter="search">
              <i slot="suffix" class="el-icon-search" @click="search"></i>
            </el-input>
          </div>
          <div class="rm">
            热门搜索:<span v-for="(item, i) in hot">{{ item.content }}</span>
          </div>
        </div>

        <MyNavigationBarMobile></MyNavigationBarMobile>
      </el-header>

      <el-main>
        <div class="txq">
            <button @click="$router.push(`/publicService/needDetail`)">提需求</button>
          </div>

        <div class="query">
          <div class="cont">为您找到<span>{{ count }}</span>条符合条件的需求</div>
          <div class="sort">
            <div @click="shenjiangxu('ID', 0)">
              <span>默认</span>
              <img v-if="isShenxu1" src="@/assets/icon/shenxu.svg">
              <img v-else src="@/assets/icon/jiangxu.svg">
            </div>
            <div @click="shenjiangxu('click_count', 1)">
              <span>浏览量</span>
              <img v-if="isShenxu2" src="@/assets/icon/shenxu.svg">
              <img v-else src="@/assets/icon/jiangxu.svg">
            </div>
            <div @click="shenjiangxu('create_time', 2)">
              <span>发布时间</span>
              <img v-if="isShenxu3" src="@/assets/icon/shenxu.svg">
              <img v-else src="@/assets/icon/jiangxu.svg">
            </div>
          </div>
        </div>

        <div class="th">
          <div class="th1">企业logo</div>
          <!-- <div class="th2">所属产业链</div>
          <div class="th3">县市区</div> -->
          <div class="th4">企业名称</div>
          <div class="th5">数字化转型需求</div>
          <!-- <div class="th6">联系人</div>
          <div class="th7">联系方式</div> -->
          <div class="th8">操作</div>
        </div>
        <div v-for="(item, i) in companyList" class="list">
          <div class="d1">
            <img :src="'/api'+item.enterpriseLogo" alt="">
          </div>
          <!-- <div class="d2">{{ selectDictLabel(dict.type.app_industry,item.industry) }}</div>
          <div class="d3">{{ item.companyPosition }}</div> -->
          <div class="d4">{{ item.companyName }}</div>
          <div class="d5">{{ item.digitalDemand }}</div>
          <!-- <div class="d6">{{ item.contact }}</div>
          <div class="d7">{{ item.contactPhone }}</div> -->
          <div class="d8">
            <button @click="$router.push(`/publicService/needMessage?id=${item.id}`)">我要留言</button>
          </div>
        </div>

        <!-- 分页器 -->
        <el-pagination small style="margin: 10px 0" @size-change="handleSizeChange" @current-change="handleCurrentChange"
          :current-page="pageNum" :page-size="pageSize" background layout="->,total, prev, pager, next, jumper"
          :total="count">
        </el-pagination>

      </el-main>

      <el-footer style="height: 5%;">
        <!-- <div class="fff">
          <MyFoot></MyFoot>
        </div>
        <div class="g">

        </div> -->
        <div class="foots">
          <MyFootsMobile></MyFootsMobile>
        </div>
      </el-footer>
    </el-container>
  </div>
</template>

<script>
import MyHeaderMobile from '@/components/menhu/MyHeaderMobile.vue'
import MyNavigationBarMobile from '@/components/menhu/MyNavigationBarMobile.vue'
import MyFoot from '@/components/menhu/MyFoot.vue'
import MyFootsMobile from '@/components/menhu/MyFootsMobile.vue'
import { searchByCondition, hotSearch } from '@/api/menhu/need'
import { selectDictLabel, selectDictLabels } from '@/utils/ruoyi'

export default {
  data() {
    return {
      hot: [],
      input2: '',

      isShenxu1: true,
      isShenxu2: true,
      isShenxu3: true,
      orderColumnName: 'order_id',
      orderAsc: 'desc',

      count: 0,
      companyData: {},
      companyList: [],
      pageNum: 1,
      pageSize: 10
    }

  },
  dicts: ['app_industry'],
  //引入组件
  components: {
    MyFootsMobile,
    MyFoot,
    MyHeaderMobile,
    MyNavigationBarMobile
  },
  methods: {
    //搜索
    search() {
      let params = {
        str: this.input2,
        pageNum: this.pageNum,
        pageSize: this.pageSize,
        orderColumnName: this.orderColumnName,
        orderAsc: this.orderAsc,
      }
      searchByCondition(params).then(response => {
        this.count = response.total
        this.companyData = response
        this.companyList = response.rows

      })

    },


    //切换升降序
    shenjiangxu(columnName, i) {
      this.orderColumnName = columnName

      if (this.orderAsc == 'asc')
        this.orderAsc = 'desc'
      else
        this.orderAsc = 'asc'

      // alert(this.orderColumnName +'  '+this.orderAsc)
      if (i == 0) {
        if (this.isShenxu1)
          this.isShenxu1 = false
        else
          this.isShenxu1 = true
      }
      if (i == 1) {
        if (this.isShenxu2)
          this.isShenxu2 = false
        else
          this.isShenxu2 = true
      }
      if (i == 2) {
        if (this.isShenxu3)
          this.isShenxu3 = false
        else
          this.isShenxu3 = true
      }

      let params = {
        str: this.input2,
        pageNum: this.pageNum,
        pageSize: this.pageSize,
        orderColumnName: this.orderColumnName,
        orderAsc: this.orderAsc,
      }
      // console.log(params);
      searchByCondition(params).then(response => {
        this.count = response.total
        this.companyData = response
        this.companyList = response.rows

      })

    },

    //翻页
    handleSizeChange(val) {
      // console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      this.pageNum = val

      let params = {
        str: this.input2,
        pageNum: this.pageNum,
        pageSize: this.pageSize,
        orderColumnName: this.orderColumnName,
        orderAsc: this.orderAsc,
      }
      searchByCondition(params).then(response => {
        // console.log(response);
        this.count = response.total
        this.companyData = response
        this.companyList = response.rows
  
      })
    }

  },

  mounted() {
    let params1 = {

    }
    hotSearch(params1).then(res => {
      this.hot = res.data
    })


    let params2 = {
      str: '',
      pageNum: this.pageNum,
      pageSize: this.pageSize,
      orderColumnName: this.orderColumnName,
      orderAsc: this.orderAsc,
    }
    searchByCondition(params2).then(response => {
      this.count = response.total
      this.companyData = response
      this.companyList = response.rows
    })

  }
}



</script>
<style lang="scss" scoped>
.home {
  background-color: #F4F5F7;
}

.el-header {
  width: 100%;

  margin: 0;
  padding: 0;


  .tou {
    width: 100%;
    height: 60rem;
    background-image: url(../../assets/img/bannerMobile.png);
    background-size: cover;
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
    align-items: center;

    .cc {
      width: 100%;
      font-size: 7rem;
      color: #fff;
      font-weight: bold;
      display: flex;
      margin-top: 5rem;
      justify-content: center;
      letter-spacing: 3px;
    }

    .ll {
      color: #fff;
      padding-top: 1rem;
      font-size: 4rem;
      letter-spacing: 1px;
    }

    .ss {
      width: 65rem;

      ::v-deep .el-input__inner {
        height: 10rem;
        position: relative;
      }

      i {
        position: absolute;
        top: 50%;
        right: 2rem;
        transform: translateY(-50%);
      }
    }

    .rm {
      color: #fff;
      font-size: 4rem;

      span {
        margin: 0 1rem;
      }
    }
  }
}

.el-main {
  width: 95%;
  margin: 0 auto;
  padding: 0;
  position: relative;

  .query {
    width: 100%;
    height: 15rem;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .cont {
      font-size: 5rem;

      span {
        color: #1492FF;
        padding: 0 0.3rem;
      }
    }

    .sort {
      display: flex;
      font-size: 5rem;

      div {
        display: flex;
        align-items: center;
        padding: 0 1rem;

        img {
          width: 6rem;
        }
      }
    }
  }

  .txq{
    text-align: right;
    margin: 3rem 0 0 0;
    button {
        width: 20%;
        height: 10rem;
        background-color: rgb(20, 146, 255);
        color: white;
        font-size: 4.5rem;
      }
  }
  .th {
    width: 100%;
    display: flex;
    justify-content: space-between;
    text-align: center;
    font-weight: bold;
    font-size: 2.5rem;
    margin-bottom: 1rem;

    .th1 {
      width: 20%;    
    }

    // .th2 {
    //   width: 10%;
    // }

    // .th3 {
    //   width: 7.5%;
    // }

    .th4 {
      width: 25%;
    }

    .th5 {
      width: 35%;
    }

    // .th6 {
    //   width: 7.5%;
    // }

    // .th7 {
    //   width: 10%;
    // }

    .th8 {
      width: 15%;
    }
  }

  .list {
    width: 100%;
    border-top: 1px solid #e9e9e9;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 0;
    text-align: center;
    font-size: 4rem;

    .d1 {
      width: 20%;

      img {
        width: 100%;
        // max-height: 15rem;
      }
    }

    // .d2 {
    //   width: 10%;
    //   padding: 0 1rem;
    // }

    // .d3 {
    //   width: 7.5%;
    //   padding: 0 1rem;
    // }

    .d4 {
      width: 25%;
      padding: 0 1rem;
    }

    .d5 {
      width: 35%;
      padding: 0 1rem;
    }

    // .d6 {
    //   width: 7.5%;
    //   padding: 0 1rem;
    // }

    // .d7 {
    //   width: 10%;
    //   padding: 0 1rem;
    // }

    .d8 {
      width: 15%;

      button {
        width: 90%;
        height: 8rem;
        background-color: rgb(20, 146, 255);
        color: white;
      }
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
</style>