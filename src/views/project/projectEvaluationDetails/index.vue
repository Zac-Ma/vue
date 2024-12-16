<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="公司名称" prop="companyName">
        <el-input v-model="queryParams.companyName" placeholder="请输入公司名称" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="统一社会信用代码" prop="creditCode">
        <el-input v-model="queryParams.creditCode" placeholder="请输入统一社会信用代码" clearable
          @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="项目ID" prop="projectId">
        <el-input v-model="queryParams.projectId" placeholder="请输入项目ID" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="项目编码" prop="projectCode">
        <el-input v-model="queryParams.projectCode" placeholder="请输入项目编码" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="项目名称" prop="projectName">
        <el-input v-model="queryParams.projectName" placeholder="请输入项目名称" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="项目分类ID" prop="projectTypeId">
        <el-input v-model="queryParams.projectTypeId" placeholder="请输入项目分类ID" clearable
          @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="项目分类名称" prop="projectTypeName">
        <el-input v-model="queryParams.projectTypeName" placeholder="请输入项目分类名称" clearable
          @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="行业分类" prop="industryType">
        <el-select v-model="queryParams.industryType" placeholder="请选择行业分类" clearable>
          <el-option v-for="dict in dict.type.app_project_industry_type" :key="dict.value" :label="dict.label"
            :value="dict.value" />
        </el-select>
      </el-form-item>
      <el-form-item label="指标分类" prop="indicatorType">
        <el-input v-model="queryParams.indicatorType" placeholder="请输入指标分类" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="指标名称" prop="indicatorName">
        <el-input v-model="queryParams.indicatorName" placeholder="请输入指标名称" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="指标单位" prop="indicatorUnit">
        <el-input v-model="queryParams.indicatorUnit" placeholder="请输入指标单位" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="完成值" prop="indicatorValue">
        <el-input v-model="queryParams.indicatorValue" placeholder="请输入完成值" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="同比波动" prop="increase">
        <el-input v-model="queryParams.increase" placeholder="请输入同比波动" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="年份" prop="year">
        <el-input v-model="queryParams.year" placeholder="请输入年份" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="年月" prop="month">
        <el-input v-model="queryParams.month" placeholder="请输入年月" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="专家评估值" prop="expertEvaluationValue">
        <el-input v-model="queryParams.expertEvaluationValue" placeholder="请输入专家评估值" clearable
          @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="专家评估波动值" prop="expertEvaluationIncrease">
        <el-input v-model="queryParams.expertEvaluationIncrease" placeholder="请输入专家评估波动值" clearable
          @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="评估批次" prop="evaluationBatch">
        <el-input v-model="queryParams.evaluationBatch" placeholder="请输入评估批次" clearable
          @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="点击次数" prop="clickCount">
        <el-input v-model="queryParams.clickCount" placeholder="请输入点击次数" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="handleAdd"
          v-hasPermi="['project:projectEvaluationDetails:add']">新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="success" plain icon="el-icon-edit" size="mini" :disabled="single" @click="handleUpdate"
          v-hasPermi="['project:projectEvaluationDetails:edit']">修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="danger" plain icon="el-icon-delete" size="mini" :disabled="multiple" @click="handleDelete"
          v-hasPermi="['project:projectEvaluationDetails:remove']">删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="warning" plain icon="el-icon-download" size="mini" @click="handleExport"
          v-hasPermi="['project:projectEvaluationDetails:export']">导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="projectEvaluationDetailsList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="id" align="center" prop="id" />
      <el-table-column label="公司名称" align="center" prop="companyName" />
      <el-table-column label="统一社会信用代码" align="center" prop="creditCode" />
      <el-table-column label="项目ID" align="center" prop="projectId" />
      <el-table-column label="项目编码" align="center" prop="projectCode" />
      <el-table-column label="项目名称" align="center" prop="projectName" />
      <el-table-column label="项目分类ID" align="center" prop="projectTypeId" />
      <el-table-column label="项目分类名称" align="center" prop="projectTypeName" />
      <el-table-column label="行业分类" align="center" prop="industryType">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_project_industry_type" :value="scope.row.industryType" />
        </template>
      </el-table-column>
      <el-table-column label="指标分类" align="center" prop="indicatorType" />
      <el-table-column label="指标名称" align="center" prop="indicatorName" />
      <el-table-column label="指标单位" align="center" prop="indicatorUnit" />
      <el-table-column label="完成值" align="center" prop="indicatorValue" />
      <el-table-column label="同比波动" align="center" prop="increase" />
      <el-table-column label="年份" align="center" prop="year" />
      <el-table-column label="年月" align="center" prop="month" />
      <el-table-column label="专家评估值" align="center" prop="expertEvaluationValue" />
      <el-table-column label="专家评估波动值" align="center" prop="expertEvaluationIncrease" />
      <el-table-column label="评估批次" align="center" prop="evaluationBatch" />
      <el-table-column label="用途说明" align="center" prop="remark" />
      <el-table-column label="点击次数" align="center" prop="clickCount" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button size="mini" type="text" icon="el-icon-edit" @click="handleUpdate(scope.row)"
            v-hasPermi="['project:projectEvaluationDetails:edit']">修改</el-button>
          <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)"
            v-hasPermi="['project:projectEvaluationDetails:remove']">删除</el-button>
          <el-button size="mini" type="text" icon="el-icon-edit" @click="handleUpdate2(scope.row)"
            v-hasPermi="['project:projectEvaluationExpertDetails:edit']">专家评分汇总</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
      @pagination="getList" />

    <!-- 添加或修改项目评估指标详情对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="98%" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px" :inline="true"
        style="width: 80%; margin: 0 auto;">
        <el-form-item label="公司名称" prop="companyName" style="width: 49%;">
          <el-input v-model="form.companyName" placeholder="请输入公司名称" />
        </el-form-item>
        <el-form-item label="统一社会信用代码" prop="creditCode" style="width: 49%;">
          <el-input v-model="form.creditCode" placeholder="请输入统一社会信用代码" />
        </el-form-item>
        <!-- <el-form-item label="项目ID" prop="projectId">
          <el-input v-model="form.projectId" placeholder="请输入项目ID" />
        </el-form-item>
        <el-form-item label="项目编码" prop="projectCode">
          <el-input v-model="form.projectCode" placeholder="请输入项目编码" />
        </el-form-item>
        <el-form-item label="项目名称" prop="projectName">
          <el-input v-model="form.projectName" placeholder="请输入项目名称" />
        </el-form-item>
        <el-form-item label="项目分类ID" prop="projectTypeId">
          <el-input v-model="form.projectTypeId" placeholder="请输入项目分类ID" />
        </el-form-item>
        <el-form-item label="项目分类名称" prop="projectTypeName">
          <el-input v-model="form.projectTypeName" placeholder="请输入项目分类名称" />
        </el-form-item> -->
        <el-form-item label="项目名称" prop="projectName" style="width: 49%;">
          <el-select v-model="form.projectName" placeholder="请选择项目" @change="selectChange">
            <el-option v-for="item in options" :key="item.id" :label="item.projectName" :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="行业分类" prop="industryType" style="width: 49%;">
          <el-select v-model="form.industryType" placeholder="请选择行业分类">
            <el-option v-for="dict in dict.type.app_project_industry_type" :key="dict.value" :label="dict.label"
              :value="dict.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="指标分类" prop="indicatorType" style="width: 49%;">
          <el-select v-model="form.indicatorType" placeholder="请选择指标分类" @change="selectChange2">
            <el-option v-for="item in options2" :key="item.id" :label="item.indicatorTypeName" :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="指标名称" prop="indicatorName" style="width: 49%;">
          <el-select v-model="form.indicatorName" placeholder="请选择指标名称" @change="selectChange3">
            <el-option v-for="item in options3" :key="item.id" :label="item.indicatorName" :value="item.indicatorName">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="指标单位" prop="indicatorUnit" style="width: 49%;">
          <el-input v-model="form.indicatorUnit" placeholder="请输入指标单位" />
        </el-form-item>
        <el-form-item label="完成值" prop="indicatorValue" style="width: 49%;">
          <el-input v-model="form.indicatorValue" placeholder="请输入完成值" />
        </el-form-item>
        <el-form-item label="同比波动" prop="increase" style="width: 49%;">
          <el-input v-model="form.increase" placeholder="请输入同比波动" />
        </el-form-item>
        <el-form-item label="评估描述" prop="evaluationDescription" style="width: 100%;">
          <el-input v-model="form.evaluationDescription" placeholder="请输入评估描述" type="textarea" style="width: 500%;"/>
        </el-form-item>
        <el-form-item label="年份" prop="year" style="width: 49%;">
          <el-input v-model="form.year" placeholder="请输入年份(例如2024)" />
        </el-form-item>
        <el-form-item label="年月" prop="month" style="width: 49%;">
          <el-input v-model="form.month" placeholder="请输入年月(例如202401)" />
        </el-form-item>
        <el-form-item label="系统评估描述" prop="systemEvaluationDescription" style="width: 100%;">
          <el-input v-model="form.systemEvaluationDescription" placeholder="请输入系统评估描述" type="textarea" style="width: 500%;"/>
        </el-form-item>
        <el-form-item label="专家评估值" prop="expertEvaluationValue" style="width: 49%;">
          <el-input v-model="form.expertEvaluationValue" placeholder="请输入专家评估值" />
        </el-form-item>
        <el-form-item label="专家评估波动值" prop="expertEvaluationIncrease" style="width: 49%;">
          <el-input v-model="form.expertEvaluationIncrease" placeholder="请输入专家评估波动值" />
        </el-form-item>
        <el-form-item label="专家评估描述" prop="expertEvaluationDescription" style="width: 100%;">
          <el-input v-model="form.expertEvaluationDescription" placeholder="请输入专家评估描述" type="textarea" style="width: 500%;"/>
        </el-form-item>
        <el-form-item label="评估批次" prop="evaluationBatch" style="width: 49%;">
          <el-input v-model="form.evaluationBatch" placeholder="请输入评估批次" />
        </el-form-item>
        <el-form-item label="用途说明" prop="remark" style="width: 49%;">
          <el-input v-model="form.remark" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="点击次数" prop="clickCount" style="width: 49%;">
          <el-input v-model="form.clickCount" placeholder="请输入点击次数" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>

    <!-- 专家评估汇总弹框 -->
    <el-dialog :title="title" :visible.sync="open2" width="98%" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px" :inline="true"
        style="width: 80%; margin: 0 auto;">
        <el-form-item style="width: 100%;">
          <div style="font-size: 1.5rem;font-weight: bold;">企业自评情况</div>
        </el-form-item>
        <el-form-item label="评估批次" prop="evaluationBatch" style="width: 100%;">
          <el-select v-model="form.evaluationBatch" placeholder="请选择评估批次" :disabled="true">
            <el-option v-for="item in options0" :key="item.value" :label="item.evaluationBatch" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="项目名称" prop="projectName" style="width: 49%;">
          <el-select v-model="form.projectName" placeholder="请选择项目" @change="selectChange" :disabled="true">
            <el-option v-for="item in options" :key="item.id" :label="item.projectName" :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="公司名称" prop="companyName" style="width: 49%;">
          <el-input v-model="form.companyName" placeholder="请输入公司名称" :disabled="true" />
        </el-form-item>
        <el-form-item label="行业分类" prop="industryType" style="width: 49%;">
          <el-select v-model="form.industryType" placeholder="请选择行业分类" :disabled="true">
            <el-option v-for="dict in dict.type.app_project_industry_type" :key="dict.value" :label="dict.label"
              :value="dict.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="指标分类" prop="indicatorType" style="width: 49%;">
          <el-select v-model="form.indicatorType" placeholder="请选择指标分类" @change="selectChange2" :disabled="true">
            <el-option v-for="item in options2" :key="item.id" :label="item.indicatorTypeName" :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="指标名称" prop="indicatorName" style="width: 49%;">
          <el-select v-model="form.indicatorName" placeholder="请选择指标名称" @change="selectChange3" :disabled="true">
            <el-option v-for="item in options3" :key="item.id" :label="item.indicatorName" :value="item.indicatorName">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="指标单位" prop="indicatorUnit" style="width: 49%;">
          <el-input v-model="form.indicatorUnit" placeholder="请输入指标单位" :disabled="true" />
        </el-form-item>
        <el-form-item label="完成值" prop="indicatorValue" style="width: 49%;">
          <el-input v-model="form.indicatorValue" placeholder="请输入完成值" :disabled="true" />
        </el-form-item>
        <el-form-item label="同比波动" prop="increase" style="width: 49%;">
          <el-input v-model="form.increase" placeholder="请输入同比波动" :disabled="true" />
        </el-form-item>


        <el-form-item style="width: 100%;">
          <div style="font-size: 1.5rem;font-weight: bold;">行业整体情况</div>
        </el-form-item>

        <el-form-item label="评估描述" prop="evaluationDescription" style="width: 100%;">
          <el-input v-model="form.evaluationDescription" placeholder="请输入评估描述" type="textarea" :disabled="true"
            style="width: 500%;" />
        </el-form-item>
        <el-form-item label="专家评估描述" prop="expertEvaluationDescription" style="width: 100%;">
          <el-input v-model="form.expertEvaluationDescription" placeholder="请输入专家评估描述" type="textarea"
            style="width: 500%;" />
        </el-form-item>

        <el-form-item label="专家评估值" prop="expertEvaluationValue" style="width: 49%;">
          <el-input v-model="form.expertEvaluationValue" placeholder="请输入专家评估值" />
        </el-form-item>
        <el-form-item label="专家评估波动值" prop="expertEvaluationIncrease" style="width: 49%;">
          <el-input v-model="form.expertEvaluationIncrease" placeholder="请输入专家评估波动值" />
        </el-form-item>


      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm2">确 定</el-button>
        <el-button @click="cancel2">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { listProjectEvaluationDetails, getProjectEvaluationDetails, delProjectEvaluationDetails, addProjectEvaluationDetails, updateProjectEvaluationDetails } from "@/api/project/projectEvaluationDetails";

import { listProjectBaseInfo } from "@/api/project/projectBaseInfo";

import { listProjectEvaluationTemplate } from "@/api/project/projectEvaluationTemplate";
import { listProjectEvaluationIndicatorType } from "@/api/project/projectEvaluationIndicatorType";

export default {
  name: "ProjectEvaluationDetails",
  dicts: ['app_project_industry_type'],
  data() {
    return {
      open2: false,
      options0: [
        {
          value: 0,
          evaluationBatch: '申报初评',
        },
        {
          value: 1,
          evaluationBatch: '第一次评估',
        },
        {
          value: 2,
          evaluationBatch: '第二次评估',
        },
        {
          value: 3,
          evaluationBatch: '第三次评估',
        },
      ],
      options: [],
      projectName: '',

      options2: [],
      indicatorType: '',

      options3: [],
      indicatorName: '',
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
      // 项目评估指标详情表格数据
      projectEvaluationDetailsList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        companyName: null,
        creditCode: null,
        projectId: null,
        projectCode: null,
        projectName: null,
        projectTypeId: null,
        projectTypeName: null,
        industryType: null,
        indicatorType: null,
        indicatorName: null,
        indicatorUnit: null,
        indicatorValue: null,
        increase: null,
        year: null,
        month: null,
        expertEvaluationValue: null,
        expertEvaluationIncrease: null,
        evaluationBatch: null,
        clickCount: null
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        companyName: [
          { required: true, message: "公司名称不能为空", trigger: "blur" }
        ],
        creditCode: [
          { required: true, message: "统一社会信用代码不能为空", trigger: "blur" }
        ],
      }
    };
  },
  created() {
    this.getList();
  },
  mounted() {
    listProjectBaseInfo({
      pageNum: 1,
      pageSize: 1000,
    }).then(response => {
      this.options = response.rows;

    });

    listProjectEvaluationIndicatorType({
      pageNum: 1,
      pageSize: 1000,
    }).then(response => {
      this.options2 = response.rows;
    });

  },

  methods: {

    selectChange(value) {
      this.form.projectId = value
      for (let i = 0; i < this.options.length; i++) {
        if (this.options[i].id == value) {
          this.form.projectName = this.options[i].projectName
          this.form.projectCode = this.options[i].projectCode
          this.form.projectTypeId = this.options[i].projectId
        }
      }
    },
    selectChange2(value) {
      for (let i = 0; i < this.options2.length; i++) {
        if (this.options2[i].id == value) {
          this.form.indicatorType = this.options2[i].indicatorTypeName
        }
      }

      //根据指标分类的选择加载指标
      listProjectEvaluationTemplate({
        pageNum: 1,
        pageSize: 1000,
        indicatorType: this.form.indicatorType
      }).then(response => {
        this.options3 = response.rows;
      });


    },
    selectChange3(value) {

    },

    /** 查询项目评估指标详情列表 */
    getList() {
      this.loading = true;
      listProjectEvaluationDetails(this.queryParams).then(response => {
        this.projectEvaluationDetailsList = response.rows;
        this.total = response.total;
        this.loading = false;
      });
    },
    // 取消按钮
    cancel() {
      this.open = false;
      this.reset();
    },
    // 表单重置
    reset() {
      this.form = {
        id: null,
        companyName: null,
        creditCode: null,
        projectId: null,
        projectCode: null,
        projectName: null,
        projectTypeId: null,
        projectTypeName: null,
        industryType: null,
        indicatorType: null,
        indicatorName: null,
        indicatorUnit: null,
        indicatorValue: null,
        increase: null,
        evaluationDescription: null,
        year: null,
        month: null,
        systemEvaluationDescription: null,
        expertEvaluationValue: null,
        expertEvaluationIncrease: null,
        expertEvaluationDescription: null,
        evaluationBatch: null,
        createBy: null,
        createTime: null,
        updateBy: null,
        updateTime: null,
        remark: null,
        clickCount: null
      };
      this.resetForm("form");
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.handleQuery();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map(item => item.id)
      this.single = selection.length !== 1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加项目评估指标详情";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getProjectEvaluationDetails(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改项目评估指标详情";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateProjectEvaluationDetails(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addProjectEvaluationDetails(this.form).then(response => {
              this.$modal.msgSuccess("新增成功");
              this.open = false;
              this.getList();
            });
          }
        }
      });
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const IDs = row.id || this.ids;
      this.$modal.confirm('是否确认删除项目评估指标详情编号为"' + IDs + '"的数据项？').then(function () {
        return delProjectEvaluationDetails(IDs);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => { });
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('project/projectEvaluationDetails/export', {
        ...this.queryParams
      }, `projectEvaluationDetails_${new Date().getTime()}.xlsx`)
    },


    //专家评分汇总
    handleUpdate2(row) {
      this.reset();
      const id = row.id || this.ids
      getProjectEvaluationDetails(id).then(response => {
        this.form = response.data;
        this.open2 = true;
        this.title = "专家评分汇总";
      });
    },

    // 取消按钮
    cancel2() {
      this.open2 = false;
      this.reset();
    },

    /** 提交按钮 */
    submitForm2() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          updateProjectEvaluationDetails(this.form).then(response => {
            this.$modal.msgSuccess("修改成功");
            this.open2 = false;
            this.getList();
          });
        }
      });
    },
  }
};
</script>
