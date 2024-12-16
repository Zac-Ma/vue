<template>
  <div class="home">
    <el-container>
      <el-header style="height: 15%;">
        <MyHeader></MyHeader>

        <MyNavigationBar fa-msg="数改需求"></MyNavigationBar>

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
          <div class="th2">所属产业链</div>
          <div class="th3">县市区</div>
          <div class="th4">企业名称</div>
          <div class="th5">数字化转型需求</div>
          <div class="th6">联系人</div>
          <div class="th7">联系方式</div>
          <div class="th8">操作</div>
        </div>
        <div v-for="(item, i) in companyList" class="list">
          <div class="d1">
            <img :src="'/api'+item.enterpriseLogo" alt="">
          </div>
          <div class="d2">{{ selectDictLabel(dict.type.app_industry,item.industry) }}</div>
          <div class="d3">{{ item.companyPosition }}</div>
          <div class="d4">{{ item.companyName }}</div>
          <div class="d5">{{ item.digitalDemand }}</div>
          <div class="d6">{{ item.contact }}</div>
          <div class="d7">{{ item.contactPhone }}</div>
          <div class="d8">
            <button @click="$router.push(`/publicService/needMessage?id=${item.id}`)">我要留言</button>
          </div>
        </div>

        <!-- 分页器 -->
        <el-pagination style="margin: 10px 0" @size-change="handleSizeChange" @current-change="handleCurrentChange"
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
    MyFoots,
    MyFoot,
    MyHeader,
    MyNavigationBar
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

  .query {
    width: 100%;
    height: 5rem;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .cont {
      font-size: 2rem;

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

  .txq{
    text-align: right;
    margin: 1rem 0;
    button {
        width: 10%;
        height: 4rem;
        background-color: rgb(20, 146, 255);
        color: white;
        font-size: 1.5rem;
      }
  }
  .th {
    width: 100%;
    display: flex;
    justify-content: space-between;
    text-align: center;
    font-weight: bold;
    font-size: 1.5rem;
    margin-bottom: 1rem;

    .th1 {
      width: 15%;    
    }

    .th2 {
      width: 10%;
    }

    .th3 {
      width: 7.5%;
    }

    .th4 {
      width: 15%;
    }

    .th5 {
      width: 25%;
    }

    .th6 {
      width: 7.5%;
    }

    .th7 {
      width: 10%;
    }

    .th8 {
      width: 10%;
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
    font-size: 12px;

    .d1 {
      width: 15%;

      img {
        width: 100%;
        // max-height: 15rem;
      }
    }

    .d2 {
      width: 10%;
      padding: 0 1rem;
    }

    .d3 {
      width: 7.5%;
      padding: 0 1rem;
    }

    .d4 {
      width: 15%;
      padding: 0 1rem;
    }

    .d5 {
      width: 25%;
      padding: 0 1rem;
    }

    .d6 {
      width: 7.5%;
      padding: 0 1rem;
    }

    .d7 {
      width: 10%;
      padding: 0 1rem;
    }

    .d8 {
      width: 10%;

      button {
        width: 75%;
        height: 4rem;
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