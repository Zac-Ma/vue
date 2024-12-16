<template>
  <div class="home">
    <el-container>
      <el-header style="height: 15%;">
        <MyHeader></MyHeader>
        <MyNavigationBar fa-msg="进度管理"></MyNavigationBar>
      </el-header>

      <el-main v-if="isLogin">
        <el-table v-loading="loading" :data="projectBaseInfoList" style="margin-top: 5rem;" :key="rendertable">
          <el-table-column label="项目id" align="center" prop="projectId" />
          <el-table-column label="项目名称" align="center" prop="projectName" />
          <el-table-column label="立项时间" align="center" prop="createTime" width="180">
            <template slot-scope="scope">
              <span>{{ parseTime(scope.row.createTime, '{y}-{m}-{d}') }}</span>
            </template>
          </el-table-column>
          <el-table-column label="负责人" align="center" prop="contacts" />
          <el-table-column label="项目类型" align="center" prop="projectType">
            <template slot-scope="scope">
              <dict-tag :options="dict.type.app_project_type" :value="scope.row.projectType" />
            </template>
          </el-table-column>
          <el-table-column label="进度" align="center" prop="process" />
          <el-table-column label="计划开始时间" align="center" prop="beginTime" width="180">
            <template slot-scope="scope">
              <span>{{ parseTime(scope.row.beginTime, '{y}-{m}-{d}') }}</span>
            </template>
          </el-table-column>
          <el-table-column label="计划完成时间" align="center" prop="endTime" width="180">
            <template slot-scope="scope">
              <span>{{ parseTime(scope.row.endTime, '{y}-{m}-{d}') }}</span>
            </template>
          </el-table-column>

          <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
            <template slot-scope="scope">
              <el-button size="mini" type="text" icon="el-icon-edit" @click="gotoDetail(scope.row)">详情</el-button>
              <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)">删除</el-button>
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
import { listProjectBaseInfo, getProjectBaseInfo, delProjectBaseInfo, addProjectBaseInfo, updateProjectBaseInfo } from "@/api/project/projectBaseInfo";

import { getInfo } from '@/api/login'
import { listCompanyInformation } from "@/api/company/CompanyInformation";

import { listProjectInvestDetail, getProjectInvestDetail, delProjectInvestDetail, addProjectInvestDetail, updateProjectInvestDetail } from "@/api/project/projectInvestDetail";
import { listProjectInvestPlan, getProjectInvestPlan, delProjectInvestPlan, addProjectInvestPlan, updateProjectInvestPlan } from "@/api/project/projectInvestPlan";

export default {
  dicts: ['app_project_type', 'app_province', 'app_company_type', 'app_company_level', 'app_county', 'app_project_nature', 'app_unit_type', 'app_city', 'app_relevant_department'],
  data() {
    return {
      rendertable: null,
      // 遮罩层
      loading: true,
      // 选中数组
      ids: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 项目管理表格数据
      projectBaseInfoList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 数字化现状时间范围
      daterangeBeginTime: [],
      // 数字化现状时间范围
      daterangeEndTime: [],
      // 数字化现状时间范围
      daterangeRegistrTime: [],
      // 数字化现状时间范围
      daterangeCreateTime: [],
      // 数字化现状时间范围
      daterangeUpdateTime: [],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        projectCode: null,
        companyName: null,
        creditCode: null,
        projectName: null,
        projectType: null,
        projectNature: null,
        beginTime: null,
        endTime: null,
        expectedInvestment: null,
        city: null,
        relevantDepartment: null,
        unitType: null,
        companyType: null,
        registrTime: null,
        companyLevel: null,
        operatingRevenue: null,
        productValue: null,
        rdCost: null,
        informationSystemCost: null,
        contacts: null,
        contactNumber: null,
        contactsEmail: null,
        businessAddress: null,
        constructionAddress: null,
        peopleNumber: null,
        computerPeopleNumber: null,
        bachelorDegreeNumber: null,
        intermediateTitleNumber: null,
        basicInformation: null,
        digitalTransformation: null,
        digitalSituation: null,
        createTime: null,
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
      this.$router.push(`/industrialProject/projectAllInfo?id=${row.id}`)
    },


    /** 查询项目管理列表 */
    getList() {
      this.loading = true;
      this.queryParams.params = {};

      getInfo().then(res => {
        if (res.code == 200) {
          this.queryParams.creditCode = res.user.creditCode

          this.isLogin = true
        }
        

        return listProjectBaseInfo(this.queryParams)

      }).then(response => {
        this.projectBaseInfoList = response.rows;
        this.total = response.total;


        //计算每个项目进度
        for (let x = 0; x < this.projectBaseInfoList.length; x++) {
          //计算一个项目进度
          listProjectInvestPlan({ creditCode: this.queryParams.creditCode, projectId: this.projectBaseInfoList[x].projectId }).then(response => {
            let projectInvestPlanList = response.rows;

            //计算每一年的实际投资
            for (let i = 0; i < projectInvestPlanList.length; i++) {
              projectInvestPlanList[i].fundAmountSum = 0;
            }
            listProjectInvestDetail({ creditCode: this.queryParams.creditCode, projectId: this.projectBaseInfoList[x].projectId }).then(res => {
              for (let i = 0; i < projectInvestPlanList.length; i++) {
                for (let j = 0; j < res.rows.length; j++) {
                  if (res.rows[j].year == projectInvestPlanList[i].year) {
                    projectInvestPlanList[i].fundAmountSum += res.rows[j].fundAmount;
                  }
                }
              }

              //计算
              let sum1 = 0
              let sum2 = 0
              for (let i = 0; i < projectInvestPlanList.length; i++) {
                sum1 += projectInvestPlanList[i].fundAmount;
              }
              for (let i = 0; i < projectInvestPlanList.length; i++) {
                sum2 += projectInvestPlanList[i].fundAmountSum;
              }

              this.projectBaseInfoList[x].process = isNaN(Math.round(sum2 / sum1 * 100)) ? '0%' : Math.round(sum2 / sum1 * 100) + '%';
              //为了更新视图
              this.rendertable = Math.random()

              this.loading = false;
            });

          })
        }



        this.loading = false;
      })

    },


    /** 删除按钮操作 */
    handleDelete(row) {
      const ids = row.id || this.ids;
      this.$modal.confirm('是否确认删除项目管理编号为"' + ids + '"的数据项？').then(function () {
        return delProjectBaseInfo(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => { });
    },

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
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 3rem;

    .left {
      width: 25%;
      height: 5rem;
      background-color: rgb(243, 245, 249);
      display: flex;
      justify-content: space-evenly;
      align-items: center;

      >div {
        width: 25%;
        font-size: 1.1rem;
        line-height: 5rem;
        text-align: center;
        padding: 0 1rem;
        cursor: pointer;
      }

      .active {
        background-color: rgb(3, 102, 241);
        color: white;
        border-radius: 1rem;
      }
    }

    .right {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;

      .cg {
        border: 1px solid rgb(147, 189, 249);
        border-radius: 1rem;
        text-align: center;
        padding: 0.5rem 1rem;
        cursor: pointer;
        color: rgb(3, 102, 241);
        margin-bottom: 2rem;
      }

      .gd {
        cursor: pointer;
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