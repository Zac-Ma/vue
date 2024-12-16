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
      <el-main>
        <ul v-if="isShowList">
          <li>
            <span>服务类别:</span>
     
            <button class="active" @click="clickButton1($event)">不限类别</button>
            <button v-for="(item, i) in condition1" @click="clickButton2($event)" :ref="'btnlb' + i"
              :id="i + 1 + 'btnlb'">{{ item.dictLabel }}</button>
              <!-- <button v-for="(item, i) in condition1" @click="clickButton2($event)" >{{ item.dictLabel }}</button>  -->
            <div v-if="condition1.length == 9" class="more" @click="loadMore(1)">更多</div>
          </li>
          <li>
            <span>服务领域:</span>
            <button class="active" @click="clickButton1($event)">不限领域</button>
            <button v-for="(item, i) in condition2" @click="clickButton2($event)" :ref="'btnly' + i"
              :id="i + 1 + 'btnly'">{{ item.dictLabel }}
            </button>
       
            <div v-if="condition2.length == 9" class="more" @click="loadMore(2)">更多</div>
          </li>
          <li>
            <span>服务行业:</span>
            <button class="active" @click="clickButton1($event)">不限行业</button>
            <button v-for="(item, i) in condition3" @click="clickButton2($event)" :ref="'btnhy' + i"
              :id="i + 1 + 'btnhy'">{{ item.dictLabel }}</button>
            <div v-if="condition3.length == 9" class="more" @click="loadMore(3)">更多</div>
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
        <div class="pc" v-if="targetList.length > 0">

          <div class="flex-box" v-for="item in targetList" :key="item.id">
            <div class="cha" @click="cancel(item)">❌</div>
            <img v-if="item.enterpriseLogo" :src="'/api' + item.enterpriseLogo" alt="" style="width:90px">

            <div class="title">{{ item.shortName }}</div>
          </div>
          <div class="duibi" @click="todbDetail"> <span>对比 </span></div>


        </div>
        <!-- 海康图 -->
        <div v-for="(item, i) in companyList" class="list">
          <img @click="openUrl(`/publicService/serviceDetail?id=${item.id}&creditCode=${item.creditCode}`)"
            v-if="item.enterpriseLogo" :src="'/api' + item.enterpriseLogo" alt="">

          <div @click="openUrl(`/publicService/serviceDetail?id=${item.id}&creditCode=${item.creditCode}`)" class="dt"
            v-else>{{ item.shortName }}</div>
          <input type="checkbox" @change="handleCheckboxChange(item)" :value="item.id" v-model="selectedItems" />

          <div @click="openUrl(`/publicService/serviceDetail?id=${item.id}&creditCode=${item.creditCode}`)">
            <div class="d1"><span>{{ item.companyName }}</span>------{{ item.companyRegisteredAddress


              }}</div>
            <div class="d2">{{ item.natureOfBusiness
              }}</div>
            <div class="d3">企业标签:<div v-for="(item2, j) in label[i]">{{ item2 }}</div>
            </div>

          </div>

          <button
            @click="openUrl(`/publicService/serviceDetail?id=${item.id}&creditCode=${item.creditCode}`)">查看详情</button>

        </div>

        <!-- 分页器 -->
        <el-pagination style="margin-top: 10px" @size-change="handleSizeChange" @current-change="handleCurrentChange"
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

      // 选择的项
      selectedItems: [],
      targetList: [],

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
  methods: {
    todbDetail() {
      this.$router.push({ path: '/publicService/servicedbdetail', query: { targetList: this.targetList } })
    },
    handleCheckboxChange(item) {
      // Check if the item exists and has a valid id
      if (!item || !item.id) {
        console.warn("Invalid item");
        return;
      }

      // If the current item is selected, add it to the target list
      if (this.selectedItems.includes(item.id)) {
        // Check if the item is already in the target list
        if (!this.targetList.some(i => i.id === item.id)) {
          // Check if targetList has less than 4 items before adding
          if (this.targetList.length < 4) {
            this.targetList.push(item);
            console.log(`${item.id} 被添加到目标列表`); // Log to console
            // Optionally provide UI feedback here
          } else {
            this.$message.error('目标列表已满，无法添加')
            console.log(`目标列表已满，无法添加 ${item.id}`); // Log if the list is full
          }
        }
      } else {
        // If the item is not selected, remove it from the target list
        this.targetList = this.targetList.filter(i => i.id !== item.id);
        console.log(`${item.id} 从目标列表中移除`); // Log to console
        // Optionally provide UI feedback here
      }
    },
    cancel(item) {
      console.log(item, 'item')
      this.targetList = this.targetList.filter(i => i.id !== item.id);
      this.selectedItems = this.selectedItems.filter(i => i.id !== item.id);
    },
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
        batchCode: '2024',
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
        batchCode: '2024',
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
        batchCode: '2024',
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
      this.condition1 = response.rows.slice(0, 9)
    })
    params1 = {
      dictType: 'app_service_area'
    }
    UploadCondition(params1).then(response => {
      this.condition2 = response.rows.slice(0, 9)
    })
    params1 = {
      dictType: 'app_service_trade'
    }
    UploadCondition(params1).then(response => {
      this.condition3 = response.rows.slice(0, 9)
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
      batchCode: '2024',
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

.hide-scrollbar {
    overflow: hidden; /* 隐藏滚动条 */
}
.duibi {
  text-align: center;
  // position: fixed;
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
  top: 200px;
  min-height: 200px;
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
  width: 80%;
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

        &:nth-child(7) {
          margin-left: 7.3rem;
        }
        &:nth-child(12) {
          margin-left: 7.3rem;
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