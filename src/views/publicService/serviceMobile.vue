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
            <el-input placeholder="请输入服务商名称/服务商地址/统一社会信用代码" v-model="input2" @keyup.native.enter="search">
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
        <ul v-if="isShowList">
          <li>
            <span>服务类别:</span>
            <button class="active" @click="clickButton1($event)">不限类别</button>
            <button v-for="(item, i) in condition1" @click="clickButton2($event)" :ref="'btnlb' + i"
              :id="i + 1 + 'btnlb'">{{ item.dictLabel }}</button>
            <div v-if="condition1.length == 5" class="more" @click="loadMore(1)">更多</div>
          </li>
          <li>
            <span>服务领域:</span>
            <button class="active" @click="clickButton1($event)">不限领域</button>
            <button v-for="(item, i) in condition2" @click="clickButton2($event)" :ref="'btnly' + i"
              :id="i + 1 + 'btnly'">{{ item.dictLabel }}
            </button>
            <div v-if="condition2.length == 5" class="more" @click="loadMore(2)">更多</div>
          </li>
          <li>
            <span>服务行业:</span>
            <button class="active" @click="clickButton1($event)">不限行业</button>
            <button v-for="(item, i) in condition3" @click="clickButton2($event)" :ref="'btnhy' + i"
              :id="i + 1 + 'btnhy'">{{ item.dictLabel }}</button>
            <div v-if="condition3.length == 5" class="more" @click="loadMore(3)">更多</div>
          </li>

        </ul>

        <div @click="showList" class="unfold">
          <span>{{ unfold }}</span>

          <img v-if="isShowList" src="@/assets/icon/shangjiantou.svg">
          <img v-else src="@/assets/icon/xiajiantou.svg">
        </div>

        <div v-if="selectedCondition.length != 0" class="yixuan">
          <span>已选条件:</span>
          <button v-for="(item, i) in selectedCondition" :key="i" @click="deleteCondition($event, item)">{{ item
            }}</button>
          <span class="clean" @click="reset">清空条件</span>
        </div>

        <!-- <div class="hr"></div> -->

        <div class="query">
          <div class="cont">为您找到<span>{{ count }}</span>条符合条件的企业</div>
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

        <div v-for="(item, i) in companyList" class="list"
          @click="openUrl(`/publicService/serviceDetailMobile?id=${item.id}&creditCode=${item.creditCode}`)">
          <img v-if="item.enterpriseLogo" :src="baseApi + item.enterpriseLogo" alt="">
          <div class="dt" v-else>{{ item.shortName }}</div>

          <div>
            <div class="d1"><span>{{ item.companyName }}</span>------{{ item.companyRegisteredAddress


              }}</div>
            <div class="d2">{{ item.natureOfBusiness
              }}</div>
            <div class="d3">企业标签:<div v-for="(item2, j) in label[i]">{{ item2 }}</div>
            </div>
          </div>

          <button
            @click="openUrl(`/publicService/serviceDetailMobile?id=${item.id}&creditCode=${item.creditCode}`)">查看详情</button>

        </div>

        <!-- 分页器 -->
        <el-pagination small style="margin:10px 0" @size-change="handleSizeChange" @current-change="handleCurrentChange"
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
import myaxios from '@/http/MyAxios.js'
import { searchByCondition, UploadCondition, hotSearch } from '@/api/menhu/service'

//找到除了前两个兄弟的其他兄弟dom
var findSibling = function (tag) {
  let parentEl = tag.parentNode;
  let childs = parentEl.children;
  let siblings = [];
  for (let i = 2; i <= childs.length - 1; i++) {
    if (childs[i] === tag) {
      continue;
    }
    siblings[siblings.length] = childs[i];
  }
  return siblings;
}
//找到其他兄弟dom和本人
var findSiblingAll = function (tag) {
  let parentEl = tag.parentNode;
  let childs = parentEl.children;
  let siblings = [];
  for (let i = 0; i <= childs.length - 1; i++) {
    // if (childs[i] === tag) {
    //   continue;
    // }
    siblings[siblings.length] = childs[i];
  }
  return siblings;
}

export default {
  data() {
    return {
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
      pageSize: 10,

      baseApi: process.env.VUE_APP_BASE_API
    }

  },
  //引入组件
  components: {
    MyFootsMobile,
    MyFoot,
    MyHeaderMobile,
    MyNavigationBarMobile
  },
  methods: {
    // 点击事件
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

    openUrl(url, e) {
      if (this.$route.path != url) {
        this.$router.push(url)
      }
    },

    //点击更多
    loadMore(i) {
      if (i == 1) {
        let params1 = {
          dictType: 'app_service_category',
          pageSize: 20,
        }
        UploadCondition(params1).then(response => {
          this.condition1 = response.rows
        })
      }
      if (i == 2) {
        let params1 = {
          dictType: 'app_service_area',
          pageSize: 20,
        }
        UploadCondition(params1).then(response => {
          this.condition2 = response.rows
        })
      }
      if (i == 3) {
        let params1 = {
          dictType: 'app_service_trade',
          pageSize: 20,
        }
        UploadCondition(params1).then(response => {
          this.condition3 = response.rows
        })
      }
    },

    //搜索
    search() {
      let params = {
        str: this.input2,
        arr1: this.selectedCondition1,
        arr2: this.selectedCondition2,
        arr3: this.selectedCondition3,
        pageNum: this.pageNum,
        pageSize: this.pageSize,
        corporateRole: '1',
      }
      searchByCondition(params).then(response => {
        this.count = response.total
        this.companyData = response
        this.companyList = response.rows
        for (let i = 0; i < response.rows.length; i++) {
          this.label[i] = response.rows[i].label.split(',')
        }
      })

    },


    //点击不限
    clickButton1(e) {
      if (!e.target.className) {
        e.target.className += 'active';

        // this.selectedCondition.push(e.target.innerText)

        let arr = findSibling(e.target)
        for (let i = 0; i < arr.length; i++) {
          arr[i].className = '';

          if (this.selectedCondition.indexOf(arr[i].innerText) != -1)
            this.selectedCondition.splice(this.selectedCondition.indexOf(arr[i].innerText), 1)
        }

      } else {
        e.target.className = '';

        this.selectedCondition.splice(this.selectedCondition.indexOf(e.target.innerText), 1)
      }

      //为传参
      if (e.target.parentElement.firstElementChild.innerText == '服务类别:') {
        if (e.target.className == 'active') this.selectedCondition1 = []
        else this.selectedCondition1 = []
      } else if (e.target.parentElement.firstElementChild.innerText == '服务领域:') {
        if (e.target.className == 'active') this.selectedCondition2 = []
        else this.selectedCondition2 = []
      } else if (e.target.parentElement.firstElementChild.innerText == '服务行业:') {
        if (e.target.className == 'active') this.selectedCondition3 = []
        else this.selectedCondition3 = []
      }

      // console.dir(this.selectedCondition1)
      // console.dir(this.selectedCondition2)
      // console.dir(this.selectedCondition3)
    },

    //点击不限以外
    clickButton2(e) {
      if (!e.target.className) {
        e.target.className += 'active';

        if (e.target.parentElement.firstElementChild.nextElementSibling.className == 'active')
          this.selectedCondition.splice(this.selectedCondition.indexOf(e.target.parentElement.firstElementChild.nextElementSibling.innerText), 1)

        e.target.parentElement.firstElementChild.nextElementSibling.className = ''

        this.selectedCondition.push(e.target.innerText)
      } else {
        e.target.className = '';
        this.selectedCondition.splice(this.selectedCondition.indexOf(e.target.innerText), 1)
      }

      //为传参
      if (e.target.parentElement.firstElementChild.innerText == '服务类别:') {
        if (e.target.className == 'active') {
          this.selectedCondition1.push(parseInt(e.target.id))
          // if (this.selectedCondition1.indexOf('不限类别') != -1)
          //   this.selectedCondition1.splice(this.selectedCondition1.indexOf('不限类别'), 1)
        }
        else this.selectedCondition1.splice(this.selectedCondition1.indexOf(parseInt(e.target.id)), 1)
      } else if (e.target.parentElement.firstElementChild.innerText == '服务领域:') {
        if (e.target.className == 'active') {
          this.selectedCondition2.push(parseInt(e.target.id))
          // if (this.selectedCondition2.indexOf('不限领域') != -1)
          //   this.selectedCondition2.splice(this.selectedCondition2.indexOf('不限领域'), 1)
        }
        else this.selectedCondition2.splice(this.selectedCondition2.indexOf(parseInt(e.target.id)), 1)
      } else if (e.target.parentElement.firstElementChild.innerText == '服务行业:') {
        if (e.target.className == 'active') {
          this.selectedCondition3.push(parseInt(e.target.id))
          // if (this.selectedCondition3.indexOf('不限行业') != -1)
          //   this.selectedCondition3.splice(this.selectedCondition3.indexOf('不限行业'), 1)
        }
        else this.selectedCondition3.splice(this.selectedCondition3.indexOf(parseInt(e.target.id)), 1)
      }
      // console.dir(this.selectedCondition1)
      // console.dir(this.selectedCondition2)
      // console.dir(this.selectedCondition3)
    },

    //展开
    showList() {
      this.isShowList = !this.isShowList;
      if (this.isShowList == false) {
        this.unfold = '展开'
      } else {
        this.unfold = '收起'
      }
    },

    //点击已选条件删除
    deleteCondition(e, item) {
      this.selectedCondition.splice(this.selectedCondition.indexOf(item), 1)

      //为传参

      for (let i = 0; i < 3; i++) {
        let arr = findSiblingAll(e.target.parentElement.parentElement.firstElementChild.firstElementChild)[i].children
        for (let j = 0; j < arr.length; j++) {
          if (e.target.innerText == arr[j].innerText && i == 0) {
            this.selectedCondition1.splice(this.selectedCondition1.indexOf(parseInt(e.target.id)), 1)
          }
          if (e.target.innerText == arr[j].innerText && i == 1) {
            this.selectedCondition2.splice(this.selectedCondition2.indexOf(parseInt(e.target.id)), 1)
          }
          if (e.target.innerText == arr[j].innerText && i == 2) {
            this.selectedCondition3.splice(this.selectedCondition3.indexOf(parseInt(e.target.id)), 1)
          }
        }
      }
      // console.dir(this.selectedCondition1)
      // console.dir(this.selectedCondition2)
      // console.dir(this.selectedCondition3)


      //去掉上方按钮激活样式
      let arr = [], arr2 = [], count = 0
      for (let i = 0; i < 3; i++) {
        arr2 = e.target.parentElement.parentElement.firstElementChild.children[i].innerText.split("\n")
        arr.push(...arr2)

        for (let j = 0; j < Array.from(e.target.parentElement.parentElement.firstElementChild.children[i].children).length; j++) {
          if (e.target.innerText == arr[count]) {
            e.target.parentElement.parentElement.firstElementChild.children[i].children[j].className = ''
            return
          }
          count++
        }
      }
    },

    //清空条件
    reset(e) {
      this.selectedCondition = []
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < Array.from(e.target.parentElement.parentElement.firstElementChild.children[i].children).length; j++) {
          e.target.parentElement.parentElement.firstElementChild.children[i].children[j].className = ''
        }
      }

      this.selectedCondition1 = []
      this.selectedCondition2 = []
      this.selectedCondition3 = []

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
        arr1: this.selectedCondition1,
        arr2: this.selectedCondition2,
        arr3: this.selectedCondition3,
        pageNum: this.pageNum,
        pageSize: this.pageSize,
        def: this.isShenxu1,
        click: this.isShenxu2,
        publish: this.isShenxu3,
        orderColumnName: this.orderColumnName,
        orderAsc: this.orderAsc,
        corporateRole: '1',
      }
      // console.log(params);
      searchByCondition(params).then(response => {
        this.count = response.total
        this.companyData = response
        this.companyList = response.rows
        for (let i = 0; i < response.rows.length; i++) {
          this.label[i] = response.rows[i].label.split(',')
        }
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
        arr1: this.selectedCondition1,
        arr2: this.selectedCondition2,
        arr3: this.selectedCondition3,
        pageNum: this.pageNum,
        pageSize: this.pageSize,
        def: this.isShenxu1,
        click: this.isShenxu2,
        publish: this.isShenxu3,
        orderColumnName: this.orderColumnName,
        orderAsc: this.orderAsc,
        corporateRole: '1',
      }
      searchByCondition(params).then(response => {
        // console.log(response);
        this.count = response.total
        this.companyData = response
        this.companyList = response.rows
        for (let i = 0; i < response.rows.length; i++) {
          this.label[i] = response.rows[i].label.split(',')
        }
      })
    }

  },

  mounted() {
    let params1 = {
      dictType: 'app_service_category'
    }
    UploadCondition(params1).then(response => {
      this.condition1 = response.rows.slice(0, 5)
    })
    params1 = {
      dictType: 'app_service_area'
    }
    UploadCondition(params1).then(response => {
      this.condition2 = response.rows.slice(0, 5)
    })
    params1 = {
      dictType: 'app_service_trade'
    }
    UploadCondition(params1).then(response => {
      this.condition3 = response.rows.slice(0, 5)
    })

    params1 = {

    }
    hotSearch(params1).then(res => {
      this.hot = res.data
    })


    let params2 = {
      str: '',
      arr1: [],
      arr2: [],
      arr3: [],
      pageNum: this.pageNum,
      pageSize: this.pageSize,
      orderColumnName: this.orderColumnName,
      orderAsc: this.orderAsc,
      corporateRole: '1',
    }
    searchByCondition(params2).then(response => {
      // console.log(response);
      this.count = response.total
      this.companyData = response
      this.companyList = response.rows
      for (let i = 0; i < response.rows.length; i++) {
        this.label[i] = response.rows[i].label.split(',')
      }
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

  ul {
    margin-top: 5rem 0;

    li {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      margin-top: 5px;

      span {
        font-size: 4rem;
        width: 15%;
        text-align: center;
        white-space: nowrap;
        // background-color: #2884F1;
        // color: #fff;
      }

      button {
        width: 25%;
        height: 10rem;
        margin: 0.5rem 1rem;
        cursor: pointer;
        font-size: 2.5rem;

        &:nth-child(3n + 5) {
          margin-left: 23.8rem;
        }

      }

      div {
        color: #1492FF;
        font-size: 4rem;
      }

    }
  }

  .unfold {
    width: 100%;
    height: 8rem;
    display: flex;
    justify-content: center;
    /* background-color: rgb(238, 238, 238); */

    span {
      display: inline-block;
      height: 8rem;
      font-size: 4rem;
      color: rgb(20, 146, 255);
      line-height: 8rem;
    }

    img {
      height: 2rem;

    }
  }

  .yixuan {
    span {
      font-size: 4rem;
    }

    button {
      height: 10rem;
      margin: 1rem 1rem;
      padding: 0 1rem;
      background-color: white;
      color: rgb(20, 146, 255);
      border: 1px dashed rgb(20, 146, 255);
      font-size: 4rem;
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

  .list {
    border-top: 1px solid #e9e9e9;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 0;
    cursor: pointer;

    img {
      width: 30%;
      // max-height: 15rem;
    }

    .dt {
      width: 30%;
      height: 30rem;
      background-color: #8CA3CD;
      color: #fff;
      font-size: 5rem;
      padding: 5rem 5rem 5rem 10rem;
      line-height: 10rem;
      letter-spacing: 1rem;
      border-radius: 5px;
    }


    >div {
      width: 40%;
      padding: 3rem 0;
      display: flex;
      flex-direction: column;
      justify-content: space-evenly;

      .d1 {
        color: #999;
        font-size: 4rem;

        span {
          font-size: 4rem;
          /* font-weight: bold; */
          color: black;
          padding-right: 1rem;
        }
      }

      .d2 {
        margin: 1rem 0;
        color: #999;
        font-size: 4rem;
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
        font-size: 4rem;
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
      width: 20%;
      height: 10rem;
      font-size: 4rem;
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
</style>
