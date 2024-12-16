<template>
  <div class="app-container home">
    <div class="row">
      <div class="bigtitle"><span class="line"></span>待办</div>
      <div class="flex1">
        <div class="item" v-for="(item, index) of data1" :key="index" style="cursor:pointer" @click="tofws(item)">
          <div class="flex1_title">{{ item.title }}</div>
          <div class="flex">
            <div>
              <div class="red cu">{{ item.wait }}</div>
              <div>{{ item.waitchina }}</div>
            </div>
            <div>
              <div class="cu"> {{ item.wait2 }}</div>
              <div>{{ item.waitchina2 }}</div>
            </div>
          </div>
        </div>

      </div>
    </div>
    <div class="row">
      <div class="bigtitle hand"><span class="line"></span>概况</div>
      <div class="flex1">
        <div class="item" v-for="(item, index) of data2" :key="index" style="cursor:pointer" @click="tofw()">



          <div style="marginBottom:15px">
            <span class="blue">{{ item.wait }}</span>



            <span>家</span>


          </div>
          <div>{{ item.waitchina }}</div>
        </div>
      </div>
    </div>
    <div class="row">
      <div class="bigtitle hand"><span class="line"></span>项目晾晒</div>
      <div class="table-box">
        <el-table :data="tableData" style="width: 100%">
          <el-table-column prop="date" label="服务商名称" align="center" width="280">
          </el-table-column>
          <el-table-column prop="name" label="服务商类别" align="center">
          </el-table-column>
          <el-table-column prop="address1" label="项目数量" align="center">
          </el-table-column>
          <el-table-column prop="address1" label="开工数量" align="center">
          </el-table-column>
          <el-table-column prop="address1" label="完工数量" align="center">
          </el-table-column>
          <el-table-column prop="address1" label="签订合同" align="center">
          </el-table-column>
          <el-table-column prop="address1" label="验收通过" align="center">
          </el-table-column>
          <el-table-column prop="address1" label="验收不通过" align="center">
          </el-table-column>
          <el-table-column prop="address" label="操作" width="180" align="center">
            <div style="color:#1086E5">查看项目清单</div>
          </el-table-column>
        </el-table>



        <el-pagination class="fy" @size-change="handleSizeChange" @current-change="handleCurrentChange"
          :current-page="currentPage" :page-sizes="[100, 200, 300, 400]" :page-size="100"
          layout="total, sizes, prev, pager, next, jumper" :total="400">
        </el-pagination>
      </div>
    </div>
    <div class="row">
      <div class="bigtitle hand"><span class="line"></span>区县项目统计</div>
      <div class="table-box">
        <el-table :data="tableData2" style="width: 100%">
          <el-table-column prop="countyName" label="区县" width="120" align="center">
          </el-table-column>
          <el-table-column prop="projectCount" label="试点企业" align="center">
            <!-- <template slot-scope="scope">
              <span>{{ stageType(scope.row.stage) }}</span>
            </template> -->
          </el-table-column>
          <el-table-column prop="stage1" label="立项阶段" align="center">
          </el-table-column>
          <el-table-column prop="stage2" label="入企诊断" align="center">
          </el-table-column>
          <el-table-column prop="stage3" label="方案设计" align="center">
          </el-table-column>
          <el-table-column prop="stage4" label="完成招标" align="center">
          </el-table-column>
          <el-table-column prop="stage5" label="签订合同" align="center">
          </el-table-column>
          <el-table-column prop="stage6" label="项目实施" align="center">
          </el-table-column>
          <el-table-column prop="stage7" label="项目验收" align="center">
          </el-table-column>
          <el-table-column prop="stage8" label="资金补贴"  align="center">
          </el-table-column>
          <el-table-column prop="stage9" label="项目完成"  align="center">
          </el-table-column>
          <el-table-column prop="address" label="操作" width="180" align="center">
            <div style="color:#1086E5">查看项目清单</div>
          </el-table-column>
        </el-table>



        <!-- <el-pagination class="fy" @size-change="handleSizeChange2" @current-change="handleCurrentChange2"
          :current-page="queryParams.currentPage" :page-sizes="[10, 20, 30, 40]" :page-size="10"
          layout="total, sizes, prev, pager, next, jumper" :total="queryParams.total">
        </el-pagination> -->
      </div>
    </div>
    <!-- <el-row class="row">

      <el-col :span="12">
        <div class="bigtitle hand"  @click="tofws2('数字化服务商情况')"><span class="line" ></span>数字化服务商情况</div>
        <ECharts :options="chartOptions1" style="height: 400px;" />

      </el-col>
      <el-col :span="12">
        <div class="bigtitle hand" @click="tofws2('数商服务项目情况')"><span class="line"></span>数商服务项目情况</div>
        <ECharts :options="chartOptions2" style="height: 400px;" />

      </el-col>

    </el-row> -->
    <el-row class="row">
      <div class="bigtitle hand" @click="tofws2()"><span class="line"></span>按行业统计</div>
      <el-col :span="12">
        <ECharts :options="chartOptions3" style="height: 450px;" />

      </el-col>
      <el-col :span="12">
        <div class="bigtitle hand" @click="tofws2()"><span class="line"></span>按区域统计</div>
        <ECharts :options="chartOptions4" style="height: 400px;" />

      </el-col>

    </el-row>
    <el-row class="row">

      <el-col :span="12">
        <div class="bigtitle hand" @click="tofws2()"><span class="line"></span>按阶段统计</div>
        <ECharts :options="chartOptions5" style="height: 400px;" />

      </el-col>
      <el-col :span="12">
        <div class="bigtitle hand" @click="tofws2()"><span class="line"></span>按规模统计</div>
        <ECharts :options="chartOptions6" style="height: 400px;" />

      </el-col>

    </el-row>

  </div>
</template>

<script>
import * as echarts from 'echarts';
import ECharts from '@/components/Echart';

import { countyCountList } from '../api/index'
export default {
  name: "Index",
  data() {
    return {
      dicts: ['app_project_stage', 'app_project_state'],

      tableData: [{
        date: '杭州海康威视数字技术股份有限公司',
        name: '总包服务商',
        address1: '1'
      }, {
        date: '明度智云（浙江）科技有限公司',
        name: '总包服务商',
        address1: '1'
      }, {
        date: '明度智云（浙江）科技有限公司',
        name: '总包服务商',
        address1: '1'
      }, {
        date: '明度智云（浙江）科技有限公司',
        name: '总包服务商',
        address1: '1'
      },],
      tableData2: [{
        date: '杭州海康威视数字技术股份有限公司',
        name: '总包服务商',
        address1: '1'
      }, {
        date: '明度智云（浙江）科技有限公司',
        name: '总包服务商',
        address1: '1'
      }, {
        date: '明度智云（浙江）科技有限公司',
        name: '总包服务商',
        address1: '1'
      }, {
        date: '明度智云（浙江）科技有限公司',
        name: '总包服务商',
        address1: '1'
      },],
      // 版本号
      version: "3.8.5",
      data1: [
        // { title: '服务商遗选审核', wait: '12', waitchina: '待审', wait2: '146', waitchina2: '已审' },
        { title: '立项审核', wait: '12', waitchina: '待审', wait2: '136', waitchina2: '已审' },
        { title: '遴选审核', wait: '0', waitchina: '待审', wait2: '136', waitchina2: '已审' },
        { title: '验收审核', wait: '12', waitchina: '待审', wait2: '136', waitchina2: '已审' },
        { title: '整改审核', wait: '12', waitchina: '待审', wait2: '136', waitchina2: '已审' },
        // { title: '项目补贴申请审核', wait: '0', waitchina: '待审', wait2: '0', waitchina2: '已审' }
      ],
      data2: [{ wait: '146', waitchina: '已入选' },
      { wait: '35', waitchina: '待审核' },
      { wait: '80', waitchina: '不通过' }
        // { wait: '84', waitchina: '综合评审' },
        // { wait: '0', waitchina: '公示' },
        // { wait: '146', waitchina: '中期评估' },
        // { wait: '0', waitchina: '年度考评' },
        // { wait: '14', waitchina: '服务整改' },
        // { wait: '20', waitchina: '正式退出' }
      ],
      queryParams1: {
        currentPage: 1,
        total: 0
      },
      // 查询参数
      queryParams: {
        currentPage: 1,
        total: 0
      },
      chartOptions1: {
        title: {
          text: '',
          subtext: '',
          left: 'center'
        },
        tooltip: {
          trigger: 'item'
        },
        legend: {
          orient: 'vertical',
          left: 'left'
        },
        series: [
          {
            name: '数字化服务商情况',
            type: 'pie',
            radius: '50%',
            data: [
              { value: 148, name: '正式入选' },
              { value: 35, name: '申请提交' },
              { value: 80, name: '资格预审' },
              { value: 84, name: '综合评审' },
              { value: 0, name: '公示' },
              { value: 14, name: '服务整改' },
              { value: 100, name: '正式退出' },
              { value: 200, name: '资格未通过' },
              { value: 20, name: '综评未通过' }
            ],
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)'
              }
            }
          }
        ]
      },
      chartOptions2: {
        title: {
          text: ''
        },
        tooltip: {
          trigger: 'item'
        },
        legend: {},
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        xAxis: {
          type: 'value',
          boundaryGap: [0, 0.01]
        },
        yAxis: {
          type: 'category',
          data: [

            '阿里云',
            '新华三',
            '杭州电信',
            '海康威视',
            '金蝶软件',
            '中控技术',
            '华为云',
            '钉钉',
            '用友软件',








          ]
        },
        series: [
          {
            name: '数商服务项目情况',
            type: 'bar',

            data: [8, 8, 12, 15, 17, 18, 19, 21, 26],
            label: {
              show: true, // 显示标签
              position: 'inside' // 标签位置，可以是'top'、'bottom'、'inside'等
            },

            itemStyle: {
              normal: {
                color: new echarts.graphic.LinearGradient(1, 1, 0, 1, [
                  { offset: 1, color: '#E70218' },
                  { offset: 0.5, color: '#9A0164' },
                  { offset: 0, color: '#1900E6' }
                ]),
                barBorderRadius: [30, 30, 30, 30], // 圆角设置
                shadowColor: 'rgba(0, 0, 0, .5)', // 阴影颜色
                shadowBlur: 10 // 阴影大小
              }

            },

          }
        ]
      },

      chartOptions4: {
        tooltip: {
          trigger: 'item'
        },
        xAxis: {
          type: 'category',
          data: [
            '上城区',
            '拱墅区',
            '西湖区',
            '滨江区',
            '萧山区',
            '余杭区',
            '富阳区',
            '临安区',
            '临平区',
            '钱塘区'
          ]
        },
        yAxis: {
          type: 'value'
        },
        series: [
          {
            name: '项目区域分布',
            data: [20, 25, 68, 45, 113, 61, 48, 29, 43, 48],
            itemStyle: {
              normal: {
                color: new echarts.graphic.LinearGradient(
                  0,
                  0,
                  1,
                  0,
                  [
                    { offset: 0, color: '#0000FF' }, // 渐变起点颜色（蓝色）
                    { offset: 1, color: '#ADD8E6' } // 渐变终点颜色（浅蓝色）
                  ],
                  false
                ),
                barBorderRadius: [30, 30, 30, 30], // 圆角设置
                shadowColor: 'rgba(0, 0, 0, .5)', // 阴影颜色
                shadowBlur: 10 // 阴影大小
              }
            },
            type: 'bar'
          }
        ]
      },
      chartOptions3: {
        tooltip: {
          trigger: 'item'
        },
        legend: {
          top: '5%',
          left: 'center'
        },
        series: [
          {
            name: '行业分类',
            type: 'pie',
            radius: ['40%', '70%'],
            center: ['50%', '70%'],
            clockwise: false, // 设置为false表示顺时针方向
            startAngle: 0, // 从左侧开始
            endAngle: 180, // 到右侧结束
            data: [
              { value: 126, name: '汽车零部件行业' },
              { value: 154, name: '生物医药及健康行业' },
              { value: 65, name: '通信设备制造行业' },
              { value: 20, name: '其他行业' }
            ],
            // label: {
            //   show: true,
            //   position: 'outside',
            //   formatter: '{b}: {c}'
            // }
          }
        ]
      },
      chartOptions6: {
        tooltip: {
          trigger: 'item'
        },
        legend: {
          top: '5%',
          left: 'center'
        },
        graphic: [
          {
            type: 'text',
            left: 'center',
            top: 'center',
            style: {
              text: '示例文字',
              textAlign: 'center',
              fill: '#fff'
            }
          }
        ],
        series: [
          {
            name: '项目规模分布',
            type: 'pie',
            radius: ['40%', '70%'],
            center: ['50%', '60%'],
            avoidLabelOverlap: false,
            padAngle: 5,
            itemStyle: {
              borderRadius: 10
            },
            label: {
              show: false,
              position: 'center'
            },
            emphasis: {
              label: {
                show: true,
                fontSize: 40,
                fontWeight: 'bold'
              }
            },
            labelLine: {
              show: true
            },
            data: [
              { value: 148, name: '0 - 50万' },
              { value: 130, name: '50 - 100万' },
              { value: 80, name: '100 - 200万' },
              { value: 84, name: '200 - 500万' },
              { value: 31, name: '500 - 1000万' },
              { value: 25, name: '1000 - 2000万' },
              { value: 30, name: '2000 - 5000万' },
              { value: 12, name: '5000以上' }
            ]
          }
        ]
      },
      chartOptions5: {
        tooltip: {
          trigger: 'item'
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        xAxis: [
          {
            type: 'category',
            data: ['立项申请', '项目审批', '方案可研', '招投标', '签订合同', '项目实施', '项目验收', '补贴申请', '补贴兑付', '项目结项'],
            axisTick: {
              alignWithLabel: true
            }
          }
        ],
        yAxis: [
          {
            type: 'value'
          }
        ],
        series: [
          {
            name: '项目推进阶',
            type: 'bar',
            barWidth: '60%',
            data: [10, 52, 100, 34, 35, 30, 20, 25, 10, 1],
            itemStyle: {
              normal: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  { offset: 0, color: '#21FF00' }, // 渐变起点颜色（绿色）
                  { offset: 1, color: '#008000' } // 渐变终点颜色（深绿色）
                ], false),
                barBorderRadius: [30, 30, 30, 30], // 圆角设置
                shadowColor: 'rgba(0, 0, 0, .5)', // 阴影颜色
                shadowBlur: 10 // 阴影大小
              }
            }
          }
        ]
      }
    }
  },
  components: { ECharts },
  created() { this.getlist() },
  methods: {
    stageType(type) {
      if (type == 0) {
        return '项目阶段'
      } else if (type == 1) {
        return '入企诊断'
      } else if (type == 2) {
        return '方案设计'
      } else if (type == 3) {
        return '完成招标'
      } else if (type == 4) {
        return '签订合同'
      } else if (type == 5) {
        return '项目实施'
      } else if (type == 6) {
        return '项目验收'
      } else if (type == 7) {
        return '资金补贴'
      } else {
        return '项目完成'
      }

    },
    // handleCurrentChange2(e) {
    //   // console.log(e, '333')
    //   this.queryParams.currentPage = e
    //   this.getlist()
    // },
    // handleSizeChange2(e) {
    //   this.queryParams.currentPage = e
    //   this.getlist()
    // },
    getlist() {
      countyCountList().then(res => {
      

        this.tableData2 = res.rows
        this.queryParams.total = res.total
 
      })
    },
    getData(data) {
      const mergedData = data.reduce((accumulator, current) => {
        // 查找 accumulator 中是否已经有相同 id 的对象
        const existing = accumulator.find(item => item.countyName === current.countyName);

        if (existing) {
          // 如果找到了，则累加 num
          existing.projectCount += current.projectCount;
        } else {
          // 如果没有找到，则将当前对象添加到 accumulator 中
          accumulator.push({ ...current });
        }

        return accumulator;
      }, []);
      console.log( mergedData, '9999')

    },
    tofws(item) {
      if (item.title == '服务商遗选审核' || item.title == '整改审核') {
        this.$router.push({ path: '/company/CompanyInformation' })
      } else {
        this.$router.push({ path: '/project/projectBaseInfo' })
      }

    },
    tofws2(item) {
      if (item == '数字化服务商情况' || item == '数商服务项目情况') {
        this.$router.push({ path: '/company/CompanyInformation' })
      } else {
        this.$router.push({ path: '/project/projectBaseInfo' })
      }

    },

    tofw() {
      this.$router.push({ path: '/company/CompanyInformation' })
    }
    ,
    getEchart() {



      // 创建ECharts实例
      // let myChart = echarts.init(document.getElementById('main'));
      // 设置图表配置项



      // option && myChart.setOption(option);

    },
    getEchart2() {



      // 创建ECharts实例
      let myChart = echarts.init(document.getElementById('main2'));
      // 设置图表配置项


      let option = {
        title: {
          text: '服务商统计',
          subtext: '全过程统计分析',
          left: 'center'
        },
        tooltip: {
          trigger: 'item'
        },
        legend: {
          orient: 'vertical',
          left: 'left'
        },
        series: [
          {
            name: 'Access From',
            type: 'category',
            radius: '50%',
            data: [
              { value: 1048, name: '综评未通过' },
              { value: 735, name: '正式入选' },
              { value: 580, name: '资格未通过' },
              { value: 484, name: '申请提交' },
              { value: 300, name: '资格预审' },
              { value: 300, name: '综合评审' },
              { value: 300, name: '公示' },
              { value: 300, name: '服务整改' }
            ],
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)'
              }
            }
          }
        ]
      }
      option && myChart.setOption(option);

    },
    goTarget(href) {
      window.open(href, "_blank");
    }
  }
};  
</script>

<style scoped lang="scss">
.table-box >>> .el-table .cell{
  text-align: center !important;
}
.home {

  background: #F6F6F6;
  min-height: 800px;

  .hand {
    cursor: pointer
  }

  blockquote {
    padding: 10px 20px;
    margin: 0 0 20px;
    font-size: 17.5px;
    border-left: 5px solid #eee;
  }

  hr {
    margin-top: 20px;
    margin-bottom: 20px;
    border: 0;
    border-top: 1px solid #eee;
  }

  .col-item {
    margin-bottom: 20px;
  }

  ul {
    padding: 0;
    margin: 0;
  }

  font-family: "open sans",
  "Helvetica Neue",
  Helvetica,
  Arial,
  sans-serif;
  font-size: 13px;
  color: #676a6c;
  overflow-x: hidden;

  ul {
    list-style-type: none;
  }

  h4 {
    margin-top: 0px;
  }

  h2 {
    margin-top: 10px;
    font-size: 26px;
    font-weight: 100;
  }

  p {
    margin-top: 10px;

    b {
      font-weight: 700;
    }
  }

  .update-log {
    ol {
      display: block;
      list-style-type: decimal;
      margin-block-start: 1em;
      margin-block-end: 1em;
      margin-inline-start: 0;
      margin-inline-end: 0;
      padding-inline-start: 40px;
    }
  }

  .flex {
    display: flex;
    justify-content: space-between;
    text-align: center;
  }

  .row {
    background: white;
    padding: 20px;
    margin-bottom: 10px;
    ;
  }

  .flex1 {
    display: flex;
    justify-content: space-around;

    .table-box {
      display: flex;

      // display: flex;
      flex-direction: column;

    }

    .el-pagination {
      width: 80% !important;
      float: right !important;
    }

  }

  .flex1_title {
    font-weight: bold;
    font-size: 18px;
    margin-bottom: 10px;
  }

  .line {
    display: block;
    width: 3px;
    margin-right: 5px;
    height: 15px;
    background: #0A5DBF;
  }

  .blue {
    font-size: 18px;
    font-weight: bold;
    margin-right: 20px;
    ;
    color: #0A5DBF;
    margin-bottom: 10px;
  }

  .red {

    color: #C12525
  }

  .cu {
    font-size: 18px;
    font-weight: bold;
    // margin-right: 20px;
    ;
  }

  .bigtitle {
    display: flex;
    margin-bottom: 20px;

  }



}
</style>
