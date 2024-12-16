<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <!-- <el-form-item label="项目ID" prop="projectId">
        <el-input
          v-model="queryParams.projectId"
          placeholder="请输入项目ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item> -->
      <!-- <el-form-item label="项目编码" prop="projectCode">
        <el-input
          v-model="queryParams.projectCode"
          placeholder="请输入项目编码"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item> -->
      <el-form-item label="项目名称" prop="projectName">
        <el-input
          v-model="queryParams.projectName"
          placeholder="请输入项目名称"
          clearable
          style="width:400px"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="资料名称" prop="fileName">
        <el-input
          v-model="queryParams.fileName"
          placeholder="请输入资料名称"
          clearable
          style="width:400px"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="资料类型" prop="fileType">
        <el-select v-model="queryParams.fileType" placeholder="请选择资料类型" clearable>
          <el-option
            v-for="dict in dict.type.app_project_file_type"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <!-- <el-form-item label="资料类型名称" prop="fileTypeName">
        <el-input
          v-model="queryParams.fileTypeName"
          placeholder="请输入资料类型名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item> -->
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
      </el-form-item> -->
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
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          type="primary"
          plain
          icon="el-icon-plus"
          size="mini"
          @click="handleAdd"
          v-hasPermi="['project:projectDocumentTemplate:add']"
        >新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="el-icon-edit"
          size="mini"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['project:projectDocumentTemplate:edit']"
        >修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="el-icon-delete"
          size="mini"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['project:projectDocumentTemplate:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['project:projectDocumentTemplate:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="projectDocumentTemplateList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <!-- <el-table-column label="id" align="center" prop="id" /> -->
      <el-table-column label="项目ID" align="center" prop="projectId" />
      <el-table-column label="项目编码" align="center" prop="projectCode" />
      <el-table-column label="项目名称" align="center" prop="projectName" />
      <el-table-column label="资料名称" align="center" prop="fileName" />
      <!-- <el-table-column label="资料存储位置" align="center" prop="filePath" /> -->
      <el-table-column label="资料类型" align="center" prop="fileType">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_project_file_type" :value="scope.row.fileType"/>
        </template>
      </el-table-column>
      <el-table-column label="资料类型名称" align="center" prop="fileTypeName" />
      <!-- <el-table-column label="流程节点ID" align="center" prop="flowCodeId" /> -->
      <!-- <el-table-column label="流程节点名称" align="center" prop="flowNodeName" /> -->
      <el-table-column label="下载次数" align="center" prop="downloadCount" />
      <!-- <el-table-column label="点击次数" align="center" prop="clickCount" /> -->
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['project:projectDocumentTemplate:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['project:projectDocumentTemplate:remove']"
          >删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    
    <pagination
      v-show="total>0"
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    />

    <!-- 添加或修改项目文档模板对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="80%" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="120px">
        <el-form-item label="项目ID" prop="projectId">
          <el-input v-model="form.projectId" placeholder="请输入项目ID" :disabled="true"/>
        </el-form-item>
        <el-form-item label="项目编码" prop="projectCode">
          <el-input v-model="form.projectCode" placeholder="请输入项目编码" :disabled="true"/>
        </el-form-item>
        <el-form-item label="项目名称" prop="projectName">
          <el-input v-model="form.projectName" placeholder="请输入项目名称" :disabled="true" />
        </el-form-item>
        <el-form-item label="资料名称" prop="fileName">
          <el-input v-model="form.fileName" placeholder="请输入资料名称" />
        </el-form-item>
        <el-form-item label="选择模板" prop="filePath">
          <file-upload v-model="form.filePath"/>
        </el-form-item>
        <el-form-item label="资料类型" prop="fileType">
          <el-select v-model="form.fileType" placeholder="请选择资料类型">
            <el-option
              v-for="dict in dict.type.app_project_file_type"
              :key="dict.value"
              :label="dict.label"
              :value="parseInt(dict.value)"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="资料类型名称" prop="fileTypeName">
          <el-input v-model="form.fileTypeName" placeholder="请输入资料类型名称" />
        </el-form-item>
        <el-form-item label="流程节点ID" prop="flowCodeId">
          <el-input v-model="form.flowCodeId" placeholder="请输入流程节点ID" />
        </el-form-item>
        <el-form-item label="流程节点名称" prop="flowNodeName">
          <el-input v-model="form.flowNodeName" placeholder="请输入流程节点名称" />
        </el-form-item>
        <!-- <el-form-item label="下载次数" prop="downloadCount">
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
import { listProjectDocumentTemplate, getProjectDocumentTemplate, delProjectDocumentTemplate, addProjectDocumentTemplate, updateProjectDocumentTemplate } from "@/api/project/projectDocumentTemplate";

export default {
  name: "ProjectDocumentTemplate",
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
      // 项目文档模板表格数据
      projectDocumentTemplateList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        projectId: null,
        projectCode: null,
        projectName: null,
        fileName: null,
        filePath: null,
        fileType: null,
        fileTypeName: null,
        flowCodeId: null,
        flowNodeName: null,
        downloadCount: null,
        clickCount: null
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        projectId: [
          { required: true, message: "项目ID不能为空", trigger: "blur" }
        ],
        projectCode: [
          { required: true, message: "项目编码不能为空", trigger: "blur" }
        ],
        projectName: [
          { required: true, message: "项目名称不能为空", trigger: "blur" }
        ],
      }
    };
  },
  // mounted(){
  //   alert(this.$route.query.id);
  //     this.queryParams.pageNum = 1;
  //     this.queryParams.projectId= this.$route.query.id;
  //   this.getList();
  // },
  
  created() {
      this.queryParams.pageNum = 1;
      this.queryParams.projectId= this.$route.query.id;
      this.queryParams.projectCode= this.$route.query.projectCode;
      this.queryParams.projectName= this.$route.query.projectName;
    this.getList();
  },
  
watch: {
  // 监听路由参数id值是否变化
  '$route' (to, from) { //监听路由是否变化
    if(this.$route.query.id){// 判断条件1  判断传递值的变化
      //重新查询数据
       this.queryParams.pageNum = 1;
      this.queryParams.projectId= this.$route.query.id;
      this.queryParams.projectCode= this.$route.query.projectCode;
      this.queryParams.projectName= this.$route.query.projectName;
    this.getList();
    }
  } 
  
  } ,

  methods: {
    /** 查询项目文档模板列表 */
    getList() {
      this.loading = true;
      listProjectDocumentTemplate(this.queryParams).then(response => {
        this.projectDocumentTemplateList = response.rows;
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
        projectId: null,
        projectCode: null,
        projectName: null,
        fileName: null,
        filePath: null,
        fileType: null,
        fileTypeName: null,
        flowCodeId: null,
        flowNodeName: null,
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
      alert(this.$route.query.id);
      this.queryParams.pageNum = 1;
      this.queryParams.questionnaireId= this.$route.query.id;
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
      this.single = selection.length!==1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.form.projectId= this.$route.query.id;
      this.form.projectCode= this.$route.query.projectCode;
      this.form.projectName= this.$route.query.projectName;
      this.open = true;
      this.title = "添加项目文档模板";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getProjectDocumentTemplate(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改项目文档模板";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateProjectDocumentTemplate(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addProjectDocumentTemplate(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除项目文档模板编号为"' + IDs + '"的数据项？').then(function() {
        return delProjectDocumentTemplate(IDs);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('project/projectDocumentTemplate/export', {
        ...this.queryParams
      }, `projectDocumentTemplate_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
<style lang="scss" scoped>
  /* .el-input.is-disabled ::v-deep .el-input__inner {
    color: #606266;
    background-color: rgb(181, 14, 14);
  } */
  </style>
  