<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="表名称" prop="tableCode">
        <el-input
          v-model="queryParams.tableCode"
          placeholder="请输入表名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="字段代码" prop="columnCode">
        <el-input
          v-model="queryParams.columnCode"
          placeholder="请输入字段代码"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="字段名称" prop="columnName">
        <el-input
          v-model="queryParams.columnName"
          placeholder="请输入字段名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="字段类型" prop="columnType">
        <el-input
          v-model="queryParams.columnType"
          placeholder="请输入字段类型"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="分级" prop="classification">
        <el-select v-model="queryParams.classification" placeholder="请选择分级" clearable>
          <el-option
            v-for="dict in dict.type.app_grade"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="分类" prop="grading">
        <el-select v-model="queryParams.grading" placeholder="请选择分类" clearable>
          <el-option
            v-for="dict in dict.type.app_classification"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <!-- <el-form-item label="专病库" prop="themeDataId">
        <el-input
          v-model="queryParams.themeDataId"
          placeholder="请输入专病库编码"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item> -->
      <el-form-item label="专病库" prop="themeDataName">
        <el-input
          v-model="queryParams.themeDataName"
          placeholder="请输入专病库名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="是否主键" prop="primaryKey">
        <el-input
          v-model="queryParams.primaryKey"
          placeholder="请输入是否主键"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="是否显示" prop="viewFlag">
        <el-select v-model="queryParams.viewFlag" placeholder="请选择是否显示" clearable>
          <el-option
            v-for="dict in dict.type.app_view_flag"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="是否脱敏" prop="hideFlag">
        <el-select v-model="queryParams.hideFlag" placeholder="请选择是否脱敏" clearable>
          <el-option
            v-for="dict in dict.type.app_encryption"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="创建时间" prop="createDate">
        <el-date-picker clearable
          v-model="queryParams.createDate"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择创建时间">
        </el-date-picker>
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
          v-hasPermi="['dataAssets:proTableColumns:add']"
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
          v-hasPermi="['dataAssets:proTableColumns:edit']"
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
          v-hasPermi="['dataAssets:proTableColumns:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['dataAssets:proTableColumns:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="proTableColumnsList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <!-- <el-table-column label="自增ID" align="center" prop="id" /> -->
      <!-- <el-table-column label="对应表id" align="center" prop="tableListId" /> -->
      <el-table-column label="表名称" align="center" prop="tableCode"  width="200"/>
      <el-table-column label="字段代码" align="center" prop="columnCode" />
      <el-table-column label="字段名称" align="center" prop="columnName" />
      <el-table-column label="字段类型" align="center" prop="columnType" />
      <el-table-column label="字段长度" align="center" prop="columnLength" />
      <el-table-column label="分级" align="center" prop="classification">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_grade" :value="scope.row.classification"/>
        </template>
      </el-table-column>
      <el-table-column label="分类" align="center" prop="grading">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_classification" :value="scope.row.grading"/>
        </template>
      </el-table-column>
      <el-table-column label="是否显示" align="center" prop="viewFlag">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_view_flag" :value="scope.row.viewFlag"/>
        </template>
      </el-table-column>
      <el-table-column label="是否脱敏" align="center" prop="hideFlag">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_encryption" :value="scope.row.hideFlag"/>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['dataAssets:proTableColumns:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['dataAssets:proTableColumns:remove']"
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

    <!-- 添加或修改数据字段管理对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="对应表id" prop="tableListId">
          <el-input v-model="form.tableListId" placeholder="请输入对应表id" />
        </el-form-item>
        <el-form-item label="表名称" prop="tableCode">
          <el-input v-model="form.tableCode" placeholder="请输入表名称" />
        </el-form-item>
        <el-form-item label="字段代码" prop="columnCode">
          <el-input v-model="form.columnCode" placeholder="请输入字段代码" />
        </el-form-item>
        <el-form-item label="字段名称" prop="columnName">
          <el-input v-model="form.columnName" placeholder="请输入字段名称" />
        </el-form-item>
        <el-form-item label="字段类型" prop="columnType">
          <el-input v-model="form.columnType" placeholder="请输入字段类型" />
        </el-form-item>
        <el-form-item label="字段长度" prop="columnLength">
          <el-input v-model="form.columnLength" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="关联表code" prop="linkTableCode">
          <el-input v-model="form.linkTableCode" placeholder="请输入关联表code" />
        </el-form-item>
        <el-form-item label="分级" prop="classification">
          <el-select v-model="form.classification" placeholder="请选择分级">
            <el-option
              v-for="dict in dict.type.app_grade"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="分类" prop="grading">
          <el-select v-model="form.grading" placeholder="请选择分类">
            <el-option
              v-for="dict in dict.type.app_classification"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="专病库编码" prop="themeDataId">
          <el-input v-model="form.themeDataId" placeholder="请输入专病库编码" />
        </el-form-item>
        <el-form-item label="专病库名称" prop="themeDataName">
          <el-input v-model="form.themeDataName" placeholder="请输入专病库名称" />
        </el-form-item>
        <el-form-item label="是否主键" prop="primaryKey">
          <el-input v-model="form.primaryKey" placeholder="请输入是否主键" />
        </el-form-item>
        <el-form-item label="是否显示" prop="viewFlag">
          <el-select v-model="form.viewFlag" placeholder="请选择是否显示">
            <el-option
              v-for="dict in dict.type.app_view_flag"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="是否脱敏" prop="hideFlag">
          <el-select v-model="form.hideFlag" placeholder="请选择是否脱敏">
            <el-option
              v-for="dict in dict.type.app_encryption"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="详细描述" prop="detail">
          <el-input v-model="form.detail" type="textarea" placeholder="请输入内容" />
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
import { listProTableColumns, getProTableColumns, delProTableColumns, addProTableColumns, updateProTableColumns } from "@/api/dataAssets/proTableColumns";

export default {
  name: "ProTableColumns",
  dicts: ['app_encryption', 'app_view_flag', 'app_grade', 'app_classification'],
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
      // 数据字段管理表格数据
      proTableColumnsList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        tableCode: null,
        columnCode: null,
        columnName: null,
        columnType: null,
        columnLength: null,
        classification: null,
        grading: null,
        themeDataId: null,
        themeDataName: null,
        primaryKey: null,
        viewFlag: null,
        hideFlag: null,
        detail: null,
        createDate: null,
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
  methods: {
    /** 查询数据字段管理列表 */
    getList() {
      this.loading = true;
      listProTableColumns(this.queryParams).then(response => {
        this.proTableColumnsList = response.rows;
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
        tableListId: null,
        tableCode: null,
        columnCode: null,
        columnName: null,
        columnType: null,
        columnLength: null,
        linkTableCode: null,
        classification: null,
        grading: null,
        themeDataId: null,
        themeDataName: null,
        primaryKey: null,
        viewFlag: null,
        hideFlag: null,
        detail: null,
        createDate: null,
        updateDate: null,
        createUserId: null,
        updateUserId: null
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
      this.single = selection.length!==1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加数据字段管理";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getProTableColumns(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改数据字段管理";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateProTableColumns(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addProTableColumns(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除数据字段管理编号为"' + IDs + '"的数据项？').then(function() {
        return delProTableColumns(IDs);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('dataAssets/proTableColumns/export', {
        ...this.queryParams
      }, `proTableColumns_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
