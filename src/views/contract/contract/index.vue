<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="合同名称" prop="contractName">
        <el-input v-model="queryParams.contractName" placeholder="请输入合同名称" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="合同编码" prop="contractCode">
        <el-input v-model="queryParams.contractCode" placeholder="请输入合同编码" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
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
      <el-form-item label="项目名称" prop="projectName">
        <el-input v-model="queryParams.projectName" placeholder="请输入项目名称" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="项目类型" prop="projectType">
        <el-select v-model="queryParams.projectType" placeholder="请选择项目类型" clearable>
          <el-option v-for="dict in dict.type.app_project_type" :key="dict.value" :label="dict.label"
            :value="dict.value" />
        </el-select>
      </el-form-item>
      <el-form-item label="项目性质" prop="projectNature">
        <el-select v-model="queryParams.projectNature" placeholder="请选择项目性质" clearable>
          <el-option v-for="dict in dict.type.app_project_nature" :key="dict.value" :label="dict.label"
            :value="dict.value" />
        </el-select>
      </el-form-item>
      <el-form-item label="签订时间" prop="signingTime">
        <el-date-picker clearable v-model="queryParams.signingTime" type="date" value-format="yyyy-MM-dd"
          placeholder="请选择签订时间">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="合同开始时间" prop="beginTime">
        <el-date-picker clearable v-model="queryParams.beginTime" type="date" value-format="yyyy-MM-dd"
          placeholder="请选择合同开始时间">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="合同结束时间" prop="endTime">
        <el-date-picker clearable v-model="queryParams.endTime" type="date" value-format="yyyy-MM-dd"
          placeholder="请选择合同结束时间">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="合同金额" prop="contractAmount">
        <el-input v-model="queryParams.contractAmount" placeholder="请输入合同金额" clearable
          @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="甲方名称" prop="partyAName">
        <el-input v-model="queryParams.partyAName" placeholder="请输入甲方名称" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="甲方地址" prop="partyAAddr">
        <el-input v-model="queryParams.partyAAddr" placeholder="请输入甲方地址" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="甲方联系人" prop="partyAContacts">
        <el-input v-model="queryParams.partyAContacts" placeholder="请输入甲方联系人" clearable
          @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="甲方联系电话" prop="partyAContactsPhone">
        <el-input v-model="queryParams.partyAContactsPhone" placeholder="请输入甲方联系电话" clearable
          @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="乙方名称" prop="partyBName">
        <el-input v-model="queryParams.partyBName" placeholder="请输入乙方名称" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="乙方地址" prop="partyBAddr">
        <el-input v-model="queryParams.partyBAddr" placeholder="请输入乙方地址" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="乙方联系人" prop="partyBContacts">
        <el-input v-model="queryParams.partyBContacts" placeholder="请输入乙方联系人" clearable
          @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="乙方联系电话" prop="partyBContactsPhone">
        <el-input v-model="queryParams.partyBContactsPhone" placeholder="请输入乙方联系电话" clearable
          @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="采购方式" prop="procurementMethod">
        <el-select v-model="queryParams.procurementMethod" placeholder="请选择采购方式" clearable>
          <el-option v-for="dict in dict.type.app_procurement_method" :key="dict.value" :label="dict.label"
            :value="dict.value" />
        </el-select>
      </el-form-item>
      <el-form-item label="采购时间" prop="procurementTime">
        <el-date-picker clearable v-model="queryParams.procurementTime" type="date" value-format="yyyy-MM-dd"
          placeholder="请选择采购时间">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="采购平台" prop="procurementPlatform">
        <el-input v-model="queryParams.procurementPlatform" placeholder="请输入采购平台" clearable
          @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="代理机构" prop="agent">
        <el-input v-model="queryParams.agent" placeholder="请输入代理机构" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="代理机构联系人" prop="agentContacts">
        <el-input v-model="queryParams.agentContacts" placeholder="请输入代理机构联系人" clearable
          @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="代理机构联系号码" prop="agentContactsPhone">
        <el-input v-model="queryParams.agentContactsPhone" placeholder="请输入代理机构联系号码" clearable
          @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="状态" prop="state">
        <el-input v-model="queryParams.state" placeholder="请输入状态" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="审批时间" prop="approvalTime">
        <el-date-picker clearable v-model="queryParams.approvalTime" type="date" value-format="yyyy-MM-dd"
          placeholder="请选择审批时间">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="创建时间">
        <el-date-picker v-model="daterangeCreateTime" style="width: 240px" value-format="yyyy-MM-dd" type="daterange"
          range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期"></el-date-picker>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="handleAdd"
          v-hasPermi="['contract:contract:add']">新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="success" plain icon="el-icon-edit" size="mini" :disabled="single" @click="handleUpdate"
          v-hasPermi="['contract:contract:edit']">修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="danger" plain icon="el-icon-delete" size="mini" :disabled="multiple" @click="handleDelete"
          v-hasPermi="['contract:contract:remove']">删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="warning" plain icon="el-icon-download" size="mini" @click="handleExport"
          v-hasPermi="['contract:contract:export']">导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="contractList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="主键" align="center" prop="id" />
      <el-table-column label="合同名称" align="center" prop="contractName" />
      <el-table-column label="合同编码" align="center" prop="contractCode" />
      <el-table-column label="公司名称" align="center" prop="companyName" />
      <el-table-column label="统一社会信用代码" align="center" prop="creditCode" />
      <el-table-column label="项目ID" align="center" prop="projectId" />
      <el-table-column label="项目编码" align="center" prop="projectCode" />
      <el-table-column label="项目名称" align="center" prop="projectName" />
      <el-table-column label="项目类型" align="center" prop="projectType">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_project_type" :value="scope.row.projectType" />
        </template>
      </el-table-column>
      <el-table-column label="项目性质" align="center" prop="projectNature">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_project_nature" :value="scope.row.projectNature" />
        </template>
      </el-table-column>
      <el-table-column label="签订时间" align="center" prop="signingTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.signingTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="合同开始时间" align="center" prop="beginTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.beginTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="合同结束时间" align="center" prop="endTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.endTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="合同金额" align="center" prop="contractAmount" />
      <el-table-column label="甲方名称" align="center" prop="partyAName" />
      <el-table-column label="甲方地址" align="center" prop="partyAAddr" />
      <el-table-column label="甲方联系人" align="center" prop="partyAContacts" />
      <el-table-column label="甲方联系电话" align="center" prop="partyAContactsPhone" />
      <el-table-column label="乙方名称" align="center" prop="partyBName" />
      <el-table-column label="乙方地址" align="center" prop="partyBAddr" />
      <el-table-column label="乙方联系人" align="center" prop="partyBContacts" />
      <el-table-column label="乙方联系电话" align="center" prop="partyBContactsPhone" />
      <el-table-column label="采购方式" align="center" prop="procurementMethod">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_procurement_method" :value="scope.row.procurementMethod" />
        </template>
      </el-table-column>
      <el-table-column label="采购时间" align="center" prop="procurementTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.procurementTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="采购平台" align="center" prop="procurementPlatform" />
      <el-table-column label="代理机构" align="center" prop="agent" />
      <el-table-column label="代理机构联系人" align="center" prop="agentContacts" />
      <el-table-column label="代理机构联系号码" align="center" prop="agentContactsPhone" />
      <el-table-column label="状态" align="center" prop="state" />
      <el-table-column label="审批时间" align="center" prop="approvalTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.approvalTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button size="mini" type="text" icon="el-icon-edit" @click="handleUpdate(scope.row)"
            v-hasPermi="['contract:contract:edit']">修改</el-button>
          <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)"
            v-hasPermi="['contract:contract:remove']">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
      @pagination="getList" />

    <!-- 添加或修改合同管理对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="合同名称" prop="contractName">
          <el-input v-model="form.contractName" placeholder="请输入合同名称" />
        </el-form-item>
        <el-form-item label="合同编码" prop="contractCode">
          <el-input v-model="form.contractCode" placeholder="请输入合同编码" />
        </el-form-item>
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
        <el-form-item label="项目名称" prop="projectName">
          <el-input v-model="form.projectName" placeholder="请输入项目名称" />
        </el-form-item>
        <el-form-item label="项目类型" prop="projectType">
          <el-select v-model="form.projectType" placeholder="请选择项目类型">
            <el-option v-for="dict in dict.type.app_project_type" :key="dict.value" :label="dict.label"
              :value="dict.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="项目性质" prop="projectNature">
          <el-select v-model="form.projectNature" placeholder="请选择项目性质">
            <el-option v-for="dict in dict.type.app_project_nature" :key="dict.value" :label="dict.label"
              :value="dict.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="签订时间" prop="signingTime">
          <el-date-picker clearable v-model="form.signingTime" type="date" value-format="yyyy-MM-dd"
            placeholder="请选择签订时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="合同开始时间" prop="beginTime">
          <el-date-picker clearable v-model="form.beginTime" type="date" value-format="yyyy-MM-dd"
            placeholder="请选择合同开始时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="合同结束时间" prop="endTime">
          <el-date-picker clearable v-model="form.endTime" type="date" value-format="yyyy-MM-dd" placeholder="请选择合同结束时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="合同金额" prop="contractAmount">
          <el-input v-model="form.contractAmount" placeholder="请输入合同金额" />
        </el-form-item>
        <el-form-item label="甲方名称" prop="partyAName">
          <el-input v-model="form.partyAName" placeholder="请输入甲方名称" />
        </el-form-item>
        <el-form-item label="甲方地址" prop="partyAAddr">
          <el-input v-model="form.partyAAddr" placeholder="请输入甲方地址" />
        </el-form-item>
        <el-form-item label="甲方联系人" prop="partyAContacts">
          <el-input v-model="form.partyAContacts" placeholder="请输入甲方联系人" />
        </el-form-item>
        <el-form-item label="甲方联系电话" prop="partyAContactsPhone">
          <el-input v-model="form.partyAContactsPhone" placeholder="请输入甲方联系电话" />
        </el-form-item>
        <el-form-item label="乙方名称" prop="partyBName">
          <el-input v-model="form.partyBName" placeholder="请输入乙方名称" />
        </el-form-item>
        <el-form-item label="乙方地址" prop="partyBAddr">
          <el-input v-model="form.partyBAddr" placeholder="请输入乙方地址" />
        </el-form-item>
        <el-form-item label="乙方联系人" prop="partyBContacts">
          <el-input v-model="form.partyBContacts" placeholder="请输入乙方联系人" />
        </el-form-item>
        <el-form-item label="乙方联系电话" prop="partyBContactsPhone">
          <el-input v-model="form.partyBContactsPhone" placeholder="请输入乙方联系电话" />
        </el-form-item>
        <el-form-item label="采购方式" prop="procurementMethod">
          <el-select v-model="form.procurementMethod" placeholder="请选择采购方式">
            <el-option v-for="dict in dict.type.app_procurement_method" :key="dict.value" :label="dict.label"
              :value="dict.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="采购时间" prop="procurementTime">
          <el-date-picker clearable v-model="form.procurementTime" type="date" value-format="yyyy-MM-dd"
            placeholder="请选择采购时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="采购平台" prop="procurementPlatform">
          <el-input v-model="form.procurementPlatform" placeholder="请输入采购平台" />
        </el-form-item>
        <el-form-item label="代理机构" prop="agent">
          <el-input v-model="form.agent" placeholder="请输入代理机构" />
        </el-form-item>
        <el-form-item label="代理机构联系人" prop="agentContacts">
          <el-input v-model="form.agentContacts" placeholder="请输入代理机构联系人" />
        </el-form-item>
        <el-form-item label="代理机构联系号码" prop="agentContactsPhone">
          <el-input v-model="form.agentContactsPhone" placeholder="请输入代理机构联系号码" />
        </el-form-item>
        <el-form-item label="合同内容" prop="contractInformation">
          <el-input v-model="form.contractInformation" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="交付条款" prop="deliveryTerms">
          <el-input v-model="form.deliveryTerms" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="付款条款" prop="paymentProvision">
          <el-input v-model="form.paymentProvision" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="状态" prop="state">
          <el-input v-model="form.state" placeholder="请输入状态" />
        </el-form-item>
        <el-form-item label="审批时间" prop="approvalTime">
          <el-date-picker clearable v-model="form.approvalTime" type="date" value-format="yyyy-MM-dd"
            placeholder="请选择审批时间">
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
import { listContract, getContract, delContract, addContract, updateContract } from "@/api/contract/contract";

export default {
  name: "Contract",
  dicts: ['app_project_type', 'app_procurement_method', 'app_project_nature'],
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
      // 合同管理表格数据
      contractList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 点击量时间范围
      daterangeCreateTime: [],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        contractName: null,
        contractCode: null,
        companyName: null,
        creditCode: null,
        projectId: null,
        projectCode: null,
        projectName: null,
        projectType: null,
        projectNature: null,
        signingTime: null,
        beginTime: null,
        endTime: null,
        contractAmount: null,
        partyAName: null,
        partyAAddr: null,
        partyAContacts: null,
        partyAContactsPhone: null,
        partyBName: null,
        partyBAddr: null,
        partyBContacts: null,
        partyBContactsPhone: null,
        procurementMethod: null,
        procurementTime: null,
        procurementPlatform: null,
        agent: null,
        agentContacts: null,
        agentContactsPhone: null,
        contractInformation: null,
        deliveryTerms: null,
        paymentProvision: null,
        state: null,
        approvalTime: null,
        createTime: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        contractName: [
          { required: true, message: "合同名称不能为空", trigger: "blur" }
        ],
        contractCode: [
          { required: true, message: "合同编码不能为空", trigger: "blur" }
        ],
        companyName: [
          { required: true, message: "公司名称不能为空", trigger: "blur" }
        ],
        creditCode: [
          { required: true, message: "统一社会信用代码不能为空", trigger: "blur" }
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
  created() {
    this.getList();
  },
  methods: {
    /** 查询合同管理列表 */
    getList() {
      this.loading = true;
      this.queryParams.params = {};
      if (null != this.daterangeCreateTime && '' != this.daterangeCreateTime) {
        this.queryParams.params["beginCreateTime"] = this.daterangeCreateTime[0];
        this.queryParams.params["endCreateTime"] = this.daterangeCreateTime[1];
      }
      listContract(this.queryParams).then(response => {
        this.contractList = response.rows;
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
        contractName: null,
        contractCode: null,
        companyName: null,
        creditCode: null,
        projectId: null,
        projectCode: null,
        projectName: null,
        projectType: null,
        projectNature: null,
        signingTime: null,
        beginTime: null,
        endTime: null,
        contractAmount: null,
        partyAName: null,
        partyAAddr: null,
        partyAContacts: null,
        partyAContactsPhone: null,
        partyBName: null,
        partyBAddr: null,
        partyBContacts: null,
        partyBContactsPhone: null,
        procurementMethod: null,
        procurementTime: null,
        procurementPlatform: null,
        agent: null,
        agentContacts: null,
        agentContactsPhone: null,
        contractInformation: null,
        deliveryTerms: null,
        paymentProvision: null,
        state: null,
        approvalTime: null,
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
      this.daterangeCreateTime = [];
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
      this.title = "添加合同管理";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getContract(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改合同管理";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateContract(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addContract(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除合同管理编号为"' + ids + '"的数据项？').then(function () {
        return delContract(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => { });
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('contract/contract/export', {
        ...this.queryParams
      }, `contract_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
