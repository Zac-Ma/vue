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
      <el-form-item label="资料名称" prop="fileName">
        <el-input v-model="queryParams.fileName" placeholder="请输入资料名称" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="资料类型" prop="fileType">
        <el-select v-model="queryParams.fileType" placeholder="请选择资料类型" clearable>
          <el-option v-for="dict in dict.type.app_project_file_type" :key="dict.value" :label="dict.label"
            :value="dict.value" />
        </el-select>
      </el-form-item>
      <!-- <el-form-item label="资料类型名称" prop="fileTypeName">
        <el-select v-model="queryParams.fileTypeName" placeholder="请选择资料类型名称" clearable>
          <el-option
            v-for="dict in dict.type.app_project_file_type"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item> -->
      <el-form-item label="资料来源" prop="source">
        <el-input v-model="queryParams.source" placeholder="请输入资料来源" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <!-- <el-form-item label="流程节点ID" prop="flowCodeId">
        <el-input
          v-model="queryParams.flowCodeId"
          placeholder="请输入流程节点ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="流程节点名称" prop="flowNodeName">
        <el-input
          v-model="queryParams.flowNodeName"
          placeholder="请输入流程节点名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="有效起始日期">
        <el-date-picker
          v-model="daterangeBeginTime"
          style="width: 240px"
          value-format="yyyy-MM-dd"
          type="daterange"
          range-separator="-"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
        ></el-date-picker>
      </el-form-item>
      <el-form-item label="有效结束时间">
        <el-date-picker
          v-model="daterangeEndTime"
          style="width: 240px"
          value-format="yyyy-MM-dd"
          type="daterange"
          range-separator="-"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
        ></el-date-picker>
      </el-form-item>
      <el-form-item label="创建人部门ID" prop="departmentId">
        <el-input
          v-model="queryParams.departmentId"
          placeholder="请输入创建人部门ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="创建人部门" prop="departmentName">
        <el-input
          v-model="queryParams.departmentName"
          placeholder="请输入创建人部门"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="下载次数" prop="downloadCount">
        <el-input
          v-model="queryParams.downloadCount"
          placeholder="请输入下载次数"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="点击次数" prop="clickCount">
        <el-input
          v-model="queryParams.clickCount"
          placeholder="请输入点击次数"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item> -->
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="handleAdd"
          v-hasPermi="['project:projectAttachFile:add']">新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="success" plain icon="el-icon-edit" size="mini" :disabled="single" @click="handleUpdate"
          v-hasPermi="['project:projectAttachFile:edit']">修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="danger" plain icon="el-icon-delete" size="mini" :disabled="multiple" @click="handleDelete"
          v-hasPermi="['project:projectAttachFile:remove']">删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="warning" plain icon="el-icon-download" size="mini" @click="handleExport"
          v-hasPermi="['project:projectAttachFile:export']">导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="projectAttachFileList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="id" align="center" prop="id" />
      <el-table-column label="公司名称" align="center" prop="companyName" />
      <el-table-column label="统一社会信用代码" align="center" prop="creditCode" />
      <!-- <el-table-column label="项目ID" align="center" prop="projectId" /> -->
      <el-table-column label="项目编码" align="center" prop="projectCode" />
      <el-table-column label="资料名称" align="center" prop="fileName" />
      <!-- <el-table-column label="资料存储位置" align="center" prop="filePath" /> -->
      <el-table-column label="资料类型" align="center" prop="fileType">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_project_file_type" :value="scope.row.fileType" />
        </template>
      </el-table-column>
      <!-- <el-table-column label="资料类型名称" align="center" prop="fileTypeName">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_project_file_type" :value="scope.row.fileTypeName"/>
        </template>
      </el-table-column> -->
      <el-table-column label="资料来源" align="center" prop="source" />
      <!-- <el-table-column label="流程节点ID" align="center" prop="flowCodeId" />
      <el-table-column label="流程节点名称" align="center" prop="flowNodeName" />
      <el-table-column label="创建人部门ID" align="center" prop="departmentId" />
      <el-table-column label="创建人部门" align="center" prop="departmentName" /> -->
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button size="mini" type="text" icon="el-icon-edit" @click="handleUpdate(scope.row)"
            v-hasPermi="['project:projectAttachFile:edit']">修改</el-button>
          <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)"
            v-hasPermi="['project:projectAttachFile:remove']">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
      @pagination="getList" />

    <!-- 添加或修改项目档案对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="80%" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="120px">
        <el-form-item label="公司名称" prop="companyName">
          <el-input v-model="form.companyName" placeholder="请输入公司名称" />
        </el-form-item>
        <el-form-item label="统一社会信用代码" prop="creditCode">
          <el-input v-model="form.creditCode" placeholder="请输入统一社会信用代码" />
        </el-form-item>
        <el-form-item label="项目ID" prop="projectId">
          <el-input v-model="form.projectId" placeholder="请输入项目ID" />
        </el-form-item>
        <el-form-item label="项目编码" prop="projectCode">
          <el-input v-model="form.projectCode" placeholder="请输入项目编码" />
        </el-form-item>
        <el-form-item label="资料名称" prop="fileName">
          <el-input v-model="form.fileName" placeholder="请输入资料名称" />
        </el-form-item>
        <el-form-item label="选择文件" prop="filePath">
          <file-upload v-model="form.filePath" />
        </el-form-item>
        <el-form-item label="资料类型" prop="fileType">
          <el-select v-model="form.fileType" placeholder="请选择资料类型">
            <el-option v-for="dict in dict.type.app_project_file_type" :key="dict.value" :label="dict.label"
              :value="parseInt(dict.value)"></el-option>
          </el-select>
        </el-form-item>
        <!-- <el-form-item label="资料类型名称" prop="fileTypeName">
          <el-select v-model="form.fileTypeName" placeholder="请选择资料类型名称">
            <el-option
              v-for="dict in dict.type.app_project_file_type"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item> -->
        <el-form-item label="资料来源" prop="source">
          <el-input v-model="form.source" placeholder="请输入资料来源" />
        </el-form-item>
        <!-- <el-form-item label="流程节点ID" prop="flowCodeId">
          <el-input v-model="form.flowCodeId" placeholder="请输入流程节点ID" />
        </el-form-item>
        <el-form-item label="流程节点名称" prop="flowNodeName">
          <el-input v-model="form.flowNodeName" placeholder="请输入流程节点名称" />
        </el-form-item> -->
        <el-form-item label="有效起始日期" prop="beginTime">
          <el-date-picker clearable v-model="form.beginTime" type="date" value-format="yyyy-MM-dd"
            placeholder="请选择有效起始日期">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="有效结束时间" prop="endTime">
          <el-date-picker clearable v-model="form.endTime" type="date" value-format="yyyy-MM-dd" placeholder="请选择有效结束时间">
          </el-date-picker>
        </el-form-item>
        <!-- <el-form-item label="创建人部门ID" prop="departmentId">
          <el-input v-model="form.departmentId" placeholder="请输入创建人部门ID" />
        </el-form-item>
        <el-form-item label="创建人部门" prop="departmentName">
          <el-input v-model="form.departmentName" placeholder="请输入创建人部门" />
        </el-form-item>
        <el-form-item label="下载次数" prop="downloadCount">
          <el-input v-model="form.downloadCount" placeholder="请输入下载次数" />
        </el-form-item>
        <el-form-item label="点击次数" prop="clickCount">
          <el-input v-model="form.clickCount" placeholder="请输入点击次数" />
        </el-form-item> -->
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { listProjectAttachFile, getProjectAttachFile, delProjectAttachFile, addProjectAttachFile, updateProjectAttachFile } from "@/api/project/projectAttachFile";

export default {
  name: "ProjectAttachFile",
  dicts: ['app_project_file_type'],
  data() {
    return {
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
      // 项目档案表格数据
      projectAttachFileList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 点击次数时间范围
      daterangeBeginTime: [],
      // 点击次数时间范围
      daterangeEndTime: [],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        companyName: null,
        creditCode: null,
        projectId: null,
        projectCode: null,
        fileName: null,
        filePath: null,
        fileType: null,
        fileTypeName: null,
        source: null,
        flowCodeId: null,
        flowNodeName: null,
        beginTime: null,
        endTime: null,
        departmentId: null,
        departmentName: null,
        downloadCount: null,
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
  methods: {
    /** 查询项目档案列表 */
    getList() {
      this.loading = true;
      this.queryParams.params = {};
      if (null != this.daterangeBeginTime && '' != this.daterangeBeginTime) {
        this.queryParams.params["beginBeginTime"] = this.daterangeBeginTime[0];
        this.queryParams.params["endBeginTime"] = this.daterangeBeginTime[1];
      }
      if (null != this.daterangeEndTime && '' != this.daterangeEndTime) {
        this.queryParams.params["beginEndTime"] = this.daterangeEndTime[0];
        this.queryParams.params["endEndTime"] = this.daterangeEndTime[1];
      }
      listProjectAttachFile(this.queryParams).then(response => {
        this.projectAttachFileList = response.rows;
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
        fileName: null,
        filePath: null,
        fileType: null,
        fileTypeName: null,
        source: null,
        flowCodeId: null,
        flowNodeName: null,
        beginTime: null,
        endTime: null,
        departmentId: null,
        departmentName: null,
        createBy: null,
        createTime: null,
        updateBy: null,
        updateTime: null,
        downloadCount: null,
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
      this.daterangeBeginTime = [];
      this.daterangeEndTime = [];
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
      this.title = "添加项目档案";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getProjectAttachFile(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改项目档案";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateProjectAttachFile(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addProjectAttachFile(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除项目档案编号为"' + IDs + '"的数据项？').then(function () {
        return delProjectAttachFile(IDs);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => { });
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('project/projectAttachFile/export', {
        ...this.queryParams
      }, `projectAttachFile_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
