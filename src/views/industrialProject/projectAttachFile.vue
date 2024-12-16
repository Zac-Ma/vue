<template>
  <div class="home">
    <el-container>
      <el-header style="height: 15%;">
        <MyHeader></MyHeader>
        <MyNavigationBar fa-msg="项目档案"></MyNavigationBar>
      </el-header>

      <el-main v-if="isLogin">

        <div class="f1">
          <div class="ss">
            <el-input placeholder="请输入材料名称" v-model="input" @keyup.native.enter="search">
              <i slot="suffix" class="el-icon-search" @click="search"></i>
            </el-input>
          </div>
        </div>

        <div class="f2" ref="nav">
          <div class="item active" @click="changeActive(0)">
            <div class="top">{{ total }}份</div>
            <div class="bottom">所有档案</div>
          </div>
          <div class="item" @click="changeActive(1)">
            <div class="top">{{ num1 }}份</div>
            <div class="bottom">立项阶段</div>
          </div>
          <div class="item" @click="changeActive(2)">
            <div class="top">{{ num2 }}份</div>
            <div class="bottom">立项审批</div>
          </div>
          <div class="item" @click="changeActive(3)">
            <div class="top">{{ num3 }}份</div>
            <div class="bottom">项目实施</div>
          </div>
          <div class="item" @click="changeActive(4)">
            <div class="top">{{ num4 }}份</div>
            <div class="bottom">竣工验收</div>
          </div>
          <div class="item" @click="changeActive(5)">
            <div class="top">{{ num5 }}份</div>
            <div class="bottom">资金兑付</div>
          </div>
        </div>

        <el-table v-loading="loading" :data="projectFileList">
          <el-table-column label="项目阶段" align="center" prop="businessType">
            <template slot-scope="scope">
              <dict-tag :options="dict.type.project_business_type" :value="scope.row.businessType" />
            </template>
          </el-table-column>
          <el-table-column label="材料名称" align="center" prop="fileName" />
          <el-table-column label="材料类型" align="center" prop="fileType">
            <template slot-scope="scope">
              <dict-tag :options="dict.type.app_project_file_type" :value="scope.row.fileType" />
            </template>
          </el-table-column>

          <el-table-column label="提交时间" align="center" prop="createTime" width="180">
            <template slot-scope="scope">
              <span>{{ parseTime(scope.row.createTime, '{y}-{m}-{d}') }}</span>
            </template>
          </el-table-column>

          <el-table-column label="材料来源" align="center" prop="source" />

          <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
            <template slot-scope="scope">
              <el-button size="mini" type="text" icon="el-icon-edit" @click="gotoDetail(scope.row)">详情</el-button>
              <el-button size="mini" type="text" @click="download(scope.row)">下载</el-button>
            </template>
          </el-table-column>
        </el-table>

        <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
          @pagination="getList" style="margin-bottom: 5rem;" />


      </el-main>

      <el-main v-else>
        <!-- <div class="noLogin">您尚未登录,请<span @click="$router.push(`/login`)">登录</span></div> -->

      </el-main>

      <el-footer style="height: 5%;">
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
import MyFoots from '@/components/menhu/MyFootsSon.vue'

import { listProjectAttachFile, getProjectAttachFile, delProjectAttachFile, addProjectAttachFile, updateProjectAttachFile } from "@/api/project/projectAttachFile";
import { getInfo } from '@/api/login'

export default {
  dicts: ['app_project_file_type', 'project_business_type'],
  data() {
    return {
      input: '',
      projectFileList: [],
      // 遮罩层
      loading: true,
      // 总条数
      total: 0,
      num1: 0,
      num2: 0,
      num3: 0,
      num4: 0,
      num5: 0,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
      },
      // 表单参数
      form: {},

      isLogin: false,

    };
  },
  components: {
    MyHeader,
    MyNavigationBar,
    MyFoots
  },
  created() {
    this.getList();
  },
  methods: {
    gotoDetail(row) {
      this.$router.push(`/industrialProject/projectAllInfo?id=${row.projectId}`)
    },

    //搜索
    search() {
      this.loading = true;
      this.queryParams.params = {};

      getInfo().then(res => {
        this.queryParams.fileName = this.input

        this.queryParams.creditCode = res.user.creditCode
        this.queryParams.projectId = this.$route.query.id

        return listProjectAttachFile(this.queryParams)

      }).then(response => {
        this.projectFileList = response.rows;
        this.total = response.total;
        this.loading = false;
      })
    },
    //切换
    changeActive(x) {
      for (let i = 0; i < this.$refs['nav'].children.length; i++) {
        if (i != x) {
          this.$refs['nav'].children[i].className = 'item'
        } else {
          this.$refs['nav'].children[i].className += ' active'
        }

      }

    },

    /** 查询项目档案列表 */
    getList() {
      this.loading = true;
      this.queryParams.params = {};

      getInfo().then(res => {
        if (res.code == 200) {
          this.queryParams.creditCode = res.user.creditCode
          this.queryParams.projectId = this.$route.query.id

          this.isLogin = true
        }


        return listProjectAttachFile(this.queryParams)

      }).then(response => {
        this.projectFileList = response.rows;
        this.total = response.total;
        this.loading = false;
      })

    },


    download(row) {
      window.open('/api' + row.filePath)
    }

  }
};
</script>
<style lang="scss" scoped>
.home {
  background-color: #fff;
}

.el-header {
  width: 100%;

  margin: 0;
  padding: 0;
}

.el-main {
  width: 80%;
  margin: 0 auto;


  .f1 {
    width: 100%;
    margin-top: 2rem;

    .ss {
      width: 50%;
      margin: 0 auto 2rem;
      position: relative;

      i {
        position: absolute;
        top: 50%;
        left: -2rem;
        transform: translateY(-50%);
        display: block;
      }
    }
  }

  .f2 {
    width: 80%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 2rem auto;

    .item {
      width: 15%;
      border: 1px solid #999;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;
      padding: 1rem 0;
      border-radius: 1rem;

      .top {
        color: rgb(0, 128, 255);
        font-size: 1.5rem;
      }

      .bottom {
        font-size: 0.7rem;
      }
    }

    .active {
      background-color: rgb(0, 128, 255);

      .top {
        color: white
      }

      .bottom {
        color: white
      }
    }
  }

}

.el-footer {
  margin: 0;
  padding: 0;

  .foots {
    width: 100%;
    height: 10rem;
    background-color: rgb(169, 209, 248);
  }
}

.active {
  background-color: #1492FF;
  color: white;
}

.title-css {
  cursor: pointer;
}

.noLogin {
  margin: 5rem 0;
  text-align: center;
  font-size: 2rem;

  span {
    color: #1492FF;
    cursor: pointer;
  }
}
</style>