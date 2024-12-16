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
      <el-form-item label="审核人" prop="auditUser">
        <el-input v-model="queryParams.auditUser" placeholder="请输入审核人" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="审核时间" prop="auditTime">
        <el-input v-model="queryParams.auditTime" placeholder="请输入审核时间" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="审批原因" prop="auditReason">
        <el-input v-model="queryParams.auditReason" placeholder="请输入审批原因" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="审核状态" prop="auditStatus">
        <el-input v-model="queryParams.auditStatus" placeholder="请输入审核状态" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="primary" plain icon="el-icon-edit" size="mini" :disabled="multiple" @click="bulkApproval(1)"
          v-hasPermi="['company:CompanyInformation:edit']">审批通过</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="danger" plain icon="el-icon-edit" size="mini" :disabled="multiple" @click="bulkApproval(2)"
          v-hasPermi="['company:CompanyInformation:edit']">审批不通过</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="CompanyInformationList" @selection-change="handleSelectionChange"
      @cell-click="openDetail">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="id" align="center" prop="id" />
      <el-table-column label="公司名称" align="center" prop="companyName" />
      <el-table-column label="统一社会信用代码" align="center" prop="creditCode" />
      <el-table-column label="审核人" align="center" prop="auditUser" />
      <el-table-column label="审核时间" align="center" prop="auditTime" />
      <el-table-column label="审批原因" align="center" prop="auditReason" />
      <el-table-column label="审核状态" align="center" prop="auditStatus">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_audit_status" :value="scope.row.auditStatus" />
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button size="mini" type="text" icon="el-icon-edit" @click="handleUpdate(scope.row)"
            v-hasPermi="['company:CompanyInformation:edit']">审批</el-button>
          <el-button size="mini" type="text" icon="el-icon-edit" @click="openCompanyAllInfo(scope.row)"
            v-hasPermi="['company:CompanyInformation:edit']">详情</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
      @pagination="getList" />

    <!-- 添加或修改服务商基本信息对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="审核人" prop="auditUser">
          <el-input v-model="form.auditUser" placeholder="请输入审核人" />
        </el-form-item>
        <el-form-item label="审核时间" prop="auditTime">
          <el-date-picker clearable v-model="form.auditTime" type="date" value-format="yyyy-MM-dd" placeholder="请选择审核时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="审核状态" prop="auditStatus">
          <el-radio-group v-model="form.auditStatus">
            <el-radio v-for="dict in dict.type.app_audit_status" :key="dict.value" :label="dict.value">{{ dict.label
            }}</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="审批原因" prop="auditReason">
          <el-input v-model="form.auditReason" type="textarea" placeholder="请输入内容" />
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
import { listCompanyInformation, getCompanyInformation, delCompanyInformation, addCompanyInformation, updateCompanyInformation, bulkApprovalCompany } from "@/api/audit/audit";

import CompanyAllInfo from '@/components/menhuForAdmin/companyAllInfo.vue';

export default {
  name: "CompanyInformation",
  dicts: ['app_service_area', 'app_corporate_role', 'app_service_trade', 'app_province', 'app_company_type', 'app_service_category', 'app_county', 'app_city', 'app_industry', 'app_audit_status'],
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
      // 服务商基本信息表格数据
      CompanyInformationList: [],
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
        // companyName: null,
        // shortName: null,
        // creditCode: null,
        // registeredCapital: null,
        // dateOfIncorporation: null,
        // province: null,
        // enterpriseImage: null,
        // numberOfInsuredPersons: null,
        // companyType: null,
        // contactNumber: null,
        // contacts: null,
        // serviceCategory: null,
        // serviceArea: null,
        // serviceTrade: null,
        // draftStatus: null,
        auditUser: null,
        auditStatus: null,
        auditReason: null,
        applyTime: null,
        // corporateRole: null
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
  //引入组件
  components: {
    CompanyAllInfo,
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询服务商基本信息列表 */
    getList() {
      this.loading = true;
      listCompanyInformation(this.queryParams).then(response => {
        this.CompanyInformationList = response.rows;
        this.total = response.total;
        this.loading = false;
      });
    },
    // 取消按钮
    cancel() {
      this.open = false;
      this.reset();
    },
    // 关闭服务商综合信息视图按钮
    close() {
      this.openCompany = false;
    },
    // 表单重置
    reset() {
      this.form = {
        id: null,
        companyName: null,
        shortName: null,
        creditCode: null,
        businessStatus: null,
        legalRepresentative: null,
        registeredCapital: null,
        paidinCapital: null,
        dateOfIncorporation: null,
        approvalDate: null,
        businessTerm: null,
        province: null,
        city: null,
        county: null,
        taxpayerIdentificationNumber: null,
        enterpriseLogo: null,
        enterpriseImage: null,
        registrationNumber: null,
        organizationalCode: null,
        numberOfInsuredPersons: null,
        companyType: null,
        industry: null,
        nameUsedBefore: null,
        companyRegisteredAddress: null,
        latestAnnualReportAddress: null,
        website: null,
        wechatOfficialAccount: null,
        contactNumber: null,
        contacts: null,
        companyOfficeNumber: null,
        mailbox: null,
        otherEmailAddresses: null,
        natureOfBusiness: null,
        serviceCategory: null,
        serviceArea: null,
        serviceTrade: null,
        draftStatus: null,
        auditStatus: null,
        auditUser: null,
        auditTime: null,
        auditReason: null,
        applyTime: null,
        clickCount: null,
        createBy: null,
        createTime: null,
        updateBy: null,
        updateTime: null,
        description: null,
        label: null,
        businessImage: null,
        authorization: null,
        corporateVideo: null,
        corporateRole: null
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
      this.title = "添加服务商基本信息";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getCompanyInformation(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "服务商注册审批";
      });
    },
    /** 查看服务商综合视图按钮 */
    openCompanyAllInfo(row) {
      // this.reset();
      const id = row.id || this.ids
      this.openCompany = true;
      this.title = "服务商全景信息视图";
      this.creditCode = row.creditCode;

      // getCompanyInformation(id).then(response => {
      //   this.form = response.data;
      //   this.openCompany = true;
      //   this.title = "服务商全景信息视图";
      // });
    },


    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateCompanyInformation(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addCompanyInformation(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除服务商基本信息编号为"' + ids + '"的数据项？').then(function () {
        return delCompanyInformation(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => { });
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('company/CompanyInformation/export', {
        ...this.queryParams
      }, `CompanyInformation_${new Date().getTime()}.xlsx`)
    },

    //批量审批
    bulkApproval(status) {
      let params = {
        ids: this.ids,
        auditStatus: status
      }
      bulkApprovalCompany(params).then(res => {
        this.$modal.msgSuccess("批量审核成功");
        this.getList();
      }).catch(() => { });
    },

    openDetail(row,column) {
      if (column.label === '公司名称') {
        this.openCompanyAllInfo(row)
      }
    }


  }
};
</script>
