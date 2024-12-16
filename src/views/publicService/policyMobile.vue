<template>
  <div class="home">
    <el-container>
      <el-header style="height: 15%;">
        <MyHeaderMobile></MyHeaderMobile>
        <MyNavigationBarMobile></MyNavigationBarMobile>

        <div class="tou">
          <div class="cc">企业数字化改造-政策支持</div>
          <div class="ll">健全政府服务保障,助力产业高质量发展</div>
          <div class="ss">
            <!-- 模糊查询 -->
            <el-input placeholder="请输入政策名称或内容" v-model="input2" @keyup.native.enter="search">
              <i slot="suffix" class="el-icon-search" @click="search"></i>
            </el-input>
          </div>
          <div class="rm">
            热门搜索:<span v-for="(item, i) in hot">{{ item.content }}</span>
          </div>
        </div>

      </el-header>

      <el-main>
        <ul v-if="isShowList">
          <li>
            <span>支持行业:</span>
            <button class="active" @click="clickButton1($event)">不限行业</button>
            <button v-for="(item, i) in condition1" @click="clickButton2($event)" :ref="'btnlb' + i"
              :id="i + 1 + 'btnlb'">{{ item.dictLabel }}</button>
            <div v-if="condition1.length == 5" class="more" @click="loadMore(1)">更多</div>
          </li>
          <li>
            <span>政策区域:</span>
            <button class="active" @click="clickButton1($event)">不限区域</button>
            <button v-for="(item, i) in condition2" @click="clickButton2($event)" :ref="'btnly' + i"
              :id="i + 1 + 'btnly'">{{ item.dictLabel }}
            </button>
            <div v-if="condition2.length == 5" class="more" @click="loadMore(2)">更多</div>
          </li>
          <li>
            <span>牵头部门:</span>
            <button class="active" @click="clickButton1($event)">不限部门</button>
            <button v-for="(item, i) in condition3" @click="clickButton2($event)" :ref="'btnhy' + i"
              :id="i + 1 + 'btnhy'">{{ item.dictLabel }}</button>
            <div v-if="condition3.length == 5" class="more" @click="loadMore(3)">更多</div>
          </li>
          <li>
            <span>申报状态:</span>
            <button class="active" @click="clickButton1($event)">不限状态</button>
            <button v-for="(item, i) in condition4" @click="clickButton2($event)" :ref="'btnlb' + i"
              :id="i + 1 + 'btnlb'">{{ item.dictLabel }}</button>
            <div v-if="condition4.length == 5" class="more" @click="loadMore(4)">更多</div>
          </li>
          <li>
            <span>政策分类:</span>
            <button class="active" @click="clickButton1($event)">不限分类</button>
            <button v-for="(item, i) in condition5" @click="clickButton2($event)" :ref="'btnly' + i"
              :id="i + 1 + 'btnly'">{{
                item.dictLabel }}
            </button>
            <div v-if="condition5.length == 5" class="more" @click="loadMore(5)">更多</div>
          </li>
          <li>
            <span>资金专项:</span>
            <button class="active" @click="clickButton1($event)">不限专项</button>
            <button v-for="(item, i) in condition6" @click="clickButton2($event)" :ref="'btnhy' + i"
              :id="i + 1 + 'btnhy'">{{
                item.dictLabel }}</button>
            <div v-if="condition6.length == 5" class="more" @click="loadMore(6)">更多</div>
          </li>
          <li>
            <span>标签:</span>
            <button class="active" @click="clickButton1($event)">不限标签</button>
            <button v-for="(item, i) in condition7" @click="clickButton2($event)" :ref="'btnhy' + i"
              :id="i + 1 + 'btnhy'">{{
                item.dictLabel }}</button>
            <div v-if="condition7.length == 5" class="more" @click="loadMore(7)">更多</div>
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
          <div class="cont">
            <div class="active" @click="change(1, $event)">政策支持清单({{ count }})</div>
            <!-- <div @click="change(2, $event)">政策法规(666)</div> -->
          </div>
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

        <div v-if="active == 1" class="f1">
          <div v-for="(item, i) in companyList" class="list"
            @click="openUrl(`/publicService/policyDetail?id=${item.id}`)">

            <div class="left">
              <div class="top">{{ item.name }}</div>
              <div class="bottom">
                <div>牵头部门: {{ selectDictLabel(dict.type.app_leading_department,item.leading) }}</div>
                <div>政策时效: {{ item.indate }}</div>
                <!-- <div>发布日期: {{ item.createTime.split(' ')[0] }}</div> -->
              </div>
            </div>
            <div class="center">
              <div class="price">{{ item.foundRange }}</div>
              <!-- <div>支持资金</div> -->
            </div>
            <button @click="openUrl(`/publicService/policyDetail?id=${item.id}`)">政策详情</button>

          </div>

          <!-- 分页器 -->
          <el-pagination small style="margin: 10px 0" @size-change="handleSizeChange" @current-change="handleCurrentChange"
            :current-page="pageNum" :page-size="pageSize" background layout="->,total, prev, pager, next, jumper"
            :total="count">
          </el-pagination>
        </div>

        <div v-if="active == 2" class="f2"></div>


      </el-main>

      <el-footer style="height: 5%;">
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
import { searchByCondition, UploadCondition, hotSearch } from '@/api/menhu/policy'
import { selectDictLabel, selectDictLabels } from '@/utils/ruoyi'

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
      input2: '',
      hot: [],
      isShowList: true,
      unfold: '收起',
      condition1: [],
      condition2: [],
      condition3: [],
      condition4: [],
      condition5: [],
      condition6: [],
      condition7: [],

      selectedCondition: [],
      selectedCondition1: [],
      selectedCondition2: [],
      selectedCondition3: [],
      selectedCondition4: [],
      selectedCondition5: [],
      selectedCondition6: [],
      selectedCondition7: [],
      isShenxu1: true,
      isShenxu2: true,
      isShenxu3: true,
      orderColumnName: 'order_id',
      orderAsc: 'desc',

      count: 0,
      companyData: {},
      companyList: [],
      pageNum: 1,
      pageSize: 10,

      active: 1,
    }

  },
  dicts: ['app_leading_department','app_support'],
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
          dictType: 'app_support',
          pageSize: 20,
        }
        UploadCondition(params1).then(response => {
          this.condition1 = response.rows
        })
      }
      if (i == 2) {
        let params1 = {
          dictType: 'app_policy_area',
          pageSize: 20,
        }
        UploadCondition(params1).then(response => {
          this.condition2 = response.rows
        })
      }
      if (i == 3) {
        let params1 = {
          dictType: 'app_leading_department',
          pageSize: 20,
        }
        UploadCondition(params1).then(response => {
          this.condition3 = response.rows
        })
      }
      if (i == 4) {
        let params1 = {
          dictType: 'app_declaration_status',
          pageSize: 20,
        }
        UploadCondition(params1).then(response => {
          this.condition4 = response.rows
        })
      }
      if (i == 5) {
        let params1 = {
          dictType: 'app_policy_classification',
          pageSize: 20,
        }
        UploadCondition(params1).then(response => {
          this.condition5 = response.rows
        })
      }
      if (i == 6) {
        let params1 = {
          dictType: 'app_special_fund',
          pageSize: 20,
        }
        UploadCondition(params1).then(response => {
          this.condition6 = response.rows
        })
      }
      if (i == 7) {
        let params1 = {
          dictType: 'app_label',
          pageSize: 20,
        }
        UploadCondition(params1).then(response => {
          this.condition7 = response.rows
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
        arr4: this.selectedCondition4,
        arr5: this.selectedCondition5,
        arr6: this.selectedCondition6,
        arr7: this.selectedCondition7,
        pageNum: this.pageNum,
        pageSize: this.pageSize
      }
      searchByCondition(params).then(response => {
        this.count = response.total
        this.companyData = response
        this.companyList = response.rows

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
      if (e.target.parentElement.firstElementChild.innerText == '支持行业:') {
        if (e.target.className == 'active') this.selectedCondition1 = []
        else this.selectedCondition1 = []
      } else if (e.target.parentElement.firstElementChild.innerText == '政策区域:') {
        if (e.target.className == 'active') this.selectedCondition2 = []
        else this.selectedCondition2 = []
      } else if (e.target.parentElement.firstElementChild.innerText == '牵头部门:') {
        if (e.target.className == 'active') this.selectedCondition3 = []
        else this.selectedCondition3 = []
      } else if (e.target.parentElement.firstElementChild.innerText == '申报状态:') {
        if (e.target.className == 'active') this.selectedCondition4 = []
        else this.selectedCondition4 = []
      } else if (e.target.parentElement.firstElementChild.innerText == '政策分类:') {
        if (e.target.className == 'active') this.selectedCondition5 = []
        else this.selectedCondition5 = []
      } else if (e.target.parentElement.firstElementChild.innerText == '资金专项:') {
        if (e.target.className == 'active') this.selectedCondition6 = []
        else this.selectedCondition6 = []
      } else if (e.target.parentElement.firstElementChild.innerText == '标签:') {
        if (e.target.className == 'active') this.selectedCondition7 = []
        else this.selectedCondition7 = []
      }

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
      if (e.target.parentElement.firstElementChild.innerText == '支持行业:') {
        if (e.target.className == 'active') {
          this.selectedCondition1.push(parseInt(e.target.id))
        }
        else this.selectedCondition1.splice(this.selectedCondition1.indexOf(parseInt(e.target.id)), 1)
      } else if (e.target.parentElement.firstElementChild.innerText == '政策区域:') {
        if (e.target.className == 'active') {
          this.selectedCondition2.push(parseInt(e.target.id))
        }
        else this.selectedCondition2.splice(this.selectedCondition2.indexOf(parseInt(e.target.id)), 1)
      } else if (e.target.parentElement.firstElementChild.innerText == '牵头部门:') {
        if (e.target.className == 'active') {
          this.selectedCondition3.push(parseInt(e.target.id))
        }
        else this.selectedCondition3.splice(this.selectedCondition3.indexOf(parseInt(e.target.id)), 1)
      } else if (e.target.parentElement.firstElementChild.innerText == '申报状态:') {
        if (e.target.className == 'active') {
          this.selectedCondition4.push(parseInt(e.target.id))
        }
        else this.selectedCondition4.splice(this.selectedCondition4.indexOf(parseInt(e.target.id)), 1)
      } else if (e.target.parentElement.firstElementChild.innerText == '政策分类:') {
        if (e.target.className == 'active') {
          this.selectedCondition5.push(parseInt(e.target.id))
        }
        else this.selectedCondition5.splice(this.selectedCondition5.indexOf(parseInt(e.target.id)), 1)
      } else if (e.target.parentElement.firstElementChild.innerText == '资金专项:') {
        if (e.target.className == 'active') {
          this.selectedCondition6.push(parseInt(e.target.id))
        }
        else this.selectedCondition6.splice(this.selectedCondition6.indexOf(parseInt(e.target.id)), 1)
      } else if (e.target.parentElement.firstElementChild.innerText == '标签:') {
        if (e.target.className == 'active') {
          this.selectedCondition7.push(parseInt(e.target.id))
        }
        else this.selectedCondition7.splice(this.selectedCondition7.indexOf(parseInt(e.target.id)), 1)
      }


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

      for (let i = 0; i < 7; i++) {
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
          if (e.target.innerText == arr[j].innerText && i == 3) {
            this.selectedCondition4.splice(this.selectedCondition4.indexOf(parseInt(e.target.id)), 1)
          }
          if (e.target.innerText == arr[j].innerText && i == 4) {
            this.selectedCondition5.splice(this.selectedCondition5.indexOf(parseInt(e.target.id)), 1)
          }
          if (e.target.innerText == arr[j].innerText && i == 5) {
            this.selectedCondition6.splice(this.selectedCondition6.indexOf(parseInt(e.target.id)), 1)
          }
          if (e.target.innerText == arr[j].innerText && i == 6) {
            this.selectedCondition7.splice(this.selectedCondition7.indexOf(parseInt(e.target.id)), 1)
          }
        }
      }


      //去掉上方按钮激活样式
      let arr = [], arr2 = [], count = 0
      for (let i = 0; i < 7; i++) {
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
      for (let i = 0; i < 7; i++) {
        for (let j = 0; j < Array.from(e.target.parentElement.parentElement.firstElementChild.children[i].children).length; j++) {
          e.target.parentElement.parentElement.firstElementChild.children[i].children[j].className = ''
        }
      }

      this.selectedCondition1 = []
      this.selectedCondition2 = []
      this.selectedCondition3 = []
      this.selectedCondition4 = []
      this.selectedCondition5 = []
      this.selectedCondition6 = []
      this.selectedCondition7 = []

    },

    change(i, e) {
      if (this.active != i) {
        e.target.className = 'active'
        this.active = i

        for (let j = 0; j < e.target.parentElement.children.length; j++) {
          if (e.target.parentElement.children[j] != e.target) {
            e.target.parentElement.children[j].className = ''
          }
        }
      }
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

      let params2 = {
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
      }
      searchByCondition(params2).then(response => {
        this.count = response.total
        this.companyData = response
        this.companyList = response.rows

      })
    }

  },

  mounted() {
    //加载热门搜索
    let params = {

    }
    hotSearch(params).then(res => {
      this.hot = res.data
    })

    let params1 = {
      dictType: 'app_support'
    }
    UploadCondition(params1).then(response => {
      this.condition1 = response.rows.slice(0, 5)
    })
    params1 = {
      dictType: 'app_policy_area'
    }
    UploadCondition(params1).then(response => {
      this.condition2 = response.rows.slice(0, 5)
    })
    params1 = {
      dictType: 'app_leading_department'
    }
    UploadCondition(params1).then(response => {
      this.condition3 = response.rows.slice(0, 5)
    })
    params1 = {
      dictType: 'app_declaration_status'
    }
    UploadCondition(params1).then(response => {
      this.condition4 = response.rows.slice(0, 5)
    })
    params1 = {
      dictType: 'app_policy_classification'
    }
    UploadCondition(params1).then(response => {
      this.condition5 = response.rows.slice(0, 5)
    })
    params1 = {
      dictType: 'app_special_fund'
    }
    UploadCondition(params1).then(response => {
      this.condition6 = response.rows.slice(0, 5)
    })
    params1 = {
      dictType: 'app_label'
    }
    UploadCondition(params1).then(response => {
      this.condition7 = response.rows.slice(0, 5)
    })



    let params2 = {
      pageNum: this.pageNum,
      pageSize: this.pageSize,
      orderColumnName: 'order_id',
      orderAsc: 'desc',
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

      .active {
        background-color: #1492FF;
        color: white;
      }

      div {
        font-size: 4rem;
        color: #1492FF;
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
    span{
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

  .f1 {
    .list {
      border-top: 1px solid #999;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem 0;
      cursor: pointer;

      .left {
        display: flex;
        flex-direction: column;
        margin-left: 5rem;
        width: 60%;

        .top {
          font-size: 4rem;
          /* font-weight: bold; */
          margin: 2rem 0;
          /* background-color: #1492FF; */
        }

        .bottom {
          display: flex;
          margin: 2rem 0;
          font-size: 2.5rem;

          >div {
            margin-right: 3rem;
          }
        }
      }

      .center {
        display: flex;
        flex-direction: column;

        >div {
          margin: 1rem 0;
        }

        .price {
          font-size: 4rem;
          font-weight: bold;
          color: rgb(255, 77, 12);
        }
      }


      button {
        width: 15%;
        height: 10rem;
        margin-right: 5rem;
        background-color: rgb(20, 146, 255);
        color: white;
        border-radius: 0.5rem;
        font-size: 4rem;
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


.title-css {

  cursor: pointer;
}
</style>