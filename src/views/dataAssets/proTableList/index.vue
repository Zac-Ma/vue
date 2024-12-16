<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="表名" prop="tableCode">
        <el-input
          v-model="queryParams.tableCode"
          placeholder="请输入表名"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="表中文名" prop="tableName">
        <el-input
          v-model="queryParams.tableName"
          placeholder="请输入表中文名"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="业务分类" prop="businessType">
        <el-select v-model="queryParams.businessType" placeholder="请选择业务分类" clearable>
          <el-option
            v-for="dict in dict.type.app_business_type"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="对象类型" prop="objectType">
        <el-select v-model="queryParams.objectType" placeholder="请选择数据对象类型(表、文件、图片、视频等）" clearable>
          <el-option
            v-for="dict in dict.type.app_datatype"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="来源系统" prop="systemName">
        <el-input
          v-model="queryParams.systemName"
          placeholder="请输入来源系统"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="更新频率" prop="updateType">
        <el-select v-model="queryParams.updateType" placeholder="请选择更新频率" clearable>
          <el-option
            v-for="dict in dict.type.app_data_update_frequency"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="分类" prop="grading">
        <el-select v-model="queryParams.grading" placeholder="请选择分类" clearable>
          <el-option
            v-for="dict in dict.type.app_grade"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="分级" prop="classification">
        <el-select v-model="queryParams.classification" placeholder="请选择分级" clearable>
          <el-option
            v-for="dict in dict.type.app_classification"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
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
          v-hasPermi="['dataAssets:proTableList:add']"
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
          v-hasPermi="['dataAssets:proTableList:edit']"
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
          v-hasPermi="['dataAssets:proTableList:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['dataAssets:proTableList:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="proTableListList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <!-- <el-table-column label="自增id" align="center" prop="id" /> -->
      <el-table-column label="表名" align="center" prop="tableCode" width="270" />
      <el-table-column label="表中文名" align="center" prop="tableName" />
      <el-table-column label="业务分类" align="center" prop="businessType">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_business_type" :value="scope.row.businessType"/>
        </template>
      </el-table-column>
      <el-table-column label="分类" align="center" prop="grading">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_grade" :value="scope.row.grading"/>
        </template>
      </el-table-column>
      <el-table-column label="分级" align="center" prop="classification">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_classification" :value="scope.row.classification"/>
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
            v-hasPermi="['dataAssets:proTableList:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['dataAssets:proTableList:remove']"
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

    <!-- 添加或修改数据编目对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="100%" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-row>
        <el-col :span="6">
        <el-form-item label="表名" prop="tableCode">
          <el-input v-model="form.tableCode" placeholder="请输入表名" />
        </el-form-item>
      </el-col>
        <el-col :span="6">
        <el-form-item label="表中文名" prop="tableName">
          <el-input v-model="form.tableName" placeholder="请输入表中文名" />
        </el-form-item>
      </el-col> 
        <el-col :span="6">
        <el-form-item label="业务分类" prop="businessType">
          <el-select v-model="form.businessType" placeholder="请选择业务分类">
            <el-option
              v-for="dict in dict.type.app_business_type"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item label="对象类型" prop="objectType">
          <el-select v-model="form.objectType" placeholder="请选择数据对象类型(表、文件、图片、视频等）">
            <el-option
              v-for="dict in dict.type.app_datatype"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
    <el-col :span="6">
        <el-form-item label="来源系统" prop="systemName">
          <el-input v-model="form.systemName" placeholder="请输入来源系统" />
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item label="数据标签" prop="dataLabel">
          <!-- <el-input v-model="form.dataLabel" type="textarea" placeholder="请输入内容" /> -->
          <el-input v-model="form.dataLabel"   placeholder="请输入内容" />
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item label="更新频率" prop="updateType">
          <el-select v-model="form.updateType" placeholder="请选择更新频率">
            <el-option
              v-for="dict in dict.type.app_data_update_frequency"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item label="分类" prop="grading">
          <el-select v-model="form.grading" placeholder="请选择分类">
            <el-option
              v-for="dict in dict.type.app_grade"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
      </el-col>
      </el-row>
      <el-row>
      <el-col :span="6">
        <el-form-item label="分级" prop="classification">
          <el-select v-model="form.classification" placeholder="请选择分级">
            <el-option
              v-for="dict in dict.type.app_classification"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="6">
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
      </el-col>
      <el-col :span="6">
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
      </el-col>
      <el-col :span="6">
        <el-form-item label="专病编码" prop="themeDataId">
          <el-input v-model="form.themeDataId" placeholder="请输入专病库编码" />
        </el-form-item>
      </el-col>
      </el-row>
      <el-row>
      <el-col :span="6">
        <el-form-item label="专病库" prop="themeDataName">
          <el-input v-model="form.themeDataName" placeholder="请输入专病库名称" />
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item label="联系人" prop="contactName">
          <el-input v-model="form.contactName" placeholder="请输入联系人" />
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item label="联系电话" prop="contactPhone">
          <el-input v-model="form.contactPhone" placeholder="请输入联系电话" />
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item label="记录数" prop="records">
          <el-input v-model="form.records" placeholder="请输入数据记录数" />
        </el-form-item>
      </el-col>
      </el-row>
        <el-form-item label="详细描述" prop="detail">
          <el-input v-model="form.detail" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-divider content-position="center">数据字段管理信息</el-divider>
        <el-row :gutter="10" class="mb8">
          <el-col :span="1.5">
            <el-button type="primary" icon="el-icon-plus" size="mini" @click="handleAddProTableColumns">添加</el-button>
          </el-col>
          <el-col :span="1.5">
            <el-button type="danger" icon="el-icon-delete" size="mini" @click="handleDeleteProTableColumns">删除</el-button>
          </el-col>
        </el-row>
        <el-table :data="proTableColumnsList" :row-class-name="rowProTableColumnsIndex" @selection-change="handleProTableColumnsSelectionChange" ref="proTableColumns">
          <el-table-column type="selection" width="50" align="center" />
          <el-table-column label="序号" align="center" prop="index" width="50"/>
          <el-table-column label="表名称" prop="tableCode" width="250">
            <template slot-scope="scope">
              <el-input v-model="scope.row.tableCode" placeholder="请输入表名称" />
            </template>
          </el-table-column>
          <el-table-column label="字段代码" prop="columnCode" width="190">
            <template slot-scope="scope">
              <el-input v-model="scope.row.columnCode" placeholder="请输入字段代码" />
            </template>
          </el-table-column>
          <el-table-column label="字段名称" prop="columnName" width="150">
            <template slot-scope="scope">
              <el-input v-model="scope.row.columnName" placeholder="请输入字段名称" />
            </template>
          </el-table-column>
          <el-table-column label="字段类型" prop="columnType" width="150">
            <template slot-scope="scope">
              <el-input v-model="scope.row.columnType" placeholder="请输入字段类型" />
            </template>
          </el-table-column>
          <el-table-column label="分级" prop="classification" width="150">
            <template slot-scope="scope">
              <el-select v-model="scope.row.classification" placeholder="请选择分级">
                <el-option
                  v-for="dict in dict.type.app_grade"
                  :key="dict.value"
                  :label="dict.label"
                  :value="dict.value"
                ></el-option>
              </el-select>
            </template>
          </el-table-column>
          <el-table-column label="分类" prop="grading" width="150">
            <template slot-scope="scope">
              <el-select v-model="scope.row.grading" placeholder="请选择分类">
                <el-option
                  v-for="dict in dict.type.app_classification"
                  :key="dict.value"
                  :label="dict.label"
                  :value="dict.value"
                ></el-option>
              </el-select>
            </template>
          </el-table-column>
          <el-table-column label="是否显示" prop="viewFlag" width="150">
            <template slot-scope="scope">
              <el-select v-model="scope.row.viewFlag" placeholder="请选择是否显示">
                <el-option
                  v-for="dict in dict.type.app_view_flag"
                  :key="dict.value"
                  :label="dict.label"
                  :value="dict.value"
                ></el-option>
              </el-select>
            </template>
          </el-table-column>
          <el-table-column label="是否脱敏" prop="hideFlag" width="150">
            <template slot-scope="scope">
              <el-select v-model="scope.row.hideFlag" placeholder="请选择是否脱敏">
                <el-option
                  v-for="dict in dict.type.app_encryption"
                  :key="dict.value"
                  :label="dict.label"
                  :value="dict.value"
                ></el-option>
              </el-select>
            </template>
          </el-table-column>
        </el-table>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { listProTableList, getProTableList, delProTableList, addProTableList, updateProTableList } from "@/api/dataAssets/proTableList";

export default {
  name: "ProTableList",
  dicts: ['app_encryption', 'app_view_flag', 'app_grade', 'app_business_type', 'app_classification', 'app_datatype', 'app_data_update_frequency'],
  data() {
    return {
      // 遮罩层
      loading: true,
      // 选中数组
      ids: [],
      // 子表选中数据
      checkedProTableColumns: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 数据编目表格数据
      proTableListList: [],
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
        tableName: null,
        businessType: null,
        objectType: null,
        systemName: null,
        dataLabel: null,
        updateType: null,
        grading: null,
        classification: null,
        viewFlag: null,
        hideFlag: null,
        departmentId: null,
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
    /** 查询数据编目列表 */
    getList() {
      this.loading = true;
      listProTableList(this.queryParams).then(response => {
        this.proTableListList = response.rows;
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
        tableCode: null,
        tableName: null,
        businessType: null,
        objectType: null,
        systemName: null,
        dataLabel: null,
        updateType: null,
        grading: null,
        classification: null,
        viewFlag: null,
        hideFlag: null,
        themeDataId: null,
        themeDataName: null,
        detail: null,
        departmentId: null,
        contactName: null,
        contactPhone: null,
        records: null,
        createDate: null,
        updateDate: null,
        createUserId: null,
        updateUserId: null
      };
      this.proTableColumnsList = [];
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
      this.title = "添加数据编目";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getProTableList(id).then(response => {
        this.form = response.data;
        this.proTableColumnsList = response.data.proTableColumnsList;
        this.open = true;
        this.title = "修改数据编目";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          this.form.proTableColumnsList = this.proTableColumnsList;
          if (this.form.id != null) {
            updateProTableList(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addProTableList(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除数据编目编号为"' + IDs + '"的数据项？').then(function() {
        return delProTableList(IDs);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
	/** 数据字段管理序号 */
    rowProTableColumnsIndex({ row, rowIndex }) {
      row.index = rowIndex + 1;
    },
    /** 数据字段管理添加按钮操作 */
    handleAddProTableColumns() {
      let obj = {};
      obj.tableCode = "";
      obj.columnCode = "";
      obj.columnName = "";
      obj.columnType = "";
      obj.columnLength = "";
      obj.classification = "";
      obj.grading = "";
      obj.viewFlag = "";
      obj.hideFlag = "";
      this.proTableColumnsList.push(obj);
    },
    /** 数据字段管理删除按钮操作 */
    handleDeleteProTableColumns() {
      if (this.checkedProTableColumns.length == 0) {
        this.$modal.msgError("请先选择要删除的数据字段管理数据");
      } else {
        const proTableColumnsList = this.proTableColumnsList;
        const checkedProTableColumns = this.checkedProTableColumns;
        this.proTableColumnsList = proTableColumnsList.filter(function(item) {
          return checkedProTableColumns.indexOf(item.index) == -1
        });
      }
    },
    /** 复选框选中数据 */
    handleProTableColumnsSelectionChange(selection) {
      this.checkedProTableColumns = selection.map(item => item.index)
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('dataAssets/proTableList/export', {
        ...this.queryParams
      }, `proTableList_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
