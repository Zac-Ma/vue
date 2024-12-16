<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="企业名称" prop="companyName">
        <el-input v-model="queryParams.companyName" placeholder="请输入企业名称" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <!-- <el-form-item label="服务商" prop="serviceCompanyName">
        <el-input v-model="queryParams.serviceCompanyName" placeholder="请输入服务商名称" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="所属行业" prop="industry">
        <el-select v-model="queryParams.industry" placeholder="请选择所属行业" clearable>
          <el-option v-for="dict in dict.type.app_industry" :key="dict.value" :label="dict.label" :value="dict.value" />
        </el-select>
      </el-form-item>
      <el-form-item label="项目名称" prop="projectName">
        <el-input v-model="queryParams.projectName" placeholder="请输入项目名称" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="联系人" prop="contact">
        <el-input v-model="queryParams.contact" placeholder="请输入联系人" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="联系电话" prop="contactPhone">
        <el-input v-model="queryParams.contactPhone" placeholder="请输入联系电话" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="公司职位" prop="companyPosition">
        <el-input v-model="queryParams.companyPosition" placeholder="请输入公司职位" clearable
          @keyup.enter.native="handleQuery" />
      </el-form-item> -->
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <!-- <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button> -->
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="handleAdd"
          v-hasPermi="['company:DigitalDemand:add']">新增</el-button>
      </el-col>
      <!-- <el-col :span="1.5">
        <el-button type="primary" plain icon="el-icon-edit" size="mini" :disabled="single" @click="handleUpdate"
          v-hasPermi="['company:DigitalDemand:edit']">修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="primary" plain icon="el-icon-delete" size="mini" :disabled="multiple" @click="handleDelete"
          v-hasPermi="['company:DigitalDemand:remove']">删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="warning" plain icon="el-icon-download" size="mini" @click="handleExport"
          v-hasPermi="['company:DigitalDemand:export']">导出</el-button>
      </el-col> -->
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <!-- <el-table v-loading="loading" :data="DigitalDemandList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="id" align="center" prop="id" />
      <el-table-column label="企业名称" align="center" prop="companyName" />
      <el-table-column label="服务商名称" align="center" prop="serviceCompanyName" />
      <el-table-column label="所属行业" align="center" prop="industry">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_industry" :value="scope.row.industry" />
        </template>
      </el-table-column>
      <el-table-column label="项目名称" align="center" prop="projectName" />
      <el-table-column label="数字化需求" align="center" prop="digitalDemand" />
      <el-table-column label="智能化需求" align="center" prop="intelligentDemand" />
      <el-table-column label="绿色化需求" align="center" prop="greenDemand" />
      <el-table-column label="融资需求" align="center" prop="financialDemand" />
      <el-table-column label="联系人" align="center" prop="contact" />
      <el-table-column label="联系电话" align="center" prop="contactPhone" />
      <el-table-column label="公司职位" align="center" prop="companyPosition" />
      <el-table-column label="点击量" align="center" prop="clickCount" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button size="mini" type="text" icon="el-icon-edit" @click="handleUpdate(scope.row)"
            v-hasPermi="['company:DigitalDemand:edit']">修改</el-button>
          <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)"
            v-hasPermi="['company:DigitalDemand:remove']">删除</el-button>
        </template>
      </el-table-column>
    </el-table> -->

    <div class="list" v-for="item in DigitalDemandList" :key="item.id">
      <div class="left" @click="handleUpdate(item)">
        <div class="f1">{{ item.projectName }}</div>
        <div class="f2">企业名称: {{ item.companyName }}</div>
        <div class="f3">服务商名称: {{ item.serviceCompanyName }} </div>
      </div>
      <div class="right">
        <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(item)"
          v-hasPermi="['company:DigitalDemand:remove']">删除</el-button>
      </div>
    </div>

    <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
      @pagination="getList" />

    <!-- 添加或修改数字化需求对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="98%" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="企业名称" prop="companyName">
          <el-input v-model="form.companyName" placeholder="请输入企业名称" />
        </el-form-item>
        <el-form-item label="社会信用代码" prop="creditCode">
          <el-input v-model="form.creditCode" placeholder="请输入社会信用代码" />
        </el-form-item>
        <el-form-item label="服务商名称" prop="serviceCompanyName">
          <el-input v-model="form.serviceCompanyName" placeholder="请输入服务商名称" />
        </el-form-item>
        <el-form-item label="服务商社会信用代码" prop="serviceCreditCode">
          <el-input v-model="form.serviceCreditCode" placeholder="请输入服务商社会信用代码" />
        </el-form-item>
        <el-form-item label="所属行业" prop="industry">
          <el-select v-model="form.industry" placeholder="请选择所属行业">
            <el-option v-for="dict in dict.type.app_industry" :key="dict.value" :label="dict.label"
              :value="dict.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="项目名称" prop="projectName">
          <el-input v-model="form.projectName" placeholder="请输入项目名称" />
        </el-form-item>
        <el-form-item label="数字化需求" prop="digitalDemand">
          <el-input v-model="form.digitalDemand" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="智能化需求" prop="intelligentDemand">
          <el-input v-model="form.intelligentDemand" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="绿色化需求" prop="greenDemand">
          <el-input v-model="form.greenDemand" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="融资需求" prop="financialDemand">
          <el-input v-model="form.financialDemand" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="联系人" prop="contact">
          <el-input v-model="form.contact" placeholder="请输入联系人" />
        </el-form-item>
        <el-form-item label="联系电话" prop="contactPhone">
          <el-input v-model="form.contactPhone" placeholder="请输入联系电话" />
        </el-form-item>
        <el-form-item label="公司职位" prop="companyPosition">
          <el-input v-model="form.companyPosition" placeholder="请输入公司职位" />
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
import { getInfo } from '@/api/login'
import { listDigitalDemand, getDigitalDemand, delDigitalDemand, addDigitalDemand, updateDigitalDemand, listDigitalDemandByService } from "@/api/company/DigitalDemand";
import { listCompanyInformation } from "@/api/company/CompanyInformation";

export default {
  name: "DigitalDemand",
  dicts: ['app_industry'],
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
      // 数字化需求表格数据
      DigitalDemandList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        companyName: null,
        industry: null,
        projectName: null,
        digitalDemand: null,
        intelligentDemand: null,
        greenDemand: null,
        financialDemand: null,
        contact: null,
        contactPhone: null,
        companyPosition: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        companyName: [
          { required: true, message: "企业名称不能为空", trigger: "blur" }
        ],
        creditCode: [
          { required: true, message: "社会信用代码不能为空", trigger: "blur" }
        ],
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询数字化需求列表 */
    getList() {
      this.loading = true;


      getInfo().then(res => {
        this.queryParams.creditCode = res.user.creditCode

        return listDigitalDemandByService(this.queryParams)

      }).then(response => {
        this.DigitalDemandList = response.rows;
        this.total = response.total;
        this.loading = false;
      })
      // listDigitalDemand(this.queryParams).then(response => {
      //   this.DigitalDemandList = response.rows;
      //   this.total = response.total;
      //   this.loading = false;
      // });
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
        industry: null,
        projectName: null,
        digitalDemand: null,
        intelligentDemand: null,
        greenDemand: null,
        financialDemand: null,
        contact: null,
        contactPhone: null,
        companyPosition: null,
        createBy: null,
        createTime: null,
        updateBy: null,
        updateTime: null,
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

      listCompanyInformation(this.queryParams).then(res => {
        this.form.companyName = res.rows[0].companyName,
          this.form.creditCode = res.rows[0].creditCode,

          this.open = true;
        this.title = "添加数字化需求";
      });


    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getDigitalDemand(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改数字化需求";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateDigitalDemand(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addDigitalDemand(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除数字化需求编号为"' + ids + '"的数据项？').then(function () {
        return delDigitalDemand(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => { });
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('company/DigitalDemand/export', {
        ...this.queryParams
      }, `DigitalDemand_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>

<style lang="scss" scoped>
.list {
  background-color: #fff;
  display: flex;
  justify-content: space-between;

  .left {
    width: 75%;
    .f1 {
      margin: 6rem 0 2rem;
      font-size: 6rem;
      font-weight: bold;
    }

    .f2 {
      margin: 2rem 0 2rem;
      font-size: 4rem;
    }

    .f3 {
      margin: 2rem 0 6rem;
      font-size: 4rem;
    }
  }

  .right {
    width: 25%;
    display: flex;
    justify-content: space-evenly;

  }
}
</style>