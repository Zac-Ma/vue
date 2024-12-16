<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="公司名称" prop="companyName">
        <el-input v-model="queryParams.companyName" placeholder="请输入公司名称" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="统一社会信用代码" prop="creditCode" label-width="130px">
        <el-input v-model="queryParams.creditCode" placeholder="请输入统一社会信用代码" clearable
          @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="注册资本" prop="registeredCapital">
        <el-input v-model="queryParams.registeredCapital" placeholder="请输入注册资本" clearable style="width: 200px"
          @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="成立日期" prop="dateOfIncorporation">
        <el-date-picker clearable v-model="queryParams.dateOfIncorporation" type="date" value-format="yyyy-MM-dd"
          placeholder="请选择成立日期">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="所属省份" prop="province">
        <el-select v-model="queryParams.province" placeholder="请选择所属省份" clearable>
          <el-option v-for="dict in dict.type.app_province" :key="dict.value" :label="dict.label" :value="dict.value" />
        </el-select>
      </el-form-item>
      <el-form-item label="参保人数" prop="numberOfInsuredPersons">
        <el-input v-model="queryParams.numberOfInsuredPersons" placeholder="请输入参保人数" clearable
          @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="公司类型" prop="companyType">
        <el-select v-model="queryParams.companyType" placeholder="请选择公司类型" clearable>
          <el-option v-for="dict in dict.type.app_company_type" :key="dict.value" :label="dict.label"
            :value="dict.value" />
        </el-select>
      </el-form-item>
      <el-form-item label="联系电话" prop="contactNumber">
        <el-input v-model="queryParams.contactNumber" placeholder="请输入联系电话" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="联系人" prop="contacts">
        <el-input v-model="queryParams.contacts" placeholder="请输入联系人" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="服务类别" prop="serviceCategory">
        <el-select v-model="queryParams.serviceCategory" placeholder="请选择服务类别" clearable>
          <el-option v-for="dict in dict.type.app_service_category" :key="dict.value" :label="dict.label"
            :value="dict.value" />
        </el-select>
      </el-form-item>
      <el-form-item label="服务领域" prop="serviceArea">
        <el-select v-model="queryParams.serviceArea" placeholder="请选择服务领域" clearable>
          <el-option v-for="dict in dict.type.app_service_area" :key="dict.value" :label="dict.label"
            :value="dict.value" />
        </el-select>
      </el-form-item>
      <el-form-item label="服务行业" prop="serviceTrade">
        <el-select v-model="queryParams.serviceTrade" placeholder="请选择服务行业" clearable>
          <el-option v-for="dict in dict.type.app_service_trade" :key="dict.value" :label="dict.label"
            :value="dict.value" />
        </el-select>
      </el-form-item>
      <el-form-item label="申请时间" prop="applyTime">
        <el-date-picker clearable v-model="queryParams.applyTime" type="date" value-format="yyyy-MM-dd"
          placeholder="请选择申请时间">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="企业角色" prop="corporateRole">
        <el-select v-model="queryParams.corporateRole" placeholder="请选择企业角色" clearable>
          <el-option v-for="dict in dict.type.app_corporate_role" :key="dict.value" :label="dict.label"
            :value="dict.value" />
        </el-select>
      </el-form-item>
      
      <el-form-item label="服务商类型" prop="corporateRole" label-width="120px">
        <el-select v-model="queryParams.serviceType" placeholder="请选择服务商类型" clearable>
          <el-option
            v-for="dict in dict.type.app_service_type"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>

      
      
      <el-form-item label="服务商状态" prop="companyStatus" label-width="120px">
        <el-select v-model="queryParams.companyStatus" placeholder="请选择服务商状态" clearable>
          <el-option
            v-for="dict in dict.type.app_company_status"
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
        <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="handleAdd"
          v-hasPermi="['company:CompanyInformation:add']">新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="success" plain icon="el-icon-edit" size="mini" :disabled="single" @click="handleUpdate"
          v-hasPermi="['company:CompanyInformation:edit']">修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="danger" plain icon="el-icon-delete" size="mini" :disabled="multiple" @click="handleDelete"
          v-hasPermi="['company:CompanyInformation:remove']">删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="warning" plain icon="el-icon-download" size="mini" @click="handleExport"
          v-hasPermi="['company:CompanyInformation:export']">导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="CompanyInformationList" @selection-change="handleSelectionChange"
      @cell-click="openDetail">
      <el-table-column type="selection" width="55" align="center" />
      <!-- <el-table-column label="id" align="center" prop="id" /> -->
      <el-table-column label="公司名称" align="center" prop="companyName" width="240" />
      <el-table-column label="统一社会信用代码" align="center" prop="creditCode" width="240" />
      <el-table-column label="注册资本" align="center" prop="registeredCapital" width="160" />
      <el-table-column label="成立日期" align="center" prop="dateOfIncorporation" width="120">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.dateOfIncorporation, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column label="所属省份" align="center" prop="province">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_province" :value="scope.row.province"/>
        </template>
      </el-table-column> -->
      <el-table-column label="企业logo" align="center" prop="enterpriseLogo" width="100">
        <template slot-scope="scope">
          <image-preview :src="scope.row.enterpriseLogo" :width="50" :height="50" />
        </template>
      </el-table-column>
      <el-table-column label="企业图片" align="center" prop="enterpriseImage" width="100">
        <template slot-scope="scope">
          <image-preview :src="scope.row.enterpriseImage" :width="50" :height="50" />
        </template>
      </el-table-column>
      <el-table-column label="参保人数" align="center" prop="numberOfInsuredPersons" />
      <!-- <el-table-column label="公司类型" align="center" prop="companyType">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_company_type" :value="scope.row.companyType"/>
        </template>
      </el-table-column> -->
      <!-- <el-table-column label="联系电话" align="center" prop="contactNumber" />
      <el-table-column label="联系人" align="center" prop="contacts" /> -->
      <el-table-column label="服务类别" align="center" prop="serviceCategory">
        <template slot-scope="scope" v-if="scope.row.serviceCategory">
          <dict-tag2 :options="dict.type.app_service_category"
            :value="scope.row.serviceCategory.replace(/\s/g, '').split(',')" />
        </template>
      </el-table-column>
      <el-table-column label="服务领域" align="center" prop="serviceArea">
        <template slot-scope="scope" v-if="scope.row.serviceArea">
          <dict-tag2 :options="dict.type.app_service_area" :value="scope.row.serviceArea.replace(/\s/g, '').split(',')" />
        </template>
      </el-table-column>
      <el-table-column label="服务行业" align="center" prop="serviceTrade">
        <template slot-scope="scope" v-if="scope.row.serviceTrade">
          <dict-tag2 :options="dict.type.app_service_trade"
            :value="scope.row.serviceTrade.replace(/\s/g, '').split(',')" />
        </template>
      </el-table-column>
      <!-- <el-table-column label="草稿状态" align="center" prop="draftStatus" /> -->
      <el-table-column label="审核状态" align="center" prop="auditStatus">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_audit_status" :value="scope.row.auditStatus" />
        </template>
      </el-table-column>
      <!-- <el-table-column label="申请时间" align="center" prop="applyTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.applyTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column> -->
      <!-- <el-table-column label="点击量" align="center" prop="clickCount" /> -->
      <el-table-column label="显示排序" align="center" prop="orderId" />

      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button size="mini" type="text" icon="el-icon-edit" @click="handleUpdate(scope.row)"
            v-hasPermi="['company:CompanyInformation:edit']">修改</el-button>
          <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)"
            v-hasPermi="['company:CompanyInformation:remove']">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
      @pagination="getList" />

    <!-- 添加或修改服务商基本信息对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="80%" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="180px">
        <el-form-item label="公司名称" prop="companyName">
          <el-input v-model="form.companyName" placeholder="请输入公司名称" />
        </el-form-item>
        <el-form-item label="统一社会信用代码" prop="creditCode">
          <el-input v-model="form.creditCode" placeholder="请输入统一社会信用代码" />
        </el-form-item>
        <el-form-item label="法定代表人" prop="legalRepresentative">
          <el-input v-model="form.legalRepresentative" placeholder="请输入法定代表人" />
        </el-form-item>
        <el-form-item label="注册资本" prop="registeredCapital">
          <el-input v-model="form.registeredCapital" placeholder="请输入注册资本" />
        </el-form-item>
        <el-form-item label="实缴资本" prop="paidinCapital">
          <el-input v-model="form.paidinCapital" placeholder="请输入实缴资本" />
        </el-form-item>
        <el-form-item label="成立日期" prop="dateOfIncorporation">
          <el-date-picker clearable v-model="form.dateOfIncorporation" type="date" value-format="yyyy-MM-dd"
            placeholder="请选择成立日期">
          </el-date-picker>
      </el-form-item>
          <el-form-item label="核准日期" prop="approvalDate">   
          <el-date-picker clearable v-model="form.approvalDate" type="date" value-format="yyyy-MM-dd"
            placeholder="请选择核准日期">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="营业期限" prop="businessTerm">
          <el-input v-model="form.businessTerm" placeholder="请输入营业期限" />
        </el-form-item>
        <el-form-item label="所属地区" prop="province">
          <el-select v-model="form.province" placeholder="请选择所属省份">
            <el-option v-for="dict in dict.type.app_province" :key="dict.value" :label="dict.label"
              :value="dict.value"></el-option>
          </el-select>
        <!-- </el-form-item> -->
        <!-- <el-form-item label="所属城市" prop="city"> -->
          <el-select v-model="form.city" placeholder="请选择所属城市">
            <el-option v-for="dict in dict.type.app_city" :key="dict.value" :label="dict.label"
              :value="dict.value"></el-option>
          </el-select>
        <!-- </el-form-item> -->
        <!-- <el-form-item label="所属区县" prop="county"> -->
          <el-select v-model="form.county" placeholder="请选择所属区县">
            <el-option v-for="dict in dict.type.app_county" :key="dict.value" :label="dict.label"
              :value="dict.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="纳税人识别号" prop="taxpayerIdentificationNumber">
          <el-input v-model="form.taxpayerIdentificationNumber" placeholder="请输入纳税人识别号" />
        </el-form-item>
        <el-form-item label="企业logo" prop="enterpriseLogo">
          <image-upload v-model="form.enterpriseLogo" />
        </el-form-item>
        <el-form-item label="企业图片" prop="enterpriseImage">
          <image-upload v-model="form.enterpriseImage" />
        </el-form-item>
        <el-form-item label="注册号" prop="registrationNumber">
          <el-input v-model="form.registrationNumber" placeholder="请输入注册号" />
        </el-form-item>
        <el-form-item label="组织机构代码" prop="organizationalCode">
          <el-input v-model="form.organizationalCode" placeholder="请输入组织机构代码" />
        </el-form-item>
        <el-form-item label="参保人数" prop="numberOfInsuredPersons">
          <el-input v-model="form.numberOfInsuredPersons" placeholder="请输入参保人数" />
        </el-form-item>
        <el-form-item label="公司类型" prop="companyType">
          <el-select v-model="form.companyType" placeholder="请选择公司类型">
            <el-option v-for="dict in dict.type.app_company_type" :key="dict.value" :label="dict.label"
              :value="dict.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="所属行业" prop="industry">
          <el-select v-model="form.industry" placeholder="请选择所属行业">
            <el-option v-for="dict in dict.type.app_industry" :key="dict.value" :label="dict.label"
              :value="dict.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="曾用名" prop="nameUsedBefore">
          <el-input v-model="form.nameUsedBefore" placeholder="请输入曾用名" />
        </el-form-item>
        <el-form-item label="注册地址" prop="companyRegisteredAddress">
          <el-input v-model="form.companyRegisteredAddress" placeholder="请输入注册地址" />
        </el-form-item>
        <el-form-item label="最新年报地址" prop="latestAnnualReportAddress">
          <el-input v-model="form.latestAnnualReportAddress" placeholder="请输入最新年报地址" />
        </el-form-item>
        <el-form-item label="经度" prop="longitude">
          <el-input v-model="form.longitude" placeholder="请输入经度" />
        </el-form-item>
        <el-form-item label="纬度" prop="latitude">
          <el-input v-model="form.latitude" placeholder="请输入纬度" />
        </el-form-item>
        <el-form-item label="网址" prop="website">
          <el-input v-model="form.website" placeholder="请输入网址" />
        </el-form-item>
        <el-form-item label="微信公众号" prop="wechatOfficialAccount">
          <el-input v-model="form.wechatOfficialAccount" placeholder="请输入微信公众号" />
        </el-form-item>
        <el-form-item label="联系电话" prop="contactNumber">
          <el-input v-model="form.contactNumber" placeholder="请输入联系电话" />
        </el-form-item>
        <el-form-item label="联系人" prop="contacts">
          <el-input v-model="form.contacts" placeholder="请输入联系人" />
        </el-form-item>
        <el-form-item label="公司电话" prop="companyOfficeNumber">
          <el-input v-model="form.companyOfficeNumber" placeholder="请输入公司电话" />
        </el-form-item>
        <el-form-item label="邮箱" prop="mailbox">
          <el-input v-model="form.mailbox" placeholder="请输入邮箱" />
        </el-form-item>
        <el-form-item label="其他邮箱" prop="otherEmailAddresses">
          <el-input v-model="form.otherEmailAddresses" placeholder="请输入其他邮箱" />
        </el-form-item>
        <el-form-item label="经营范围" prop="natureOfBusiness">
          <el-input v-model="form.natureOfBusiness" placeholder="请输入经营范围" />
        </el-form-item>
        <el-form-item label="服务类别" prop="serviceCategory">
          <el-select v-model="form.serviceCategoryArray" multiple placeholder="请选择服务类别">
            <el-option v-for="dict in dict.type.app_service_category" :key="dict.value" :label="dict.label"
              :value="dict.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="服务领域" prop="serviceArea">
          <el-select v-model="form.serviceAreaArray" multiple placeholder="请选择服务领域">
            <el-option v-for="dict in dict.type.app_service_area" :key="dict.value" :label="dict.label"
              :value="dict.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="服务行业" prop="serviceTrade">
          <el-select v-model="form.serviceTradeArray" multiple placeholder="请选择服务行业">
            <el-option v-for="dict in dict.type.app_service_trade" :key="dict.value" :label="dict.label"
              :value="dict.value"></el-option>
          </el-select>
        </el-form-item>
        <!-- <el-form-item label="审核人" prop="auditUser">
          <el-input v-model="form.auditUser" placeholder="请输入审核人" />
        </el-form-item>
        <el-form-item label="审核时间" prop="auditTime">
          <el-date-picker clearable v-model="form.auditTime" type="date" value-format="yyyy-MM-dd" placeholder="请选择审核时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="申请时间" prop="applyTime">
          <el-date-picker clearable v-model="form.applyTime" type="date" value-format="yyyy-MM-dd" placeholder="请选择申请时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="点击量" prop="clickCount">
          <el-input v-model="form.clickCount" placeholder="请输入点击量" />
        </el-form-item> -->
        <el-form-item label="企业介绍">
          <editor v-model="form.description" :min-height="192" />
        </el-form-item>
        <el-form-item label="企业标签" prop="label">
          <el-input v-model="form.label" placeholder="请输入企业标签" />
        </el-form-item>
        <el-form-item label="营业执照照片" prop="businessImage">
          <image-upload v-model="form.businessImage" />
        </el-form-item>
        <el-form-item label="企业授权书" prop="authorization">
          <file-upload v-model="form.authorization" />
        </el-form-item>
        <el-form-item label="企业视频" prop="corporateVideo">
          <file-upload v-model="form.corporateVideo" />
        </el-form-item>
        <el-form-item label="企业角色" prop="corporateRole">
          <el-select v-model="form.corporateRole" placeholder="请选择企业角色">
            <el-option v-for="dict in dict.type.app_corporate_role" :key="dict.value" :label="dict.label"
              :value="dict.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="企业状态" prop="companyStatus">
          <el-select v-model="form.companyStatus" placeholder="请选择企业状态">
            <el-option v-for="dict in dict.type.app_company_status" :key="dict.value" :label="dict.label"
              :value="dict.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="显示排序" prop="orderId">
          <el-input v-model="form.orderId" placeholder="请输入排序编号，数值越大，排序越靠前" width="120" />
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
import { listCompanyInformation, getCompanyInformation, delCompanyInformation, addCompanyInformation, updateCompanyInformation } from "@/api/company/CompanyInformation";
import DictTag2 from '@/components/DictTag2/index.vue'
import CompanyAllInfo from '@/components/menhuForAdmin/companyAllInfo.vue';

export default {
  name: "CompanyInformation",
  dicts: ['app_service_area', 'app_corporate_role', 'app_service_trade', 'app_province', 'app_company_type', 'app_service_category', 'app_county', 'app_city', 'app_industry', 'app_audit_status','app_service_type','app_service_provider_batch'],
  //引入组件
  components: {
    DictTag2,
    CompanyAllInfo,
  },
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
        companyName: null,
        creditCode: null,
        registeredCapital: null,
        dateOfIncorporation: null,
        province: null,
        enterpriseImage: null,
        numberOfInsuredPersons: null,
        companyType: null,
        contactNumber: null,
        contacts: null,
        serviceCategory: null,
        serviceArea: null,
        serviceTrade: null,
        draftStatus: null,
        auditStatus: null,
        applyTime: null,
        corporateRole: null,
        serviceType:null,
        companyStatus:null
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
    // 表单重置
    reset() {
      this.form = {
        id: null,
        companyName: null,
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
        corporateRole: null,
        orderId: null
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
        this.title = "修改服务商基本信息";


        //回显 后端返回的三个字符串去空格后转数组
        this.form.serviceCategoryArray = response.data.serviceCategory.replace(/\s/g, "").split(',')
        this.form.serviceAreaArray = response.data.serviceArea.replace(/\s/g, "").split(',')
        this.form.serviceTradeArray = response.data.serviceTrade.replace(/\s/g, "").split(',')
      });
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
      const IDs = row.id || this.ids;
      this.$modal.confirm('是否确认删除服务商基本信息编号为"' + IDs + '"的数据项？').then(function () {
        return delCompanyInformation(IDs);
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
