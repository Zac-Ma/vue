<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="128px">
      <el-form-item label="项目编码" prop="projectCode">
        <el-input
          v-model="queryParams.projectCode"
          placeholder="请输入项目编码"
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
      <el-form-item label="项目名称" prop="projectName">
        <el-input
          v-model="queryParams.projectName"
          placeholder="请输入项目名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="项目类型" prop="projectType">
        <el-select v-model="queryParams.projectType" placeholder="请选择项目类型" clearable>
          <el-option
            v-for="dict in dict.type.app_project_type"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="项目性质" prop="projectNature">
        <el-select v-model="queryParams.projectNature" placeholder="请选择项目性质" clearable>
          <el-option
            v-for="dict in dict.type.app_project_nature"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="项目开始时间">
        <el-date-picker
          v-model="daterangeBeginTime"
          style="width: 240px"
          value-format="yyyy-MM-dd"
          type="daterange"
          range-separator="-"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
        ></el-date-picker>
      </el-form-item>
      <el-form-item label="项目结束时间">
        <el-date-picker
          v-model="daterangeEndTime"
          style="width: 240px"
          value-format="yyyy-MM-dd"
          type="daterange"
          range-separator="-"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
        ></el-date-picker>
      </el-form-item>
      <el-form-item label="预计投资金额" prop="expectedInvestment">
        <el-input
          v-model="queryParams.expectedInvestment"
          placeholder="请输入预计投资金额"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <!-- <el-form-item label="市" prop="city">
        <el-select v-model="queryParams.city" placeholder="请选择市" clearable>
          <el-option
            v-for="dict in dict.type.app_city"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="归口部门" prop="relevantDepartment">
        <el-select v-model="queryParams.relevantDepartment" placeholder="请选择归口部门" clearable>
          <el-option
            v-for="dict in dict.type.app_relevant_department"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="单位类型" prop="unitType">
        <el-select v-model="queryParams.unitType" placeholder="请选择单位类型" clearable>
          <el-option
            v-for="dict in dict.type.app_unit_type"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="企业类型" prop="companyType">
        <el-select v-model="queryParams.companyType" placeholder="请选择企业类型" clearable>
          <el-option
            v-for="dict in dict.type.app_company_type"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item> -->
      <!-- <el-form-item label="注册时间">
        <el-date-picker
          v-model="daterangeRegistrTime"
          style="width: 240px"
          value-format="yyyy-MM-dd"
          type="daterange"
          range-separator="-"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
        ></el-date-picker>
      </el-form-item> -->
      <el-form-item label="企业规模" prop="companyLevel">
        <el-select v-model="queryParams.companyLevel" placeholder="请选择企业规模" clearable>
          <el-option
            v-for="dict in dict.type.app_company_level"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="项目状态" prop="state">
        <el-select v-model="queryParams.state" placeholder="请选择项目状态" clearable>
          <el-option
            v-for="dict in dict.type.app_project_state"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="项目阶段 " prop="stage">
        <el-select v-model="queryParams.stage" placeholder="请选择项目阶段" clearable>
          <el-option
            v-for="dict in dict.type.app_project_stage"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <!-- <el-form-item label="上一年度营业收入(万元）" prop="operatingRevenue">
        <el-input
          v-model="queryParams.operatingRevenue"
          placeholder="请输入上一年度营业收入(万元）"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="上一年度产值(万元)" prop="productValue">
        <el-input
          v-model="queryParams.productValue"
          placeholder="请输入上一年度产值(万元)"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="上一年度研发费用(万元)" prop="rdCost">
        <el-input
          v-model="queryParams.rdCost"
          placeholder="请输入上一年度研发费用(万元)"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="上一年度信息化费用(万元)" prop="informationSystemCost">
        <el-input
          v-model="queryParams.informationSystemCost"
          placeholder="请输入上一年度信息化费用(万元)"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="联系人" prop="contacts">
        <el-input
          v-model="queryParams.contacts"
          placeholder="请输入联系人"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="联系电话" prop="contactNumber">
        <el-input
          v-model="queryParams.contactNumber"
          placeholder="请输入联系电话"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="联系人邮箱" prop="contactsEmail">
        <el-input
          v-model="queryParams.contactsEmail"
          placeholder="请输入联系人邮箱"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="实际经营地址" prop="businessAddress">
        <el-input
          v-model="queryParams.businessAddress"
          placeholder="请输入实际经营地址"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="项目实施地址" prop="constructionAddress">
        <el-input
          v-model="queryParams.constructionAddress"
          placeholder="请输入项目实施地址"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="企业人数" prop="peopleNumber">
        <el-input
          v-model="queryParams.peopleNumber"
          placeholder="请输入企业人数"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="信息化人数" prop="computerPeopleNumber">
        <el-input
          v-model="queryParams.computerPeopleNumber"
          placeholder="请输入信息化人数"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="本科以上人数" prop="bachelorDegreeNumber">
        <el-input
          v-model="queryParams.bachelorDegreeNumber"
          placeholder="请输入本科以上人数"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="中级职称以上人数" prop="intermediateTitleNumber">
        <el-input
          v-model="queryParams.intermediateTitleNumber"
          placeholder="请输入中级职称以上人数"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item> -->
      <!-- <el-form-item label="创建时间">
        <el-date-picker
          v-model="daterangeCreateTime"
          style="width: 240px"
          value-format="yyyy-MM-dd"
          type="daterange"
          range-separator="-"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
        ></el-date-picker>
      </el-form-item> -->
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
          v-hasPermi="['project:projectBaseInfo:add']"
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
          v-hasPermi="['project:projectBaseInfo:edit']"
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
          v-hasPermi="['project:projectBaseInfo:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['project:projectBaseInfo:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="projectBaseInfoList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="id" align="center" prop="id" />
      <el-table-column label="项目id" align="center" prop="projectId" />
      <el-table-column label="项目编码" align="center" prop="projectCode" />
      <el-table-column label="公司名称" align="center" prop="companyName" />
      <el-table-column label="统一社会信用代码" align="center" prop="creditCode" />
      <el-table-column label="项目名称" align="center" prop="projectName" />
      <el-table-column label="项目类型" align="center" prop="projectType">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_project_type" :value="scope.row.projectType"/>
        </template>
      </el-table-column>
      <el-table-column label="项目性质" align="center" prop="projectNature">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_project_nature" :value="scope.row.projectNature"/>
        </template>
      </el-table-column>
      <el-table-column label="项目状态" align="center" prop="state">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_project_state" :value="scope.row.appProjectState"/>
        </template>
      </el-table-column>
      <el-table-column label="项目阶段" align="center" prop="stage">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_project_stage" :value="scope.row.appProjectStage"/>
        </template>
      </el-table-column>
      <el-table-column label="项目开始时间" align="center" prop="beginTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.beginTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="项目结束时间" align="center" prop="endTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.endTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="预计投资金额" align="center" prop="expectedInvestment" />
      <el-table-column label="省" align="center" prop="province">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_province" :value="scope.row.province"/>
        </template>
      </el-table-column>
      <el-table-column label="市" align="center" prop="city">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_city" :value="scope.row.city"/>
        </template>
      </el-table-column>
      <el-table-column label="区县" align="center" prop="county">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_county" :value="scope.row.county"/>
        </template>
      </el-table-column>
      <el-table-column label="归口部门" align="center" prop="relevantDepartment">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_relevant_department" :value="scope.row.relevantDepartment"/>
        </template>
      </el-table-column>
      <el-table-column label="单位类型" align="center" prop="unitType">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_unit_type" :value="scope.row.unitType"/>
        </template>
      </el-table-column>
      <el-table-column label="企业类型" align="center" prop="companyType">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_company_type" :value="scope.row.companyType"/>
        </template>
      </el-table-column>
      <el-table-column label="注册时间" align="center" prop="registrTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.registrTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="企业规模" align="center" prop="companyLevel">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_company_level" :value="scope.row.companyLevel"/>
        </template>
      </el-table-column>
      <el-table-column label="联系人" align="center" prop="contacts" />
      <el-table-column label="联系电话" align="center" prop="contactNumber" />
      <el-table-column label="实际经营地址" align="center" prop="businessAddress" />
      <el-table-column label="企业人数" align="center" prop="peopleNumber" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['project:projectBaseInfo:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['project:projectBaseInfo:remove']"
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

    <!-- 添加或修改项目管理对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="80%" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="180px">
        <el-form-item label="项目id" prop="projectId">
          <el-input v-model="form.projectId" placeholder="请输入项目id" />
        </el-form-item>
        <el-form-item label="项目编码" prop="projectCode">
          <el-input v-model="form.projectCode" placeholder="请输入项目编码" />
        </el-form-item>
        <el-form-item label="公司名称" prop="companyName">
          <el-input v-model="form.companyName" placeholder="请输入公司名称" />
        </el-form-item>
        <el-form-item label="统一社会信用代码" prop="creditCode">
          <el-input v-model="form.creditCode" placeholder="请输入统一社会信用代码" />
        </el-form-item>
        <el-form-item label="项目名称" prop="projectName">
          <el-input v-model="form.projectName" placeholder="请输入项目名称" />
        </el-form-item>
        <el-form-item label="项目类型" prop="projectType">
          <el-select v-model="form.projectType" placeholder="请选择项目类型">
            <el-option
              v-for="dict in dict.type.app_project_type"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="项目性质" prop="projectNature">
          <el-select v-model="form.projectNature" placeholder="请选择项目性质">
            <el-option
              v-for="dict in dict.type.app_project_nature"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="项目开始时间" prop="beginTime">
          <el-date-picker clearable
            v-model="form.beginTime"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择项目开始时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="项目结束时间" prop="endTime">
          <el-date-picker clearable
            v-model="form.endTime"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择项目结束时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="项目状态" prop="state">
        <el-select v-model="form.state" placeholder="请选择项目状态" clearable>
          <el-option
            v-for="dict in dict.type.app_project_state"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="项目阶段 " prop="stage">
        <el-select v-model="form.stage" placeholder="请选择项目阶段" clearable>
          <el-option
            v-for="dict in dict.type.app_project_stage"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
        <el-form-item label="预计投资金额" prop="expectedInvestment">
          <el-input v-model="form.expectedInvestment" placeholder="请输入预计投资金额" />
        </el-form-item>
        <el-form-item label="省" prop="province">
          <el-select v-model="form.province" placeholder="请选择省">
            <el-option
              v-for="dict in dict.type.app_province"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="市" prop="city">
          <el-select v-model="form.city" placeholder="请选择市">
            <el-option
              v-for="dict in dict.type.app_city"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="区县" prop="county">
          <el-select v-model="form.county" placeholder="请选择区县">
            <el-option
              v-for="dict in dict.type.app_county"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="归口部门" prop="relevantDepartment">
          <el-select v-model="form.relevantDepartment" placeholder="请选择归口部门">
            <el-option
              v-for="dict in dict.type.app_relevant_department"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="单位类型" prop="unitType">
          <el-select v-model="form.unitType" placeholder="请选择单位类型">
            <el-option
              v-for="dict in dict.type.app_unit_type"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="企业类型" prop="companyType">
          <el-select v-model="form.companyType" placeholder="请选择企业类型">
            <el-option
              v-for="dict in dict.type.app_company_type"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="注册时间" prop="registrTime">
          <el-date-picker clearable
            v-model="form.registrTime"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择注册时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="企业规模" prop="companyLevel">
          <el-select v-model="form.companyLevel" placeholder="请选择企业规模">
            <el-option
              v-for="dict in dict.type.app_company_level"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="上一年度营业收入(万元）" prop="operatingRevenue">
          <el-input v-model="form.operatingRevenue" placeholder="请输入上一年度营业收入(万元）" />
        </el-form-item>
        <el-form-item label="上一年度产值(万元)" prop="productValue">
          <el-input v-model="form.productValue" placeholder="请输入上一年度产值(万元)" />
        </el-form-item>
        <el-form-item label="上一年度研发费用(万元)" prop="rdCost">
          <el-input v-model="form.rdCost" placeholder="请输入上一年度研发费用(万元)" />
        </el-form-item>
        <el-form-item label="上一年度信息化费用(万元)" prop="informationSystemCost">
          <el-input v-model="form.informationSystemCost" placeholder="请输入上一年度信息化费用(万元)" />
        </el-form-item>
        <el-form-item label="联系人" prop="contacts">
          <el-input v-model="form.contacts" placeholder="请输入联系人" />
        </el-form-item>
        <el-form-item label="联系电话" prop="contactNumber">
          <el-input v-model="form.contactNumber" placeholder="请输入联系电话" />
        </el-form-item>
        <el-form-item label="联系人邮箱" prop="contactsEmail">
          <el-input v-model="form.contactsEmail" placeholder="请输入联系人邮箱" />
        </el-form-item>
        <el-form-item label="实际经营地址" prop="businessAddress">
          <el-input v-model="form.businessAddress" placeholder="请输入实际经营地址" />
        </el-form-item>
        <el-form-item label="项目实施地址" prop="constructionAddress">
          <el-input v-model="form.constructionAddress" placeholder="请输入项目实施地址" />
        </el-form-item>
        <el-form-item label="企业人数" prop="peopleNumber">
          <el-input v-model="form.peopleNumber" placeholder="请输入企业人数" />
        </el-form-item>
        <el-form-item label="信息化人数" prop="computerPeopleNumber">
          <el-input v-model="form.computerPeopleNumber" placeholder="请输入信息化人数" />
        </el-form-item>
        <el-form-item label="本科以上人数" prop="bachelorDegreeNumber">
          <el-input v-model="form.bachelorDegreeNumber" placeholder="请输入本科以上人数" />
        </el-form-item>
        <el-form-item label="中级职称以上人数" prop="intermediateTitleNumber">
          <el-input v-model="form.intermediateTitleNumber" placeholder="请输入中级职称以上人数" />
        </el-form-item>
        <el-form-item label="企业基本情况" prop="basicInformation">
          <el-input v-model="form.basicInformation" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="数字化改造内容描述" prop="digitalTransformation">
          <el-input v-model="form.digitalTransformation" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="数字化现状" prop="digitalSituation">
          <el-input v-model="form.digitalSituation" type="textarea" placeholder="请输入内容" />
        </el-form-item>

        <el-form-item label="国内销售占比" prop="domesticSalesProportion">
          <el-input v-model="form.domesticSalesProportion" placeholder="请输入国内销售占比" />
        </el-form-item>
        <el-form-item label="国外销售占比" prop="foreignSalesProportion">
          <el-input v-model="form.foreignSalesProportion" placeholder="请输入国外销售占比" />
        </el-form-item>
        <el-form-item label="联系人职务" prop="contactsDuties">
          <el-input v-model="form.contactsDuties" placeholder="请输入联系人职务" />
        </el-form-item>
        <el-form-item label="数字化水平" prop="digitalizationLevel">
          <el-input v-model="form.digitalizationLevel" placeholder="请输入数字化水平" />
        </el-form-item>
        <el-form-item label="专精特新小巨人" prop="littleGiantEnterprise">
          <el-input v-model="form.littleGiantEnterprise" placeholder="请输入中央财政支持专精特新小巨人" />
        </el-form-item>
        <el-form-item label="试点改造企业名单" prop="reformPilotEnterprises">
          <el-input v-model="form.reformPilotEnterprises" placeholder="请输入试点改造企业名单" />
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
import { listProjectBaseInfo, getProjectBaseInfo, delProjectBaseInfo, addProjectBaseInfo, updateProjectBaseInfo } from "@/api/project/projectBaseInfo";

export default {
  name: "ProjectBaseInfo",
  dicts: ['app_project_type', 'app_province', 'app_company_type', 'app_project_stage','app_project_state','app_company_level', 'app_county', 'app_project_nature', 'app_unit_type', 'app_city', 'app_relevant_department'],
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
      // 项目管理表格数据
      projectBaseInfoList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 数字化现状时间范围
      daterangeBeginTime: [],
      // 数字化现状时间范围
      daterangeEndTime: [],
      // 数字化现状时间范围
      daterangeRegistrTime: [],
      // 数字化现状时间范围
      daterangeCreateTime: [],
      // 数字化现状时间范围
      daterangeUpdateTime: [],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        projectCode: null,
        companyName: null,
        creditCode: null,
        projectName: null,
        projectType: null,
        projectNature: null,
        beginTime: null,
        endTime: null,
        expectedInvestment: null,
        city: null,
        relevantDepartment: null,
        unitType: null,
        companyType: null,
        registrTime: null,
        companyLevel: null,
        operatingRevenue: null,
        productValue: null,
        rdCost: null,
        informationSystemCost: null,
        contacts: null,
        contactNumber: null,
        contactsEmail: null,
        businessAddress: null,
        constructionAddress: null,
        peopleNumber: null,
        computerPeopleNumber: null,
        bachelorDegreeNumber: null,
        intermediateTitleNumber: null,
        basicInformation: null,
        digitalTransformation: null,
        digitalSituation: null,
        createTime: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        projectCode: [
          { required: true, message: "项目编码不能为空", trigger: "blur" }
        ],
        companyName: [
          { required: true, message: "公司名称不能为空", trigger: "blur" }
        ],
        creditCode: [
          { required: true, message: "统一社会信用代码不能为空", trigger: "blur" }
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
    /** 查询项目管理列表 */
    getList() {
      this.loading = true;
      this.queryParams.params = {};
      if (null != this.daterangeBeginTime && '' != this.daterangeBeginTime) {
        this.queryParams.params["beginBeginTime"] = this.daterangeBeginTime[0];
        this.queryParams.params["endBeginTime"] = this.daterangeBeginTime[1];
      }
      if (null != this.daterangeEndTime && '' != this.daterangeEndTime) {
        this.queryParams.params["beginEndTime"] = this.daterangeEndTime[0];
        this.queryParams.params["endEndTime"] = this.daterangeEndTime[1];
      }
      if (null != this.daterangeRegistrTime && '' != this.daterangeRegistrTime) {
        this.queryParams.params["beginRegistrTime"] = this.daterangeRegistrTime[0];
        this.queryParams.params["endRegistrTime"] = this.daterangeRegistrTime[1];
      }
      if (null != this.daterangeCreateTime && '' != this.daterangeCreateTime) {
        this.queryParams.params["beginCreateTime"] = this.daterangeCreateTime[0];
        this.queryParams.params["endCreateTime"] = this.daterangeCreateTime[1];
      }
      if (null != this.daterangeUpdateTime && '' != this.daterangeUpdateTime) {
        this.queryParams.params["beginUpdateTime"] = this.daterangeUpdateTime[0];
        this.queryParams.params["endUpdateTime"] = this.daterangeUpdateTime[1];
      }
      listProjectBaseInfo(this.queryParams).then(response => {
        this.projectBaseInfoList = response.rows;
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
        projectCode: null,
        companyName: null,
        creditCode: null,
        projectName: null,
        projectType: null,
        projectNature: null,
        beginTime: null,
        endTime: null,
        expectedInvestment: null,
        province: null,
        city: null,
        county: null,
        relevantDepartment: null,
        unitType: null,
        companyType: null,
        registrTime: null,
        companyLevel: null,
        operatingRevenue: null,
        productValue: null,
        rdCost: null,
        informationSystemCost: null,
        contacts: null,
        contactNumber: null,
        contactsEmail: null,
        businessAddress: null,
        constructionAddress: null,
        peopleNumber: null,
        computerPeopleNumber: null,
        bachelorDegreeNumber: null,
        intermediateTitleNumber: null,
        basicInformation: null,
        digitalTransformation: null,
        digitalSituation: null,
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
      this.daterangeBeginTime = [];
      this.daterangeEndTime = [];
      this.daterangeRegistrTime = [];
      this.daterangeCreateTime = [];
      this.daterangeUpdateTime = [];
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
      this.title = "添加项目管理";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getProjectBaseInfo(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改项目管理";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateProjectBaseInfo(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addProjectBaseInfo(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除项目管理编号为"' + ids + '"的数据项？').then(function() {
        return delProjectBaseInfo(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('project/projectBaseInfo/export', {
        ...this.queryParams
      }, `projectBaseInfo_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
