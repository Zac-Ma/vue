<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="发票id" prop="invoiceId">
        <el-input
          v-model="queryParams.invoiceId"
          placeholder="请输入发票id"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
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
      <el-form-item label="合同名称" prop="contractName">
        <el-input
          v-model="queryParams.contractName"
          placeholder="请输入合同名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="合同编码" prop="contractCode">
        <el-input
          v-model="queryParams.contractCode"
          placeholder="请输入合同编码"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="项目ID" prop="projectId">
        <el-input
          v-model="queryParams.projectId"
          placeholder="请输入项目ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="项目编码" prop="projectCode">
        <el-input
          v-model="queryParams.projectCode"
          placeholder="请输入项目编码"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="项目名称" prop="projectName">
        <el-input
          v-model="queryParams.projectName"
          placeholder="请输入项目名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="签订时间" prop="signingTime">
        <el-date-picker clearable
          v-model="queryParams.signingTime"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择签订时间">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="合同金额" prop="contractAmount">
        <el-input
          v-model="queryParams.contractAmount"
          placeholder="请输入合同金额"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="购买方名称" prop="partyAName">
        <el-input
          v-model="queryParams.partyAName"
          placeholder="请输入购买方名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="购买方纳税人识别号" prop="partyACreditCode">
        <el-input
          v-model="queryParams.partyACreditCode"
          placeholder="请输入购买方纳税人识别号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="购买方地址" prop="partyAAddr">
        <el-input
          v-model="queryParams.partyAAddr"
          placeholder="请输入购买方地址"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="购买方联系电话" prop="partyAPhone">
        <el-input
          v-model="queryParams.partyAPhone"
          placeholder="请输入购买方联系电话"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="购买方开户银行" prop="partyABank">
        <el-input
          v-model="queryParams.partyABank"
          placeholder="请输入购买方开户银行"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="购买方银行账号" prop="partyABankCode">
        <el-input
          v-model="queryParams.partyABankCode"
          placeholder="请输入购买方银行账号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="购买方联系人" prop="partyAContacts">
        <el-input
          v-model="queryParams.partyAContacts"
          placeholder="请输入购买方联系人"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="购买方联系电话" prop="partyAContactsPhone">
        <el-input
          v-model="queryParams.partyAContactsPhone"
          placeholder="请输入购买方联系电话"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="销售方名称" prop="partyBName">
        <el-input
          v-model="queryParams.partyBName"
          placeholder="请输入销售方名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="销售方纳税人识别号" prop="partyBCreditCode">
        <el-input
          v-model="queryParams.partyBCreditCode"
          placeholder="请输入销售方纳税人识别号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="销售方地址" prop="partyBAddr">
        <el-input
          v-model="queryParams.partyBAddr"
          placeholder="请输入销售方地址"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="销售方联系电话" prop="partyBPhone">
        <el-input
          v-model="queryParams.partyBPhone"
          placeholder="请输入销售方联系电话"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="销售方开户银行" prop="partyBBank">
        <el-input
          v-model="queryParams.partyBBank"
          placeholder="请输入销售方开户银行"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="销售方银行账号" prop="partyBBankCode">
        <el-input
          v-model="queryParams.partyBBankCode"
          placeholder="请输入销售方银行账号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="乙方联系人" prop="partyBContacts">
        <el-input
          v-model="queryParams.partyBContacts"
          placeholder="请输入乙方联系人"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="销售方联系电话" prop="partyBContactsPhone">
        <el-input
          v-model="queryParams.partyBContactsPhone"
          placeholder="请输入销售方联系电话"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="开票时间">
        <el-date-picker
          v-model="daterangeInvoicingDate"
          style="width: 240px"
          value-format="yyyy-MM-dd"
          type="daterange"
          range-separator="-"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
        ></el-date-picker>
      </el-form-item>
      <el-form-item label="开票金额" prop="invoicingAmount">
        <el-input
          v-model="queryParams.invoicingAmount"
          placeholder="请输入开票金额"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="发票代码" prop="invoiceCode">
        <el-input
          v-model="queryParams.invoiceCode"
          placeholder="请输入发票代码"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="发票号码" prop="invoiceNumber">
        <el-input
          v-model="queryParams.invoiceNumber"
          placeholder="请输入发票号码"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="机器编号" prop="machineNumber">
        <el-input
          v-model="queryParams.machineNumber"
          placeholder="请输入机器编号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="校验码" prop="verificationCode">
        <el-input
          v-model="queryParams.verificationCode"
          placeholder="请输入校验码"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="发票项目名称" prop="item">
        <el-input
          v-model="queryParams.item"
          placeholder="请输入发票项目名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="规格型号" prop="specification">
        <el-input
          v-model="queryParams.specification"
          placeholder="请输入规格型号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="单位" prop="unit">
        <el-input
          v-model="queryParams.unit"
          placeholder="请输入单位"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="数量" prop="quantity">
        <el-input
          v-model="queryParams.quantity"
          placeholder="请输入数量"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="单价" prop="unitPrice">
        <el-input
          v-model="queryParams.unitPrice"
          placeholder="请输入单价"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="金额" prop="money">
        <el-input
          v-model="queryParams.money"
          placeholder="请输入金额"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="税率" prop="taxRate">
        <el-input
          v-model="queryParams.taxRate"
          placeholder="请输入税率"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="税额" prop="taxAmount">
        <el-input
          v-model="queryParams.taxAmount"
          placeholder="请输入税额"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="发票备注" prop="notes">
        <el-input
          v-model="queryParams.notes"
          placeholder="请输入发票备注"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="状态" prop="state">
        <el-input
          v-model="queryParams.state"
          placeholder="请输入状态"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="审批时间" prop="approvalTime">
        <el-date-picker clearable
          v-model="queryParams.approvalTime"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择审批时间">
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
          v-hasPermi="['contract:invoiceItem:add']"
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
          v-hasPermi="['contract:invoiceItem:edit']"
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
          v-hasPermi="['contract:invoiceItem:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['contract:invoiceItem:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="invoiceItemList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="主键" align="center" prop="id" />
      <el-table-column label="发票id" align="center" prop="invoiceId" />
      <el-table-column label="公司名称" align="center" prop="companyName" />
      <el-table-column label="统一社会信用代码" align="center" prop="creditCode" />
      <el-table-column label="合同名称" align="center" prop="contractName" />
      <el-table-column label="合同编码" align="center" prop="contractCode" />
      <el-table-column label="项目ID" align="center" prop="projectId" />
      <el-table-column label="项目编码" align="center" prop="projectCode" />
      <el-table-column label="项目名称" align="center" prop="projectName" />
      <el-table-column label="签订时间" align="center" prop="signingTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.signingTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="合同金额" align="center" prop="contractAmount" />
      <el-table-column label="购买方名称" align="center" prop="partyAName" />
      <el-table-column label="购买方纳税人识别号" align="center" prop="partyACreditCode" />
      <el-table-column label="购买方地址" align="center" prop="partyAAddr" />
      <el-table-column label="购买方联系电话" align="center" prop="partyAPhone" />
      <el-table-column label="购买方开户银行" align="center" prop="partyABank" />
      <el-table-column label="购买方银行账号" align="center" prop="partyABankCode" />
      <el-table-column label="购买方联系人" align="center" prop="partyAContacts" />
      <el-table-column label="购买方联系电话" align="center" prop="partyAContactsPhone" />
      <el-table-column label="销售方名称" align="center" prop="partyBName" />
      <el-table-column label="销售方纳税人识别号" align="center" prop="partyBCreditCode" />
      <el-table-column label="销售方地址" align="center" prop="partyBAddr" />
      <el-table-column label="销售方联系电话" align="center" prop="partyBPhone" />
      <el-table-column label="销售方开户银行" align="center" prop="partyBBank" />
      <el-table-column label="销售方银行账号" align="center" prop="partyBBankCode" />
      <el-table-column label="乙方联系人" align="center" prop="partyBContacts" />
      <el-table-column label="销售方联系电话" align="center" prop="partyBContactsPhone" />
      <el-table-column label="开票时间" align="center" prop="invoicingDate" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.invoicingDate, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="开票金额" align="center" prop="invoicingAmount" />
      <el-table-column label="发票代码" align="center" prop="invoiceCode" />
      <el-table-column label="发票号码" align="center" prop="invoiceNumber" />
      <el-table-column label="机器编号" align="center" prop="machineNumber" />
      <el-table-column label="校验码" align="center" prop="verificationCode" />
      <el-table-column label="发票项目名称" align="center" prop="item" />
      <el-table-column label="规格型号" align="center" prop="specification" />
      <el-table-column label="单位" align="center" prop="unit" />
      <el-table-column label="数量" align="center" prop="quantity" />
      <el-table-column label="单价" align="center" prop="unitPrice" />
      <el-table-column label="金额" align="center" prop="money" />
      <el-table-column label="税率" align="center" prop="taxRate" />
      <el-table-column label="税额" align="center" prop="taxAmount" />
      <el-table-column label="发票备注" align="center" prop="notes" />
      <el-table-column label="状态" align="center" prop="state" />
      <el-table-column label="审批时间" align="center" prop="approvalTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.approvalTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="点击量" align="center" prop="clickCount" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['contract:invoiceItem:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['contract:invoiceItem:remove']"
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

    <!-- 添加或修改发票明细对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="发票id" prop="invoiceId">
          <el-input v-model="form.invoiceId" placeholder="请输入发票id" />
        </el-form-item>
        <el-form-item label="公司名称" prop="companyName">
          <el-input v-model="form.companyName" placeholder="请输入公司名称" />
        </el-form-item>
        <el-form-item label="统一社会信用代码" prop="creditCode">
          <el-input v-model="form.creditCode" placeholder="请输入统一社会信用代码" />
        </el-form-item>
        <el-form-item label="合同名称" prop="contractName">
          <el-input v-model="form.contractName" placeholder="请输入合同名称" />
        </el-form-item>
        <el-form-item label="合同编码" prop="contractCode">
          <el-input v-model="form.contractCode" placeholder="请输入合同编码" />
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
        <el-form-item label="签订时间" prop="signingTime">
          <el-date-picker clearable
            v-model="form.signingTime"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择签订时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="合同金额" prop="contractAmount">
          <el-input v-model="form.contractAmount" placeholder="请输入合同金额" />
        </el-form-item>
        <el-form-item label="购买方名称" prop="partyAName">
          <el-input v-model="form.partyAName" placeholder="请输入购买方名称" />
        </el-form-item>
        <el-form-item label="购买方纳税人识别号" prop="partyACreditCode">
          <el-input v-model="form.partyACreditCode" placeholder="请输入购买方纳税人识别号" />
        </el-form-item>
        <el-form-item label="购买方地址" prop="partyAAddr">
          <el-input v-model="form.partyAAddr" placeholder="请输入购买方地址" />
        </el-form-item>
        <el-form-item label="购买方联系电话" prop="partyAPhone">
          <el-input v-model="form.partyAPhone" placeholder="请输入购买方联系电话" />
        </el-form-item>
        <el-form-item label="购买方开户银行" prop="partyABank">
          <el-input v-model="form.partyABank" placeholder="请输入购买方开户银行" />
        </el-form-item>
        <el-form-item label="购买方银行账号" prop="partyABankCode">
          <el-input v-model="form.partyABankCode" placeholder="请输入购买方银行账号" />
        </el-form-item>
        <el-form-item label="购买方联系人" prop="partyAContacts">
          <el-input v-model="form.partyAContacts" placeholder="请输入购买方联系人" />
        </el-form-item>
        <el-form-item label="购买方联系电话" prop="partyAContactsPhone">
          <el-input v-model="form.partyAContactsPhone" placeholder="请输入购买方联系电话" />
        </el-form-item>
        <el-form-item label="销售方名称" prop="partyBName">
          <el-input v-model="form.partyBName" placeholder="请输入销售方名称" />
        </el-form-item>
        <el-form-item label="销售方纳税人识别号" prop="partyBCreditCode">
          <el-input v-model="form.partyBCreditCode" placeholder="请输入销售方纳税人识别号" />
        </el-form-item>
        <el-form-item label="销售方地址" prop="partyBAddr">
          <el-input v-model="form.partyBAddr" placeholder="请输入销售方地址" />
        </el-form-item>
        <el-form-item label="销售方联系电话" prop="partyBPhone">
          <el-input v-model="form.partyBPhone" placeholder="请输入销售方联系电话" />
        </el-form-item>
        <el-form-item label="销售方开户银行" prop="partyBBank">
          <el-input v-model="form.partyBBank" placeholder="请输入销售方开户银行" />
        </el-form-item>
        <el-form-item label="销售方银行账号" prop="partyBBankCode">
          <el-input v-model="form.partyBBankCode" placeholder="请输入销售方银行账号" />
        </el-form-item>
        <el-form-item label="乙方联系人" prop="partyBContacts">
          <el-input v-model="form.partyBContacts" placeholder="请输入乙方联系人" />
        </el-form-item>
        <el-form-item label="销售方联系电话" prop="partyBContactsPhone">
          <el-input v-model="form.partyBContactsPhone" placeholder="请输入销售方联系电话" />
        </el-form-item>
        <el-form-item label="开票时间" prop="invoicingDate">
          <el-date-picker clearable
            v-model="form.invoicingDate"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择开票时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="开票金额" prop="invoicingAmount">
          <el-input v-model="form.invoicingAmount" placeholder="请输入开票金额" />
        </el-form-item>
        <el-form-item label="发票代码" prop="invoiceCode">
          <el-input v-model="form.invoiceCode" placeholder="请输入发票代码" />
        </el-form-item>
        <el-form-item label="发票号码" prop="invoiceNumber">
          <el-input v-model="form.invoiceNumber" placeholder="请输入发票号码" />
        </el-form-item>
        <el-form-item label="机器编号" prop="machineNumber">
          <el-input v-model="form.machineNumber" placeholder="请输入机器编号" />
        </el-form-item>
        <el-form-item label="校验码" prop="verificationCode">
          <el-input v-model="form.verificationCode" placeholder="请输入校验码" />
        </el-form-item>
        <el-form-item label="发票项目名称" prop="item">
          <el-input v-model="form.item" placeholder="请输入发票项目名称" />
        </el-form-item>
        <el-form-item label="规格型号" prop="specification">
          <el-input v-model="form.specification" placeholder="请输入规格型号" />
        </el-form-item>
        <el-form-item label="单位" prop="unit">
          <el-input v-model="form.unit" placeholder="请输入单位" />
        </el-form-item>
        <el-form-item label="数量" prop="quantity">
          <el-input v-model="form.quantity" placeholder="请输入数量" />
        </el-form-item>
        <el-form-item label="单价" prop="unitPrice">
          <el-input v-model="form.unitPrice" placeholder="请输入单价" />
        </el-form-item>
        <el-form-item label="金额" prop="money">
          <el-input v-model="form.money" placeholder="请输入金额" />
        </el-form-item>
        <el-form-item label="税率" prop="taxRate">
          <el-input v-model="form.taxRate" placeholder="请输入税率" />
        </el-form-item>
        <el-form-item label="税额" prop="taxAmount">
          <el-input v-model="form.taxAmount" placeholder="请输入税额" />
        </el-form-item>
        <el-form-item label="发票备注" prop="notes">
          <el-input v-model="form.notes" placeholder="请输入发票备注" />
        </el-form-item>
        <el-form-item label="状态" prop="state">
          <el-input v-model="form.state" placeholder="请输入状态" />
        </el-form-item>
        <el-form-item label="审批时间" prop="approvalTime">
          <el-date-picker clearable
            v-model="form.approvalTime"
            type="date"
            value-format="yyyy-MM-dd"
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
import { listInvoiceItem, getInvoiceItem, delInvoiceItem, addInvoiceItem, updateInvoiceItem } from "@/api/contract/invoiceItem";

export default {
  name: "InvoiceItem",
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
      // 发票明细表格数据
      invoiceItemList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 点击量时间范围
      daterangeInvoicingDate: [],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        invoiceId: null,
        companyName: null,
        creditCode: null,
        contractName: null,
        contractCode: null,
        projectId: null,
        projectCode: null,
        projectName: null,
        signingTime: null,
        contractAmount: null,
        partyAName: null,
        partyACreditCode: null,
        partyAAddr: null,
        partyAPhone: null,
        partyABank: null,
        partyABankCode: null,
        partyAContacts: null,
        partyAContactsPhone: null,
        partyBName: null,
        partyBCreditCode: null,
        partyBAddr: null,
        partyBPhone: null,
        partyBBank: null,
        partyBBankCode: null,
        partyBContacts: null,
        partyBContactsPhone: null,
        invoicingDate: null,
        invoicingAmount: null,
        invoiceCode: null,
        invoiceNumber: null,
        machineNumber: null,
        verificationCode: null,
        item: null,
        specification: null,
        unit: null,
        quantity: null,
        unitPrice: null,
        money: null,
        taxRate: null,
        taxAmount: null,
        notes: null,
        state: null,
        approvalTime: null,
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
        contractName: [
          { required: true, message: "合同名称不能为空", trigger: "blur" }
        ],
        contractCode: [
          { required: true, message: "合同编码不能为空", trigger: "blur" }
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
    /** 查询发票明细列表 */
    getList() {
      this.loading = true;
      this.queryParams.params = {};
      if (null != this.daterangeInvoicingDate && '' != this.daterangeInvoicingDate) {
        this.queryParams.params["beginInvoicingDate"] = this.daterangeInvoicingDate[0];
        this.queryParams.params["endInvoicingDate"] = this.daterangeInvoicingDate[1];
      }
      listInvoiceItem(this.queryParams).then(response => {
        this.invoiceItemList = response.rows;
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
        invoiceId: null,
        companyName: null,
        creditCode: null,
        contractName: null,
        contractCode: null,
        projectId: null,
        projectCode: null,
        projectName: null,
        signingTime: null,
        contractAmount: null,
        partyAName: null,
        partyACreditCode: null,
        partyAAddr: null,
        partyAPhone: null,
        partyABank: null,
        partyABankCode: null,
        partyAContacts: null,
        partyAContactsPhone: null,
        partyBName: null,
        partyBCreditCode: null,
        partyBAddr: null,
        partyBPhone: null,
        partyBBank: null,
        partyBBankCode: null,
        partyBContacts: null,
        partyBContactsPhone: null,
        invoicingDate: null,
        invoicingAmount: null,
        invoiceCode: null,
        invoiceNumber: null,
        machineNumber: null,
        verificationCode: null,
        item: null,
        specification: null,
        unit: null,
        quantity: null,
        unitPrice: null,
        money: null,
        taxRate: null,
        taxAmount: null,
        notes: null,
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
      this.daterangeInvoicingDate = [];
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
      this.title = "添加发票明细";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getInvoiceItem(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改发票明细";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateInvoiceItem(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addInvoiceItem(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除发票明细编号为"' + ids + '"的数据项？').then(function() {
        return delInvoiceItem(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('contract/invoiceItem/export', {
        ...this.queryParams
      }, `invoiceItem_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
