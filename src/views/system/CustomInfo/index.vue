<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="客户名称" prop="name">
        <el-input
          v-model="queryParams.name"
          placeholder="请输入客户名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="客户地址" prop="addr">
        <el-input
          v-model="queryParams.addr"
          placeholder="请输入客户地址"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="客户类型" prop="customType">
        <el-select v-model="queryParams.customType" placeholder="请选择客户类型" clearable>
          <el-option
            v-for="dict in dict.type.app_custom_type"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="客户标签" prop="label">
        <el-input
          v-model="queryParams.label"
          placeholder="请输入客户标签"
          clearable
          @keyup.enter.native="handleQuery"
        />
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
          v-hasPermi="['system:CustomInfo:add']"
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
          v-hasPermi="['system:CustomInfo:edit']"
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
          v-hasPermi="['system:CustomInfo:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['system:CustomInfo:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="CustomInfoList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="ID" align="center" prop="ID" />
      <el-table-column label="客户名称" align="center" prop="name" />
      <el-table-column label="客户地址" align="center" prop="addr" />
      <el-table-column label="客户logo" align="center" prop="logo" width="100">
        <template slot-scope="scope">
          <image-preview :src="scope.row.logo" :width="50" :height="50"/>
        </template>
      </el-table-column>
      <el-table-column label="门户登录图片" align="center" prop="portLoginImage" width="100">
        <template slot-scope="scope">
          <image-preview :src="scope.row.portLoginImage" :width="50" :height="50"/>
        </template>
      </el-table-column>
      <el-table-column label="门户登录系统名称" align="center" prop="portLoginTitle" />
      <el-table-column label="门户首页系统名称" align="center" prop="portMainpageTitle" />
      <el-table-column label="服务商登录图片" align="center" prop="businessLoginImage" width="100">
        <template slot-scope="scope">
          <image-preview :src="scope.row.businessLoginImage" :width="50" :height="50"/>
        </template>
      </el-table-column>
      <el-table-column label="服务商登录系统名称" align="center" prop="businessLoginTitle" />
      <el-table-column label="服务商首页系统名称" align="center" prop="businessMainpageTitle" />
      <el-table-column label="运营平台登录图片" align="center" prop="managerLoginImage" width="100">
        <template slot-scope="scope">
          <image-preview :src="scope.row.managerLoginImage" :width="50" :height="50"/>
        </template>
      </el-table-column>
      <el-table-column label="运营平台登录系统名称" align="center" prop="managerLoginTitle" />
      <el-table-column label="运营平台首页系统名称" align="center" prop="managerMainpageTitle" />
      <el-table-column label="有效期" align="center" prop="indate" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.indate, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="客户类型" align="center" prop="customType">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_custom_type" :value="scope.row.customType"/>
        </template>
      </el-table-column>
      <el-table-column label="客户标签" align="center" prop="label" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['system:CustomInfo:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['system:CustomInfo:remove']"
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

    <!-- 添加或修改客户信息对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="客户名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入客户名称" />
        </el-form-item>
        <el-form-item label="客户地址" prop="addr">
          <el-input v-model="form.addr" placeholder="请输入客户地址" />
        </el-form-item>
        <el-form-item label="客户logo" prop="logo">
          <image-upload v-model="form.logo"/>
        </el-form-item>
        <el-form-item label="门户登录图片" prop="portLoginImage">
          <image-upload v-model="form.portLoginImage"/>
        </el-form-item>
        <el-form-item label="门户登录系统名称" prop="portLoginTitle">
          <el-input v-model="form.portLoginTitle" placeholder="请输入门户登录系统名称" />
        </el-form-item>
        <el-form-item label="门户首页系统名称" prop="portMainpageTitle">
          <el-input v-model="form.portMainpageTitle" placeholder="请输入门户首页系统名称" />
        </el-form-item>
        <el-form-item label="服务商登录图片" prop="businessLoginImage">
          <image-upload v-model="form.businessLoginImage"/>
        </el-form-item>
        <el-form-item label="服务商登录系统名称" prop="businessLoginTitle">
          <el-input v-model="form.businessLoginTitle" placeholder="请输入服务商登录系统名称" />
        </el-form-item>
        <el-form-item label="服务商首页系统名称" prop="businessMainpageTitle">
          <el-input v-model="form.businessMainpageTitle" placeholder="请输入服务商首页系统名称" />
        </el-form-item>
        <el-form-item label="运营平台登录图片" prop="managerLoginImage">
          <image-upload v-model="form.managerLoginImage"/>
        </el-form-item>
        <el-form-item label="运营平台登录系统名称" prop="managerLoginTitle">
          <el-input v-model="form.managerLoginTitle" placeholder="请输入运营平台登录系统名称" />
        </el-form-item>
        <el-form-item label="运营平台首页系统名称" prop="managerMainpageTitle">
          <el-input v-model="form.managerMainpageTitle" placeholder="请输入运营平台首页系统名称" />
        </el-form-item>
        <el-form-item label="有效期" prop="indate">
          <el-date-picker clearable
            v-model="form.indate"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择有效期">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="客户类型" prop="customType">
          <el-select v-model="form.customType" placeholder="请选择客户类型">
            <el-option
              v-for="dict in dict.type.app_custom_type"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="客户标签" prop="label">
          <el-input v-model="form.label" placeholder="请输入客户标签" />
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
import { listCustomInfo, getCustomInfo, delCustomInfo, addCustomInfo, updateCustomInfo } from "@/api/system/CustomInfo";

export default {
  name: "CustomInfo",
  dicts: ['app_custom_type'],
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
      // 客户信息表格数据
      CustomInfoList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        name: null,
        addr: null,
        customType: null,
        label: null,
        clickCount: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        name: [
          { required: true, message: "客户名称不能为空", trigger: "blur" }
        ],
        addr: [
          { required: true, message: "客户地址不能为空", trigger: "blur" }
        ],
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询客户信息列表 */
    getList() {
      this.loading = true;
      listCustomInfo(this.queryParams).then(response => {
        this.CustomInfoList = response.rows;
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
        ID: null,
        name: null,
        addr: null,
        logo: null,
        portLoginImage: null,
        portLoginTitle: null,
        portMainpageTitle: null,
        businessLoginImage: null,
        businessLoginTitle: null,
        businessMainpageTitle: null,
        managerLoginImage: null,
        managerLoginTitle: null,
        managerMainpageTitle: null,
        indate: null,
        customType: null,
        label: null,
        clickCount: null,
        createBy: null,
        createTime: null,
        updateBy: null,
        updateTime: null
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
      this.ids = selection.map(item => item.ID)
      this.single = selection.length!==1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加客户信息";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const ID = row.ID || this.ids
      getCustomInfo(ID).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改客户信息";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.ID != null) {
            updateCustomInfo(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addCustomInfo(this.form).then(response => {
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
      const IDs = row.ID || this.ids;
      this.$modal.confirm('是否确认删除客户信息编号为"' + IDs + '"的数据项？').then(function() {
        return delCustomInfo(IDs);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('system/CustomInfo/export', {
        ...this.queryParams
      }, `CustomInfo_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
