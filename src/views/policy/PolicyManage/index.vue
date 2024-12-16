<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="政策名称" prop="name">
        <el-input
          v-model="queryParams.name"
          placeholder="请输入政策名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="资金来源" prop="source">
        <el-input
          v-model="queryParams.source"
          placeholder="请输入资金来源"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="扶持对象" prop="support">
        <el-select v-model="queryParams.support" placeholder="请选择扶持对象" clearable>
          <el-option
            v-for="dict in dict.type.app_support"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="政策区域" prop="area">
        <el-select v-model="queryParams.area" placeholder="请选择政策区域" clearable>
          <el-option
            v-for="dict in dict.type.app_policy_area"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="牵头部门" prop="leading">
        <el-select v-model="queryParams.leading" placeholder="请选择牵头部门" clearable>
          <el-option
            v-for="dict in dict.type.app_leading_department"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="申报状态" prop="status">
        <el-select v-model="queryParams.status" placeholder="请选择申报状态" clearable>
          <el-option
            v-for="dict in dict.type.app_declaration_status"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="政策分类" prop="type">
        <el-select v-model="queryParams.type" placeholder="请选择政策分类" clearable>
          <el-option
            v-for="dict in dict.type.app_policy_classification"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="资金专项" prop="specialFund">
        <el-select v-model="queryParams.specialFund" placeholder="请选择资金专项" clearable>
          <el-option
            v-for="dict in dict.type.app_special_fund"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="政策标签" prop="label">
        <el-select v-model="queryParams.label" placeholder="请选择政策标签" clearable>
          <el-option
            v-for="dict in dict.type.app_label"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="政策有效期" prop="indate">
        <el-date-picker clearable
          v-model="queryParams.indate"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择政策有效期">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="点击量" prop="clickCount">
        <el-input
          v-model="queryParams.clickCount"
          placeholder="请输入点击量"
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
          v-hasPermi="['policy:PolicyManage:add']"
        >发布政策</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="el-icon-edit"
          size="mini"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['policy:PolicyManage:edit']"
        >政策修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="el-icon-delete"
          size="mini"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['policy:PolicyManage:remove']"
        >删除政策</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['policy:PolicyManage:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="PolicyManageList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <!-- <el-table-column label="主键" align="center" prop="id" /> -->
      <el-table-column label="政策名称" align="center" prop="name" width="200" />
      <el-table-column label="资金来源" align="center" prop="source" />
      <el-table-column label="扶持对象" align="center" prop="support">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_support" :value="scope.row.support"/>
        </template>
      </el-table-column>
      <el-table-column label="政策区域" align="center" prop="area">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_policy_area" :value="scope.row.area"/>
        </template>
      </el-table-column>
      <el-table-column label="牵头部门" align="center" prop="leading">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_leading_department" :value="scope.row.leading"/>
        </template>
      </el-table-column>
      <el-table-column label="申报状态" align="center" prop="status">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_declaration_status" :value="scope.row.status"/>
        </template>
      </el-table-column>
      <el-table-column label="政策分类" align="center" prop="type">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_policy_classification" :value="scope.row.type"/>
        </template>
      </el-table-column>
      <el-table-column label="资金专项" align="center" prop="specialFund">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_special_fund" :value="scope.row.specialFund"/>
        </template>
      </el-table-column>
      <el-table-column label="政策标签" align="center" prop="label">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_label" :value="scope.row.label"/>
        </template>
      </el-table-column>
      <el-table-column label="政策有效期" align="center" prop="indate" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.indate, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['policy:PolicyManage:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['policy:PolicyManage:remove']"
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

    <!-- 添加或修改政策管理对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="80%" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="政策名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入政策名称" />
        </el-form-item>
        <el-form-item label="资金来源" prop="source">
          <el-input v-model="form.source" placeholder="请输入资金来源" />
        </el-form-item>
        <el-form-item label="支持资金" prop="foundRange">
          <el-input v-model="form.foundRange" placeholder="请输入支持资金" />
        </el-form-item>
        <el-form-item label="联系人" prop="contact">
          <el-input v-model="form.contact" placeholder="请输入联系人" />
        </el-form-item>
        <el-form-item label="联系电话" prop="hotline">
          <el-input v-model="form.hotline" placeholder="请输入联系电话" />
        </el-form-item>
        <el-form-item label="扶持对象" prop="support">
          <el-select v-model="form.support" placeholder="请选择扶持对象">
            <el-option
              v-for="dict in dict.type.app_support"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="政策区域" prop="area">
          <el-select v-model="form.area" placeholder="请选择政策区域">
            <el-option
              v-for="dict in dict.type.app_policy_area"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="牵头部门" prop="leading">
          <el-select v-model="form.leading" placeholder="请选择牵头部门">
            <el-option
              v-for="dict in dict.type.app_leading_department"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="申报状态" prop="status">
          <el-select v-model="form.status" placeholder="请选择申报状态">
            <el-option
              v-for="dict in dict.type.app_declaration_status"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="政策分类" prop="type">
          <el-select v-model="form.type" placeholder="请选择政策分类">
            <el-option
              v-for="dict in dict.type.app_policy_classification"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="资金专项" prop="specialFund">
          <el-select v-model="form.specialFund" placeholder="请选择资金专项">
            <el-option
              v-for="dict in dict.type.app_special_fund"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="政策标签" prop="label">
          <el-select v-model="form.label" placeholder="请选择政策标签">
            <el-option
              v-for="dict in dict.type.app_label"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="政策内容">
          <editor v-model="form.content" :min-height="192"/>
        </el-form-item>
        <el-form-item label="政策细则">
          <editor v-model="form.detail" :min-height="192"/>
        </el-form-item>
        <el-form-item label="申报条件">
          <editor v-model="form.condition" :min-height="192"/>
        </el-form-item>
        <el-form-item label="政策原文URL">
          <el-input v-model="form.url" placeholder="请输入政策来源网站" />
        </el-form-item>
        <el-form-item label="政策文件" prop="file">
          <file-upload v-model="form.file"/>
        </el-form-item>
        <el-form-item label="政策有效期" prop="indate">
          <el-date-picker clearable
            v-model="form.indate"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择政策有效期">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="点击量" prop="clickCount">
          <el-input v-model="form.clickCount" placeholder="请输入点击量" />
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
import { listPolicyManage, getPolicyManage, delPolicyManage, addPolicyManage, updatePolicyManage } from "@/api/policy/PolicyManage";

export default {
  name: "PolicyManage",
  dicts: ['app_leading_department', 'app_support', 'app_declaration_status', 'app_label', 'app_policy_area', 'app_special_fund', 'app_policy_classification'],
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
      // 政策管理表格数据
      PolicyManageList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        name: null,
        source: null,
        support: null,
        area: null,
        leading: null,
        status: null,
        type: null,
        specialFund: null,
        label: null,
        content: null,
        detail: null,
        condition: null,
        indate: null,
        clickCount: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        name: [
          { required: true, message: "政策名称不能为空", trigger: "blur" }
        ],
        type: [
          { required: true, message: "政策分类不能为空", trigger: "blur" }
        ],
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询政策管理列表 */
    getList() {
      this.loading = true;
      listPolicyManage(this.queryParams).then(response => {
        this.PolicyManageList = response.rows;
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
        name: null,
        source: null,
        support: null,
        area: null,
        leading: null,
        status: null,
        type: null,
        specialFund: null,
        label: null,
        content: null,
        detail: null,
        condition: null,
        file: null,
        indate: null,
        clickCount: null,
        createBy: null,
        createTime: null,
        updateBy: null,
        updateTime: null,
        url: null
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
      this.title = "添加政策管理";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getPolicyManage(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改政策管理";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updatePolicyManage(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addPolicyManage(this.form).then(response => {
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
      const ids = row.id || this.ids;
      this.$modal.confirm('是否确认删除政策管理编号为"' + ids + '"的数据项？').then(function() {
        return delPolicyManage(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('policy/PolicyManage/export', {
        ...this.queryParams
      }, `PolicyManage_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
