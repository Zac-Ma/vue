<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="公司名称" prop="companyName">
        <el-input
          v-model="queryParams.companyName"
          placeholder="请输入公司名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="统一社会信用代码" prop="creditCode">
        <el-input
          v-model="queryParams.creditCode"
          placeholder="请输入统一社会信用代码"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="总资产(单位：万元)" prop="totalAssets">
        <el-input
          v-model="queryParams.totalAssets"
          placeholder="请输入总资产(单位：万元)"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="主营业务收入" prop="mainBusinessIncome">
        <el-input
          v-model="queryParams.mainBusinessIncome"
          placeholder="请输入主营业务收入"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="其中：销售收入" prop="includingSalesRevenue">
        <el-input
          v-model="queryParams.includingSalesRevenue"
          placeholder="请输入其中：销售收入"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="税金" prop="taxes">
        <el-input
          v-model="queryParams.taxes"
          placeholder="请输入税金"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="利润" prop="profit">
        <el-input
          v-model="queryParams.profit"
          placeholder="请输入利润"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="研发投入" prop="investment">
        <el-input
          v-model="queryParams.investment"
          placeholder="请输入研发投入"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label=" 负债率" prop="debtRatio">
        <el-input
          v-model="queryParams.debtRatio"
          placeholder="请输入 负债率"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="主营业务 收入比重" prop="proportionOfMainBusinessIncome">
        <el-input
          v-model="queryParams.proportionOfMainBusinessIncome"
          placeholder="请输入主营业务 收入比重"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="年份" prop="particularYear">
        <el-select v-model="queryParams.particularYear" placeholder="请选择年份" clearable>
          <el-option
            v-for="dict in dict.type.app_particular_year"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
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
          v-hasPermi="['company:CompanyOperate:add']"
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
          v-hasPermi="['company:CompanyOperate:edit']"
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
          v-hasPermi="['company:CompanyOperate:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['company:CompanyOperate:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="CompanyOperateList" @selection-change="handleSelectionChange" @cell-click="openDetail">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="id" align="center" prop="id" />
      <el-table-column label="公司名称" align="center" prop="companyName" />
      <el-table-column label="统一社会信用代码" align="center" prop="creditCode" />
      <el-table-column label="总资产(单位：万元)" align="center" prop="totalAssets" />
      <el-table-column label="主营业务收入" align="center" prop="mainBusinessIncome" />
      <el-table-column label="其中：销售收入" align="center" prop="includingSalesRevenue" />
      <el-table-column label="税金" align="center" prop="taxes" />
      <el-table-column label="利润" align="center" prop="profit" />
      <el-table-column label="研发投入" align="center" prop="investment" />
      <el-table-column label=" 负债率" align="center" prop="debtRatio" />
      <el-table-column label="主营业务 收入比重" align="center" prop="proportionOfMainBusinessIncome" />
      <el-table-column label="年份" align="center" prop="particularYear">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_particular_year" :value="scope.row.particularYear"/>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['company:CompanyOperate:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['company:CompanyOperate:remove']"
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

    <!-- 添加或修改企业经营情况信息对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="80%" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="140px">
        <el-form-item label="公司名称" prop="companyName">
          <el-input v-model="form.companyName" placeholder="请输入公司名称" />
        </el-form-item>
        <el-form-item label="统一社会信用代码" prop="creditCode">
          <el-input v-model="form.creditCode" placeholder="请输入统一社会信用代码" />
        </el-form-item>
        <el-form-item label="总资产(单位：万元)" prop="totalAssets">
          <el-input v-model="form.totalAssets" placeholder="请输入总资产(单位：万元)" />
        </el-form-item>
        <el-form-item label="主营业务收入" prop="mainBusinessIncome">
          <el-input v-model="form.mainBusinessIncome" placeholder="请输入主营业务收入" />
        </el-form-item>
        <el-form-item label="其中：销售收入" prop="includingSalesRevenue">
          <el-input v-model="form.includingSalesRevenue" placeholder="请输入其中：销售收入" />
        </el-form-item>
        <el-form-item label="税金" prop="taxes">
          <el-input v-model="form.taxes" placeholder="请输入税金" />
        </el-form-item>
        <el-form-item label="利润" prop="profit">
          <el-input v-model="form.profit" placeholder="请输入利润" />
        </el-form-item>
        <el-form-item label="研发投入" prop="investment">
          <el-input v-model="form.investment" placeholder="请输入研发投入" />
        </el-form-item>
        <el-form-item label=" 负债率" prop="debtRatio">
          <el-input v-model="form.debtRatio" placeholder="请输入 负债率" />
        </el-form-item>
        <el-form-item label="主营业务 收入比重" prop="proportionOfMainBusinessIncome">
          <el-input v-model="form.proportionOfMainBusinessIncome" placeholder="请输入主营业务 收入比重" />
        </el-form-item>
        <el-form-item label="年份" prop="particularYear">
          <el-select v-model="form.particularYear" placeholder="请选择年份">
            <el-option
              v-for="dict in dict.type.app_particular_year"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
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

     <!-- 查看服务商综合信息视图对话框 -->
     <el-dialog :title="title" :visible.sync="openCompany" width="90%" append-to-body v-if="openCompany">
      <CompanyAllInfo :creditCodeParam="creditCode"></CompanyAllInfo>
      <div slot="footer" class="dialog-footer">
        <el-button @click="close">关 闭</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { listCompanyOperate, getCompanyOperate, delCompanyOperate, addCompanyOperate, updateCompanyOperate } from "@/api/company/CompanyOperate";
import CompanyAllInfo from '@/components/menhuForAdmin/companyAllInfo.vue';

export default {
  name: "CompanyOperate",
  //引入组件
  components: {
    CompanyAllInfo,
  },
  dicts: ['app_particular_year'],
  data() {
    return {
      creditCode: null,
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
      // 企业经营情况信息表格数据
      CompanyOperateList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 是否显示服务商综合视图弹出层
      openCompany: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        companyName: null,
        creditCode: null,
        totalAssets: null,
        mainBusinessIncome: null,
        includingSalesRevenue: null,
        taxes: null,
        profit: null,
        investment: null,
        debtRatio: null,
        proportionOfMainBusinessIncome: null,
        particularYear: null,
        clickCount: null,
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
    /** 查询企业经营情况信息列表 */
    getList() {
      this.loading = true;
      listCompanyOperate(this.queryParams).then(response => {
        this.CompanyOperateList = response.rows;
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
        totalAssets: null,
        mainBusinessIncome: null,
        includingSalesRevenue: null,
        taxes: null,
        profit: null,
        investment: null,
        debtRatio: null,
        proportionOfMainBusinessIncome: null,
        particularYear: null,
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
      this.ids = selection.map(item => item.id)
      this.single = selection.length!==1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加企业经营情况信息";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getCompanyOperate(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改企业经营情况信息";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateCompanyOperate(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addCompanyOperate(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除企业经营情况信息编号为"' + ids + '"的数据项？').then(function() {
        return delCompanyOperate(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('company/CompanyOperate/export', {
        ...this.queryParams
      }, `CompanyOperate_${new Date().getTime()}.xlsx`)
    },

    //点击公司名称打开服务商综合信息视图
    openDetail(row, column) {
      if (column.label === '公司名称') {
        const id = row.id || this.ids
        this.openCompany = true;
        this.title = "服务商全景信息视图";
        this.creditCode = row.creditCode;
      }
    },
    //关闭服务商综合信息视图按钮
    close() {
      this.openCompany = false;
    },
  }
};
</script>
