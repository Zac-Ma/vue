<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="项目类型ID" prop="projectTypeId">
        <el-input v-model="queryParams.projectTypeId" placeholder="请输入项目类型ID" clearable
          @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="项目类型名称" prop="projectTypeName">
        <el-input v-model="queryParams.projectTypeName" placeholder="请输入项目类型名称" clearable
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
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="handleAdd"
          v-hasPermi="['project:projectEvaluationTemplate:add']">新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="success" plain icon="el-icon-edit" size="mini" :disabled="single" @click="handleUpdate"
          v-hasPermi="['project:projectEvaluationTemplate:edit']">修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="danger" plain icon="el-icon-delete" size="mini" :disabled="multiple" @click="handleDelete"
          v-hasPermi="['project:projectEvaluationTemplate:remove']">删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="warning" plain icon="el-icon-download" size="mini" @click="handleExport"
          v-hasPermi="['project:projectEvaluationTemplate:export']">导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="projectEvaluationTemplateList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="id" align="center" prop="id" />
      <el-table-column label="项目类型ID" align="center" prop="projectTypeId" />
      <el-table-column label="项目类型名称" align="center" prop="projectTypeName" />
      <el-table-column label="行业分类" align="center" prop="industryType">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_project_industry_type" :value="scope.row.industryType" />
        </template>
      </el-table-column>
      <el-table-column label="指标分类" align="center" prop="indicatorType" />
      <el-table-column label="指标名称" align="center" prop="indicatorName" />
      <el-table-column label="指标单位" align="center" prop="indicatorUnit" />
      <el-table-column label="参考内容" align="center" prop="referenceContent" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button size="mini" type="text" icon="el-icon-edit" @click="handleUpdate(scope.row)"
            v-hasPermi="['project:projectEvaluationTemplate:edit']">修改</el-button>
          <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)"
            v-hasPermi="['project:projectEvaluationTemplate:remove']">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
      @pagination="getList" />

    <!-- 添加或修改项目评估模板管理对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="98%" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <!-- <el-form-item label="项目类型ID" prop="projectTypeId">
          <el-input v-model="form.projectTypeId" placeholder="请输入项目类型ID" />
        </el-form-item>
        <el-form-item label="项目类型名称" prop="projectTypeName">
          <el-input v-model="form.projectTypeName" placeholder="请输入项目类型名称" />
        </el-form-item> -->
        <el-form-item label="项目类型名称" prop="projectTypeName">
          <el-select v-model="form.projectTypeName" placeholder="请选择项目" @change="selectChange">
            <el-option v-for="item in options" :key="item.id" :label="item.projectName" :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="行业分类" prop="industryType">
          <el-select v-model="form.industryType" placeholder="请选择行业分类">
            <el-option v-for="dict in dict.type.app_project_industry_type" :key="dict.value" :label="dict.label"
              :value="dict.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="指标分类" prop="indicatorType">
          <el-select v-model="form.indicatorType" placeholder="请选择指标分类" @change="selectChange2">
            <el-option v-for="item in options2" :key="item.id" :label="item.indicatorTypeName" :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="指标名称" prop="indicatorName">
          <el-input v-model="form.indicatorName" placeholder="请输入指标名称" />
        </el-form-item>
        <el-form-item label="指标单位" prop="indicatorUnit">
          <el-input v-model="form.indicatorUnit" placeholder="请输入指标单位" />
        </el-form-item>
        <el-form-item label="参考内容">
          <editor v-model="form.referenceContent" :min-height="192" />
        </el-form-item>
        <el-form-item label="用途说明" prop="remark">
          <el-input v-model="form.remark" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="点击次数" prop="clickCount">
          <el-input v-model="form.clickCount" placeholder="请输入点击次数" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { listProjectEvaluationTemplate, getProjectEvaluationTemplate, delProjectEvaluationTemplate, addProjectEvaluationTemplate, updateProjectEvaluationTemplate } from "@/api/project/projectEvaluationTemplate";

import { listProjectInfo } from "@/api/project/projectInfo";

import { listProjectEvaluationIndicatorType } from "@/api/project/projectEvaluationIndicatorType";

export default {
  name: "ProjectEvaluationTemplate",
  dicts: ['app_project_industry_type'],
  data() {
    return {
      options: [],
      projectName: '',

      options2: [],
      indicatorType: '',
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
      // 项目评估模板管理表格数据
      projectEvaluationTemplateList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        projectTypeId: null,
        projectTypeName: null,
        industryType: null,
        indicatorType: null,
        indicatorName: null,
        indicatorUnit: null,
        referenceContent: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
      }
    };
  },
  created() {
    this.getList();
  },
  mounted() {
    listProjectInfo({
      pageNum: 1,
      pageSize: 1000,
    }).then(response => {
      this.options = response.rows;

    });


    listProjectEvaluationIndicatorType({
      pageNum: 1,
      pageSize: 1000,
    }).then(response => {
      console.log(response);
      this.options2 = response.rows;

    });

  },
  methods: {
    selectChange(value) {
      this.form.projectTypeId = value
      for (let i = 0; i < this.options.length; i++) {
        if (this.options[i].id == value) {
          this.form.projectTypeName = this.options[i].projectName
          this.form.projectCode = this.options[i].projectCode
        }
      }
    },
    selectChange2(value) {
      for (let i = 0; i < this.options2.length; i++) {
        if (this.options2[i].id == value) {
          this.form.indicatorType = this.options2[i].indicatorTypeName
        }
      }
    },
    /** 查询项目评估模板管理列表 */
    getList() {
      this.loading = true;
      listProjectEvaluationTemplate(this.queryParams).then(response => {
        this.projectEvaluationTemplateList = response.rows;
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
        projectTypeId: null,
        projectTypeName: null,
        industryType: null,
        indicatorType: null,
        indicatorName: null,
        indicatorUnit: null,
        referenceContent: null,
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
      this.title = "添加项目评估模板管理";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getProjectEvaluationTemplate(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改项目评估模板管理";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateProjectEvaluationTemplate(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addProjectEvaluationTemplate(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除项目评估模板管理编号为"' + IDs + '"的数据项？').then(function () {
        return delProjectEvaluationTemplate(IDs);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => { });
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('project/projectEvaluationTemplate/export', {
        ...this.queryParams
      }, `projectEvaluationTemplate_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
