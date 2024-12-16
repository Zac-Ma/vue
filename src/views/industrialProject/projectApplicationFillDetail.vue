<template>
  <div class="home">
    <el-container>
      <el-header style="height: 15%;">
        <!-- <MyHeader></MyHeader> -->
        <!-- <MyNavigationBar fa-msg="立项报批"></MyNavigationBar> -->
      </el-header>

      <el-main>
        <!-- <div class="f1">
          <div class="title">中小企业数字化改造项目申报</div>
          <el-steps class="step" :active="active" finish-status="success" simple>
            <el-step title="1 在线填表"></el-step>
            <el-step title="2 信息确认"></el-step>
          </el-steps>
        </div> -->

        <div class="f2" v-if="active == 0">
          <div class="f21">
            <div class="t">项目基本情况</div>
            <el-form ref="form1" :model="form1" :rules="rules1" label-width="180px" :inline="true">
              <el-form-item label="项目名称" prop="projectName" style="width: 49%;">
                <el-input v-model="form1.projectName" placeholder="请输入项目名称"  style="width: 100%;"/>
              </el-form-item>
              <el-form-item label="项目类型" prop="projectType" style="width: 49%;">
                <el-select v-model="form1.projectType" placeholder="请选择项目类型">
                  <el-option v-for="dict in dict.type.app_project_type" :key="dict.value" :label="dict.label"
                    :value="dict.value"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="项目性质" prop="projectNature" style="width: 49%;">
                <el-select v-model="form1.projectNature" placeholder="请选择项目性质">
                  <el-option v-for="dict in dict.type.app_project_nature" :key="dict.value" :label="dict.label"
                    :value="dict.value"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="项目开始时间" prop="beginTime" style="width: 49%;">
                <el-date-picker clearable v-model="form1.beginTime" type="date" value-format="yyyy-MM-dd"
                  placeholder="请选择项目开始时间">
                </el-date-picker>
              </el-form-item>
              <el-form-item label="项目结束时间" prop="endTime" style="width: 49%;">
                <el-date-picker clearable v-model="form1.endTime" type="date" value-format="yyyy-MM-dd"
                  placeholder="请选择项目结束时间">
                </el-date-picker>
              </el-form-item>
              <el-form-item label="预计投资金额" prop="expectedInvestment" style="width: 49%;">
                <el-input v-model="form1.expectedInvestment" placeholder="请输入预计投资金额" />
              </el-form-item>
            </el-form>
          </div>
          <div class="f22">
            <div class="t">企业基本情况</div>
            <el-form ref="form2" :model="form2" :rules="rules2" label-width="180px" :inline="true">
              <el-form-item label="公司名称" prop="companyName" style="width: 49%;">
                <el-input v-model="form2.companyName" placeholder="请输入公司名称" />
              </el-form-item>
              <el-form-item label="统一社会信用代码" prop="creditCode" style="width: 49%;">
                <el-input v-model="form2.creditCode" placeholder="请输入统一社会信用代码" />
              </el-form-item>
              <el-form-item label="省" prop="province" style="width: 49%;">
                <el-select v-model="form2.province" placeholder="请选择省">
                  <el-option v-for="dict in dict.type.app_province" :key="dict.value" :label="dict.label"
                    :value="dict.value"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="市" prop="city" style="width: 49%;">
                <el-select v-model="form2.city" placeholder="请选择市">
                  <el-option v-for="dict in dict.type.app_city" :key="dict.value" :label="dict.label"
                    :value="dict.value"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="区县" prop="county" style="width: 49%;">
                <el-select v-model="form2.county" placeholder="请选择区县">
                  <el-option v-for="dict in dict.type.app_county" :key="dict.value" :label="dict.label"
                    :value="dict.value"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="归口部门" prop="relevantDepartment" style="width: 49%;">
                <el-select v-model="form2.relevantDepartment" placeholder="请选择归口部门">
                  <el-option v-for="dict in dict.type.app_relevant_department" :key="dict.value" :label="dict.label"
                    :value="dict.value"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="单位类型" prop="unitType" style="width: 49%;">
                <el-select v-model="form2.unitType" placeholder="请选择单位类型">
                  <el-option v-for="dict in dict.type.app_unit_type" :key="dict.value" :label="dict.label"
                    :value="dict.value"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="企业类型" prop="companyType" style="width: 49%;">
                <el-select v-model="form2.companyType" placeholder="请选择企业类型">
                  <el-option v-for="dict in dict.type.app_company_type" :key="dict.value" :label="dict.label"
                    :value="dict.value"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="注册时间" prop="registrTime" style="width: 49%;">
                <el-date-picker clearable v-model="form2.registrTime" type="date" value-format="yyyy-MM-dd"
                  placeholder="请选择注册时间">
                </el-date-picker>
              </el-form-item>
              <el-form-item label="企业规模" prop="companyLevel" style="width: 49%;">
                <el-select v-model="form2.companyLevel" placeholder="请选择企业规模">
                  <el-option v-for="dict in dict.type.app_company_level" :key="dict.value" :label="dict.label"
                    :value="dict.value"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="上一年度营业收入(万元）" prop="operatingRevenue" style="width: 49%;">
                <el-input v-model="form2.operatingRevenue" placeholder="请输入上一年度营业收入(万元）" />
              </el-form-item>
              <el-form-item label="上一年度产值(万元)" prop="productValue" style="width: 49%;">
                <el-input v-model="form2.productValue" placeholder="请输入上一年度产值(万元)" />
              </el-form-item>
              <el-form-item label="上一年度研发费用(万元)" prop="rdCost" style="width: 49%;">
                <el-input v-model="form2.rdCost" placeholder="请输入上一年度研发费用(万元)" />
              </el-form-item>
              <el-form-item label="上一年度信息化费用(万元)" prop="informationSystemCost">
                <el-input v-model="form2.informationSystemCost" placeholder="请输入上一年度信息化费用(万元)" />
              </el-form-item>
              <el-form-item label="联系人" prop="contacts" style="width: 49%;">
                <el-input v-model="form2.contacts" placeholder="请输入联系人" />
              </el-form-item>
              <el-form-item label="联系电话" prop="contactNumber" style="width: 49%;">
                <el-input v-model="form2.contactNumber" placeholder="请输入联系电话" />
              </el-form-item>
              <!-- <el-form-item label="联系人邮箱" prop="contactsEmail" style="width: 49%;">
                <el-input v-model="form2.contactsEmail" placeholder="请输入联系人邮箱" />
              </el-form-item> -->
              <el-form-item label="实际经营地址" prop="businessAddress" style="width: 49%;">
                <el-input v-model="form2.businessAddress" placeholder="请输入实际经营地址" />
              </el-form-item>
              <el-form-item label="项目实施地址" prop="constructionAddress" style="width: 49%;">
                <el-input v-model="form2.constructionAddress" placeholder="请输入项目实施地址" />
              </el-form-item>
              <el-form-item label="企业人数" prop="peopleNumber" style="width: 49%;">
                <el-input v-model="form2.peopleNumber" placeholder="请输入企业人数" />
              </el-form-item>
              <el-form-item label="信息化人数" prop="computerPeopleNumber" style="width: 49%;">
                <el-input v-model="form2.computerPeopleNumber" placeholder="请输入信息化人数" />
              </el-form-item>
              <el-form-item label="本科以上人数" prop="bachelorDegreeNumber" style="width: 49%;">
                <el-input v-model="form2.bachelorDegreeNumber" placeholder="请输入本科以上人数" />
              </el-form-item>
              <el-form-item label="中级职称以上人数" prop="intermediateTitleNumber" style="width: 49%;">
                <el-input v-model="form2.intermediateTitleNumber" placeholder="请输入中级职称以上人数" />
              </el-form-item>
            </el-form>
          </div>
          <div class="f23">
            <div class="t">企业标签（多选）</div>
            <el-form ref="form3" :model="form3" :rules="rules3" label-width="auto" :inline="true" label-position="top">
              <el-form-item prop="checkList" style="width: 100%;">
                <el-checkbox-group v-model="checkList">
                  <el-checkbox label="1">国家高新技术企业</el-checkbox>
                  <el-checkbox label="2">国家级专精特新</el-checkbox>
                  <el-checkbox label="3">省级专精特新</el-checkbox>
                  <el-checkbox label="4">市级专精特新</el-checkbox>
                  <el-checkbox label="5">国家小巨人</el-checkbox>
                  <el-checkbox label="6">隐形冠军</el-checkbox>
                  <el-checkbox label="7">单项冠军</el-checkbox>
                  <el-checkbox label="8">独角兽企业</el-checkbox>
                </el-checkbox-group>
              </el-form-item>

              <el-form-item label="企业基本情况（主要包括历史沿革、主要产品和资质荣誉等，不超过500字）" prop="basicInformation" style="width: 100%;">
                <el-input v-model="form3.basicInformation" type="textarea" placeholder="请输入内容" />
              </el-form-item>
              <el-form-item label="数字化改造项目简述（改造目的、内容及预计效益，不超过500字）" prop="digitalTransformation" style="width: 100%;">
                <el-input v-model="form3.digitalTransformation" type="textarea" placeholder="请输入内容" />
              </el-form-item>
              <el-form-item label="已经购买数字化赋能服务或产品情况，不超过500字" prop="digitalSituation" style="width: 100%;">
                <el-input v-model="form3.digitalSituation" type="textarea" placeholder="请输入内容" />
              </el-form-item>
            </el-form>
          </div>

          <div class="f24">
            <div class="t">近三年经营情况</div>
            <!-- <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="handleAdd"
              style="margin-bottom: 2rem;" v-if="CompanyOperateList.length == 0">新增</el-button> -->
            <el-table :data="CompanyOperateList">
              <el-table-column label="总资产(单位：万元)" align="center" prop="totalAssets" />
              <el-table-column label="主营业务收入" align="center" prop="mainBusinessIncome" />
              <el-table-column label="其中：销售收入" align="center" prop="includingSalesRevenue" />
              <el-table-column label="税金" align="center" prop="taxes" />
              <el-table-column label="利润" align="center" prop="profit" />
              <el-table-column label="研发投入" align="center" prop="investment" />
              <el-table-column label="负债率" align="center" prop="debtRatio" />
              <el-table-column label="主营业务 收入比重" align="center" prop="proportionOfMainBusinessIncome" />
              <el-table-column label="年份" align="center" prop="particularYear">
                <template slot-scope="scope">
                  <dict-tag :options="dict.type.app_particular_year" :value="scope.row.particularYear" />
                </template>
              </el-table-column>
              <!-- <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
                <template slot-scope="scope">
                  <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)">删除</el-button>
                </template>
              </el-table-column> -->
            </el-table>
          </div>
          <el-dialog :title="title" :visible.sync="open" width="80%" append-to-body>
            <el-form ref="form4" :model="form4" :rules="rules4" label-width="180px">
              <el-form-item label="公司名称" prop="companyName">
                <el-input v-model="form4.companyName" placeholder="请输入公司名称" aria-readonly="true" />
              </el-form-item>
              <el-form-item label="统一社会信用代码" prop="creditCode">
                <el-input v-model="form4.creditCode" placeholder="请输入统一社会信用代码" aria-readonly="true" />
              </el-form-item>
              <el-form-item label="总资产(单位：万元)" prop="totalAssets">
                <el-input v-model="form4.totalAssets" placeholder="请输入总资产(单位：万元)" />
              </el-form-item>
              <el-form-item label="主营业务收入" prop="mainBusinessIncome">
                <el-input v-model="form4.mainBusinessIncome" placeholder="请输入主营业务收入" />
              </el-form-item>
              <el-form-item label="其中：销售收入" prop="includingSalesRevenue">
                <el-input v-model="form4.includingSalesRevenue" placeholder="请输入其中：销售收入" />
              </el-form-item>
              <el-form-item label="税金" prop="taxes">
                <el-input v-model="form4.taxes" placeholder="请输入税金" />
              </el-form-item>
              <el-form-item label="利润" prop="profit">
                <el-input v-model="form4.profit" placeholder="请输入利润" />
              </el-form-item>
              <el-form-item label="研发投入" prop="investment">
                <el-input v-model="form4.investment" placeholder="请输入研发投入" />
              </el-form-item>
              <el-form-item label=" 负债率" prop="debtRatio">
                <el-input v-model="form4.debtRatio" placeholder="请输入 负债率" />
              </el-form-item>
              <el-form-item label="主营业务 收入比重" prop="proportionOfMainBusinessIncome">
                <el-input v-model="form4.proportionOfMainBusinessIncome" placeholder="请输入主营业务 收入比重" />
              </el-form-item>
              <el-form-item label="年份" prop="particularYear">
                <el-select v-model="form4.particularYear" placeholder="请选择年份">
                  <el-option v-for="dict in dict.type.app_particular_year" :key="dict.value" :label="dict.label"
                    :value="dict.value"></el-option>
                </el-select>
              </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
              <el-button type="primary" @click="submitForm">确 定</el-button>
            </div>
          </el-dialog>

          <div class="f25">
            <div class="t">附件</div>
            <el-form ref="form5" :model="form5" :rules="rules5" label-width="auto" label-position="left">
              <el-form-item label="数字化现状诊断报告" prop="suzi">
                <fileUploadForProjectView v-model="form5.suzi" :fileType="['doc', 'docx', 'pdf']" :fileSize="10" :limit="1"
                  :projectFileInfo="projectFileInfo" :type="2" />
              </el-form-item>
              <el-form-item label="营业执照" prop="yinye">
                <fileUploadForProjectView v-model="form5.yinye" :fileType="['jpg', 'png', 'pdf']" :fileSize="10" :limit="1"
                  :projectFileInfo="projectFileInfo" :type="3" />
              </el-form-item>
              <el-form-item label="项目改造方案" prop="xiangmu">
                <fileUploadForProjectView v-model="form5.xiangmu" :fileType="['doc', 'docx', 'pdf']" :fileSize="10" :limit="1"
                  :projectFileInfo="projectFileInfo" :type="1" />
              </el-form-item>
              <el-form-item label="其他附件" prop="qita">
                <fileUploadForProjectView v-model="form5.qita" :fileType="['doc', 'docx', 'pdf']" :fileSize="100" :limit="10"
                  :projectFileInfo="projectFileInfo" :type="10" />
              </el-form-item>
            </el-form>
          </div>
        </div>

        <div class="qr" v-if="active == 1">
          <div class="f21">
            <div class="t">项目基本情况</div>
            <el-form ref="form1" :model="form1" :rules="rules1" label-width="180px" :inline="true" :disabled="true">
              <el-form-item label="项目名称" prop="projectName" style="width: 49%;">
                <el-input v-model="form1.projectName" placeholder="请输入项目名称" />
              </el-form-item>
              <el-form-item label="项目类型" prop="projectType" style="width: 49%;">
                <el-select v-model="form1.projectType" placeholder="请选择项目类型">
                  <el-option v-for="dict in dict.type.app_project_type" :key="dict.value" :label="dict.label"
                    :value="dict.value"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="项目性质" prop="projectNature" style="width: 49%;">
                <el-select v-model="form1.projectNature" placeholder="请选择项目性质">
                  <el-option v-for="dict in dict.type.app_project_nature" :key="dict.value" :label="dict.label"
                    :value="dict.value"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="项目开始时间" prop="beginTime" style="width: 49%;">
                <el-date-picker clearable v-model="form1.beginTime" type="date" value-format="yyyy-MM-dd"
                  placeholder="请选择项目开始时间">
                </el-date-picker>
              </el-form-item>
              <el-form-item label="项目结束时间" prop="endTime" style="width: 49%;">
                <el-date-picker clearable v-model="form1.endTime" type="date" value-format="yyyy-MM-dd"
                  placeholder="请选择项目结束时间">
                </el-date-picker>
              </el-form-item>
              <el-form-item label="预计投资金额" prop="expectedInvestment" style="width: 49%;">
                <el-input v-model="form1.expectedInvestment" placeholder="请输入预计投资金额" />
              </el-form-item>
            </el-form>
          </div>
          <div class="f22">
            <div class="t">企业基本情况</div>
            <el-form ref="form2" :model="form2" :rules="rules2" label-width="180px" :inline="true" :disabled="true">
              <el-form-item label="公司名称" prop="companyName" style="width: 49%;">
                <el-input v-model="form2.companyName" placeholder="请输入公司名称" />
              </el-form-item>
              <el-form-item label="统一社会信用代码" prop="creditCode" style="width: 49%;">
                <el-input v-model="form2.creditCode" placeholder="请输入统一社会信用代码" />
              </el-form-item>
              <el-form-item label="省" prop="province" style="width: 49%;">
                <el-select v-model="form2.province" placeholder="请选择省">
                  <el-option v-for="dict in dict.type.app_province" :key="dict.value" :label="dict.label"
                    :value="dict.value"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="市" prop="city" style="width: 49%;">
                <el-select v-model="form2.city" placeholder="请选择市">
                  <el-option v-for="dict in dict.type.app_city" :key="dict.value" :label="dict.label"
                    :value="dict.value"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="区县" prop="county" style="width: 49%;">
                <el-select v-model="form2.county" placeholder="请选择区县">
                  <el-option v-for="dict in dict.type.app_county" :key="dict.value" :label="dict.label"
                    :value="dict.value"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="归口部门" prop="relevantDepartment" style="width: 49%;">
                <el-select v-model="form2.relevantDepartment" placeholder="请选择归口部门">
                  <el-option v-for="dict in dict.type.app_relevant_department" :key="dict.value" :label="dict.label"
                    :value="dict.value"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="单位类型" prop="unitType" style="width: 49%;">
                <el-select v-model="form2.unitType" placeholder="请选择单位类型">
                  <el-option v-for="dict in dict.type.app_unit_type" :key="dict.value" :label="dict.label"
                    :value="dict.value"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="企业类型" prop="companyType" style="width: 49%;">
                <el-select v-model="form2.companyType" placeholder="请选择企业类型">
                  <el-option v-for="dict in dict.type.app_company_type" :key="dict.value" :label="dict.label"
                    :value="dict.value"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="注册时间" prop="registrTime" style="width: 49%;">
                <el-date-picker clearable v-model="form2.registrTime" type="date" value-format="yyyy-MM-dd"
                  placeholder="请选择注册时间">
                </el-date-picker>
              </el-form-item>
              <el-form-item label="企业规模" prop="companyLevel" style="width: 49%;">
                <el-select v-model="form2.companyLevel" placeholder="请选择企业规模">
                  <el-option v-for="dict in dict.type.app_company_level" :key="dict.value" :label="dict.label"
                    :value="dict.value"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="上一年度营业收入(万元）" prop="operatingRevenue" style="width: 49%;">
                <el-input v-model="form2.operatingRevenue" placeholder="请输入上一年度营业收入(万元）" />
              </el-form-item>
              <el-form-item label="上一年度产值(万元)" prop="productValue" style="width: 49%;">
                <el-input v-model="form2.productValue" placeholder="请输入上一年度产值(万元)" />
              </el-form-item>
              <el-form-item label="上一年度研发费用(万元)" prop="rdCost" style="width: 49%;">
                <el-input v-model="form2.rdCost" placeholder="请输入上一年度研发费用(万元)" />
              </el-form-item>
              <el-form-item label="上一年度信息化费用(万元)" prop="informationSystemCost">
                <el-input v-model="form2.informationSystemCost" placeholder="请输入上一年度信息化费用(万元)" />
              </el-form-item>
              <el-form-item label="联系人" prop="contacts" style="width: 49%;">
                <el-input v-model="form2.contacts" placeholder="请输入联系人" />
              </el-form-item>
              <el-form-item label="联系电话" prop="contactNumber" style="width: 49%;">
                <el-input v-model="form2.contactNumber" placeholder="请输入联系电话" />
              </el-form-item>
              <!-- <el-form-item label="联系人邮箱" prop="contactsEmail" style="width: 49%;">
                <el-input v-model="form2.contactsEmail" placeholder="请输入联系人邮箱" />
              </el-form-item> -->
              <el-form-item label="实际经营地址" prop="businessAddress" style="width: 49%;">
                <el-input v-model="form2.businessAddress" placeholder="请输入实际经营地址" />
              </el-form-item>
              <el-form-item label="项目实施地址" prop="constructionAddress" style="width: 49%;">
                <el-input v-model="form2.constructionAddress" placeholder="请输入项目实施地址" />
              </el-form-item>
              <el-form-item label="企业人数" prop="peopleNumber" style="width: 49%;">
                <el-input v-model="form2.peopleNumber" placeholder="请输入企业人数" />
              </el-form-item>
              <el-form-item label="信息化人数" prop="computerPeopleNumber" style="width: 49%;">
                <el-input v-model="form2.computerPeopleNumber" placeholder="请输入信息化人数" />
              </el-form-item>
              <el-form-item label="本科以上人数" prop="bachelorDegreeNumber" style="width: 49%;">
                <el-input v-model="form2.bachelorDegreeNumber" placeholder="请输入本科以上人数" />
              </el-form-item>
              <el-form-item label="中级职称以上人数" prop="intermediateTitleNumber" style="width: 49%;">
                <el-input v-model="form2.intermediateTitleNumber" placeholder="请输入中级职称以上人数" />
              </el-form-item>
            </el-form>
          </div>
          <div class="f23">
            <div class="t">企业标签（多选）</div>
            <el-form ref="form3" :model="form3" :rules="rules3" label-width="auto" :inline="true" label-position="top"
              :disabled="true">
              <el-form-item prop="checkList" style="width: 100%;">
                <el-checkbox-group v-model="checkList">
                  <el-checkbox label="1">国家高新技术企业</el-checkbox>
                  <el-checkbox label="2">国家级专精特新</el-checkbox>
                  <el-checkbox label="3">省级专精特新</el-checkbox>
                  <el-checkbox label="4">市级专精特新</el-checkbox>
                  <el-checkbox label="5">国家小巨人</el-checkbox>
                  <el-checkbox label="6">隐形冠军</el-checkbox>
                  <el-checkbox label="7">单项冠军</el-checkbox>
                  <el-checkbox label="8">独角兽企业</el-checkbox>
                </el-checkbox-group>
              </el-form-item>

              <el-form-item label="企业基本情况（主要包括历史沿革、主要产品和资质荣誉等，不超过500字）" prop="basicInformation" style="width: 100%;">
                <el-input v-model="form3.basicInformation" type="textarea" placeholder="请输入内容" />
              </el-form-item>
              <el-form-item label="数字化改造项目简述（改造目的、内容及预计效益，不超过500字）" prop="digitalTransformation" style="width: 100%;">
                <el-input v-model="form3.digitalTransformation" type="textarea" placeholder="请输入内容" />
              </el-form-item>
              <el-form-item label="已经购买数字化赋能服务或产品情况，不超过500字" prop="digitalSituation" style="width: 100%;">
                <el-input v-model="form3.digitalSituation" type="textarea" placeholder="请输入内容" />
              </el-form-item>
            </el-form>
          </div>

          <div class="f24">
            <div class="t">近三年经营情况</div>
            <!-- <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="handleAdd"
              style="margin-bottom: 2rem;" v-if="CompanyOperateList.length == 0">新增</el-button> -->
            <el-table :data="CompanyOperateList">
              <el-table-column label="总资产(单位：万元)" align="center" prop="totalAssets" />
              <el-table-column label="主营业务收入" align="center" prop="mainBusinessIncome" />
              <el-table-column label="其中：销售收入" align="center" prop="includingSalesRevenue" />
              <el-table-column label="税金" align="center" prop="taxes" />
              <el-table-column label="利润" align="center" prop="profit" />
              <el-table-column label="研发投入" align="center" prop="investment" />
              <el-table-column label="负债率" align="center" prop="debtRatio" />
              <el-table-column label="主营业务 收入比重" align="center" prop="proportionOfMainBusinessIncome" />
              <el-table-column label="年份" align="center" prop="particularYear">
                <template slot-scope="scope">
                  <dict-tag :options="dict.type.app_particular_year" :value="scope.row.particularYear" />
                </template>
              </el-table-column>
              <!-- <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
                <template slot-scope="scope">
                  <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)">删除</el-button>
                </template>
              </el-table-column> -->
            </el-table>
          </div>
          <el-dialog :title="title" :visible.sync="open" width="80%" append-to-body>
            <el-form ref="form4" :model="form4" :rules="rules4" label-width="180px">
              <el-form-item label="公司名称" prop="companyName">
                <el-input v-model="form4.companyName" placeholder="请输入公司名称" aria-readonly="true" />
              </el-form-item>
              <el-form-item label="统一社会信用代码" prop="creditCode">
                <el-input v-model="form4.creditCode" placeholder="请输入统一社会信用代码" aria-readonly="true" />
              </el-form-item>
              <el-form-item label="总资产(单位：万元)" prop="totalAssets">
                <el-input v-model="form4.totalAssets" placeholder="请输入总资产(单位：万元)" />
              </el-form-item>
              <el-form-item label="主营业务收入" prop="mainBusinessIncome">
                <el-input v-model="form4.mainBusinessIncome" placeholder="请输入主营业务收入" />
              </el-form-item>
              <el-form-item label="其中：销售收入" prop="includingSalesRevenue">
                <el-input v-model="form4.includingSalesRevenue" placeholder="请输入其中：销售收入" />
              </el-form-item>
              <el-form-item label="税金" prop="taxes">
                <el-input v-model="form4.taxes" placeholder="请输入税金" />
              </el-form-item>
              <el-form-item label="利润" prop="profit">
                <el-input v-model="form4.profit" placeholder="请输入利润" />
              </el-form-item>
              <el-form-item label="研发投入" prop="investment">
                <el-input v-model="form4.investment" placeholder="请输入研发投入" />
              </el-form-item>
              <el-form-item label=" 负债率" prop="debtRatio">
                <el-input v-model="form4.debtRatio" placeholder="请输入 负债率" />
              </el-form-item>
              <el-form-item label="主营业务 收入比重" prop="proportionOfMainBusinessIncome">
                <el-input v-model="form4.proportionOfMainBusinessIncome" placeholder="请输入主营业务 收入比重" />
              </el-form-item>
              <el-form-item label="年份" prop="particularYear">
                <el-select v-model="form4.particularYear" placeholder="请选择年份">
                  <el-option v-for="dict in dict.type.app_particular_year" :key="dict.value" :label="dict.label"
                    :value="dict.value"></el-option>
                </el-select>
              </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
              <el-button type="primary" @click="submitForm">确 定</el-button>
            </div>
          </el-dialog>

          <div class="f25">
            <div class="t">附件</div>
            <el-form ref="form5" :model="form5" :rules="rules5" label-width="auto" label-position="left">
              <el-form-item label="数字化现状诊断报告" prop="suzi">
                <fileUploadForProject v-model="form5.suzi" :fileType="['doc', 'docx', 'pdf']" :fileSize="10" :limit="1"
                  :projectFileInfo="projectFileInfo" :type="2" />
              </el-form-item>
              <el-form-item label="营业执照" prop="yinye">
                <fileUploadForProject v-model="form5.yinye" :fileType="['jpg', 'png', 'pdf']" :fileSize="10" :limit="1"
                  :projectFileInfo="projectFileInfo" :type="3" />
              </el-form-item>
              <el-form-item label="项目改造方案" prop="xiangmu">
                <fileUploadForProject v-model="form5.xiangmu" :fileType="['doc', 'docx', 'pdf']" :fileSize="10" :limit="1"
                  :projectFileInfo="projectFileInfo" :type="1" />
              </el-form-item>
              <el-form-item label="其他附件" prop="qita">
                <fileUploadForProject v-model="form5.qita" :fileType="['doc', 'docx', 'pdf']" :fileSize="100" :limit="10"
                  :projectFileInfo="projectFileInfo" :type="10" />
              </el-form-item>
            </el-form>
          </div>
        </div>

        <div class="wc" v-if="active == 2">
          <div class="fh" @click="$router.push('/industrialProject/projectApplication')">申报完成,返回项目申报列表页面</div>
        </div>

        <!-- <div class="cz">
          <button class="cz1" @click="save" v-if="active == 0">保存草稿</button>
          <button class="cz2" @click="prev" v-if="active == 1">上一步</button>
          <button class="cz3" @click="next" v-if="active == 0">下一步</button>
          <button class="cz4" @click="submit" v-if="active == 1">提交</button>
        </div> -->

      </el-main>

      <!-- <el-footer style="height: 5%;">
        <div class="foots">
          <MyFoots></MyFoots>
        </div>
      </el-footer> -->
    </el-container>
  </div>
</template>

<script>
import MyHeader from '@/components/menhu/MyHeader.vue'
import MyNavigationBar from '@/components/menhu/MyNavigationBar.vue'
import MyFoots from '@/components/menhu/MyFootsSon.vue'
import fileUploadForProject from '@/components/menhu/fileUploadForProject.vue'
import fileUploadForProjectView from '@/components/menhu/fileUploadForProjectView.vue'

import { getInfo } from '@/api/login'
import { listCompanyInformation } from "@/api/company/CompanyInformation";
import { listCompanyOperate, getCompanyOperate, delCompanyOperate, addCompanyOperate, updateCompanyOperate, listCompanyOperateByCreditCode } from "@/api/company/CompanyOperate";
import { listProjectBaseInfo, addProjectBaseInfo, updateProjectBaseInfo, listProjectCompanyLabel, addProjectCompanyLabel, updateProjectCompanyLabel, listProjectAttachFile } from '@/api/menhu/industrialProject.js'

import {getNextFlowNodeByStart,getNextFlowNodeByStartNoForm} from "@/api/flowable/todo";
import {definitionStart, flowXmlAndNode,definitionStartNoForm} from "@/api/flowable/definition";
 

export default {
  dicts: ['app_project_type', 'app_province', 'app_company_type', 'app_company_level', 'app_county', 'app_project_nature', 'app_unit_type', 'app_city', 'app_relevant_department', 'app_particular_year'],
 
  props: {
      // 项目id，审批列表传递businessKey
      projectBaseInfoId:Number,
  },
 
  data() {
    return {
      active: 0,

      form1: {},
      form2: {},
      form3: {},
      form4: {},
      form5: { qita: [] },
      checkList: [],
      CompanyOperateList: [],
      open: false,
      title: null,
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        companyName: null,
        creditCode: null,
      },
      projectBaseInfo: {},
      projectLabelInfo: {},
      projectFileInfo: {},

      // 表单校验
      rules1: {
        projectName: [
          { required: true, message: "项目名称不能为空", trigger: "blur" }
        ],
      },
      rules2: {
        companyName: [
          { required: true, message: "公司名称不能为空", trigger: "blur" }
        ],
        creditCode: [
          { required: true, message: "统一社会信用代码不能为空", trigger: "blur" }
        ],
      },
      rules3: {
      },
      rules4: {
      },
      rules5: {
      },

      // 20231012 添加流程部分
      deployId: "35108",  // 流程定义编号x
      procDefId: "flow_ut3rjrii:5:35111",  // 流程实例编号flow_9mccoabe:7:10076
      formConf: {}, // 默认表单数据
      variables: [], // 流程变量数据
      taskTitle: null,
      taskOpen: false,
      checkSendUser: false, // 是否展示人员选择模块
      checkSendRole: false,// 是否展示角色选择模块
      checkType: '', // 选择类型
      checkValues: null, // 选中任务接收人员数据
      formData: {}, // 填写的表单数据,
      multiInstanceVars: '' // 会签节点

    }

  },
  //引入组件
  components: {
    MyHeader,
    MyNavigationBar,
    MyFoots,
    fileUploadForProject,
    fileUploadForProjectView
  },
  methods: {
    next() {
      this.$refs.form1.validate(valid => {
        if (valid) {
          this.$refs.form2.validate(valid => {
            if (valid) {
              if (this.active <= 1) {
                this.active++
              }
              window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
            }
          })
        }
      })
    },
    
    prev() {
      if (this.active >= 0) {
        this.active--
      }
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    },
    //保存草稿
    save() {
      this.$refs.form1.validate(valid => {
        if (valid) {
          //表单不存在添加,存在修改
          let data = {
            projectId: this.projectId,
            projectCode: this.projectCode,

            projectName: this.form1.projectName,
            projectType: this.form1.projectType,
            projectNature: this.form1.projectNature,
            beginTime: this.form1.beginTime,
            endTime: this.form1.endTime,
            expectedInvestment: this.form1.expectedInvestment,

            companyName: this.form2.companyName,
            creditCode: this.form2.creditCode,
            province: this.form2.province,
            city: this.form2.city,
            county: this.form2.county,
            relevantDepartment: this.form2.relevantDepartment,
            unitType: this.form2.unitType,
            companyType: this.form2.companyType,
            registrTime: this.form2.registrTime,
            companyLevel: this.form2.companyLevel,
            operatingRevenue: this.form2.operatingRevenue,
            productValue: this.form2.productValue,
            rdCost: this.form2.rdCost,
            informationSystemCost: this.form2.informationSystemCost,
            contacts: this.form2.contacts,
            contactNumber: this.form2.contactNumber,
            informationSystemCost: this.form2.informationSystemCost,
            businessAddress: this.form2.businessAddress,
            constructionAddress: this.form2.constructionAddress,
            peopleNumber: this.form2.peopleNumber,
            computerPeopleNumber: this.form2.computerPeopleNumber,
            bachelorDegreeNumber: this.form2.bachelorDegreeNumber,
            intermediateTitleNumber: this.form2.intermediateTitleNumber,

            basicInformation: this.form3.basicInformation,
            digitalTransformation: this.form3.digitalTransformation,
            digitalSituation: this.form3.digitalSituation,
          }

          if (!this.projectBaseInfo) {
            addProjectBaseInfo(data).then(res => {
              if (res.code == 200) {
                //标签不存在添加,存在修改
                let data2 = {
                  projectId: this.projectId,
                  projectCode: this.projectCode,
                  companyName: this.form2.companyName,
                  creditCode: this.form2.creditCode,
                  labelId: this.checkList.join(','),
                }

                if (!this.projectLabelInfo) {
                  addProjectCompanyLabel(data2).then(res => {
                    if (res.code == 200) {
                      alert('保存成功!')
                    } else {
                      alert('保存失败!' + res.msg)
                    }
                  })
                } else {
                  let data2 = {
                    projectId: this.projectId,
                    projectCode: this.projectCode,
                    companyName: this.form2.companyName,
                    creditCode: this.form2.creditCode,
                    labelId: this.checkList.join(','),
                    id: this.projectLabelInfo.id
                  }
                  updateProjectCompanyLabel(data2).then(res => {
                    if (res.code == 200) {
                      alert('保存成功!')
                    } else {
                      alert('保存失败!' + res.msg)
                    }
                  })
                }
              } else {
                alert('保存失败!' + res.msg)
              }
            })
          } else {
            data.id = this.projectBaseInfo.id,
              updateProjectBaseInfo(data).then(res => {
                if (res.code == 200) {
                  //标签不存在添加,存在修改
                  let data2 = {
                    projectId: this.projectId,
                    projectCode: this.projectCode,
                    companyName: this.form2.companyName,
                    creditCode: this.form2.creditCode,
                    labelId: this.checkList.join(','),
                  }

                  if (!this.projectLabelInfo) {
                    addProjectCompanyLabel(data2).then(res => {
                      if (res.code == 200) {
                        alert('保存成功!')
                      } else {
                        alert('保存失败!' + res.msg)
                      }
                    })
                  } else {
                    let data2 = {
                      projectId: this.projectId,
                      projectCode: this.projectCode,
                      companyName: this.form2.companyName,
                      creditCode: this.form2.creditCode,
                      labelId: this.checkList.join(','),
                      id: this.projectLabelInfo.id
                    }
                    updateProjectCompanyLabel(data2).then(res => {
                      if (res.code == 200) {
                        alert('保存成功!')
                      } else {
                        alert('保存失败!' + res.msg)
                      }
                    })
                  }
                } else {
                  alert('保存失败!' + res.msg)
                }
              })
          }
        }
      });
    },
    //提交
    submit() {
      this.$refs.form1.validate(valid => {
        if (valid) {
          //表单不存在添加,存在修改
          let data = {
            projectId: this.projectId,
            projectCode: this.projectCode,

            projectName: this.form1.projectName,
            projectType: this.form1.projectType,
            projectNature: this.form1.projectNature,
            beginTime: this.form1.beginTime,
            endTime: this.form1.endTime,
            expectedInvestment: this.form1.expectedInvestment,

            companyName: this.form2.companyName,
            creditCode: this.form2.creditCode,
            province: this.form2.province,
            city: this.form2.city,
            county: this.form2.county,
            relevantDepartment: this.form2.relevantDepartment,
            unitType: this.form2.unitType,
            companyType: this.form2.companyType,
            registrTime: this.form2.registrTime,
            companyLevel: this.form2.companyLevel,
            operatingRevenue: this.form2.operatingRevenue,
            productValue: this.form2.productValue,
            rdCost: this.form2.rdCost,
            informationSystemCost: this.form2.informationSystemCost,
            contacts: this.form2.contacts,
            contactNumber: this.form2.contactNumber,
            informationSystemCost: this.form2.informationSystemCost,
            businessAddress: this.form2.businessAddress,
            constructionAddress: this.form2.constructionAddress,
            peopleNumber: this.form2.peopleNumber,
            computerPeopleNumber: this.form2.computerPeopleNumber,
            bachelorDegreeNumber: this.form2.bachelorDegreeNumber,
            intermediateTitleNumber: this.form2.intermediateTitleNumber,

            basicInformation: this.form3.basicInformation,
            digitalTransformation: this.form3.digitalTransformation,
            digitalSituation: this.form3.digitalSituation,
          }

          if (!this.projectBaseInfo) {
            addProjectBaseInfo(data).then(res => {
              if (res.code == 200) {
                //标签不存在添加,存在修改
                let data2 = {
                  projectId: this.projectId,
                  projectCode: this.projectCode,
                  companyName: this.form2.companyName,
                  creditCode: this.form2.creditCode,
                  labelId: this.checkList.join(','),
                }

                if (!this.projectLabelInfo) {
                  addProjectCompanyLabel(data2).then(res => {
                    if (res.code == 200) {
                      alert('提交成功!')
                    } else {
                      alert('提交失败!' + res.msg)
                    }
                  })
                } else {
                  let data2 = {
                    projectId: this.projectId,
                    projectCode: this.projectCode,
                    companyName: this.form2.companyName,
                    creditCode: this.form2.creditCode,
                    labelId: this.checkList.join(','),
                    id: this.projectLabelInfo.id
                  }
                  updateProjectCompanyLabel(data2).then(res => {
                    if (res.code == 200) {
                      alert('提交成功!')
                    } else {
                      alert('提交失败!' + res.msg)
                    }
                  })
                }
              } else {
                alert('提交失败!' + res.msg)
              }
            })
          } else {
            data.id = this.projectBaseInfo.id,
              updateProjectBaseInfo(data).then(res => {
                if (res.code == 200) {
                  //标签不存在添加,存在修改
                  let data2 = {
                    projectId: this.projectId,
                    projectCode: this.projectCode,
                    companyName: this.form2.companyName,
                    creditCode: this.form2.creditCode,
                    labelId: this.checkList.join(','),
                  }

                  if (!this.projectLabelInfo) {
                    addProjectCompanyLabel(data2).then(res => {
                      if (res.code == 200) {
                        this.next()
                      } else {
                        alert('提交失败!' + res.msg)
                      }
                    })
                  } else {
                    let data2 = {
                      projectId: this.projectId,
                      projectCode: this.projectCode,
                      companyName: this.form2.companyName,
                      creditCode: this.form2.creditCode,
                      labelId: this.checkList.join(','),
                      id: this.projectLabelInfo.id
                    }
                    updateProjectCompanyLabel(data2).then(res => {
                      if (res.code == 200) {
                        this.next()
                      } else {
                        alert('提交失败!' + res.msg)
                      }
                    })
                  }
                } else {
                  alert('提交失败!' + res.msg)
                }
              })
          }
        }

	        this.deployId=22501;
            const variables = this.formData;
             if (this.procDefId) {
              // variables.variables = formData;
              // 启动流程并将表单数据加入流程变量
              definitionStartNoForm(this.procDefId).then(res => {
                this.$modal.msgSuccess(res.msg);
                this.goBack();
              })
            }
          alert('1111');
        //20231012 添加启动流程代码
      // startFlow(this.formData);
      
      });
    },
    /** 申请流程表单数据提交 */
 startFlow(formData) {
       // 根据当前任务或者流程设计配置的下一步节点 todo 暂时未涉及到考虑网关、表达式和多节点情况
      getNextFlowNodeByStartNoForm({deploymentId: this.deployId,variables:formData.valData}).then(res => {
        const data = res.data;
         if (data) {
          this.formData = formData;
          if (data.dataType === 'dynamic') {
            if (data.type === 'assignee') { // 指定人员
              this.checkSendUser = true;
              this.checkType = "single";
            } else if (data.type === 'candidateUsers') {  // 候选人员(多个)
              this.checkSendUser = true;
              this.checkType = "multiple";
            } else if (data.type === 'candidateGroups') { // 指定组(所属角色接收任务)
              this.checkSendRole = true;
            } else { // 会签
              // 流程设计指定的 elementVariable 作为会签人员列表
              this.multiInstanceVars = data.vars;
              this.checkSendUser = true;
              this.checkType = "multiple";
            }
            this.taskOpen = true;
            this.taskTitle = "选择任务接收";
          } else {
            const variables = this.formData.valData;
            const formData = this.formData.formData;
            formData.disabled = true;
            formData.formBtns = false;
            if (this.procDefId) {
              variables.variables = formData;
              // 启动流程并将表单数据加入流程变量
              definitionStart(this.procDefId, JSON.stringify(variables)).then(res => {
                this.$modal.msgSuccess(res.msg);
                this.goBack();
              })
            }
          }
        }
      })
    },

    /** 查询企业经营情况信息列表 */
    getList() {
      getInfo().then(res => {
        // this.queryParams.creditCode = res.user.creditCode  //modify by huamf  临时修改，不取登录人
        this.queryParams.creditCode =this.creditCode;

        return listCompanyOperateByCreditCode(this.queryParams);

      }).then(response => {
        this.CompanyOperateList = response.rows;
        this.loading = false;
      })
    },
    /** 企业经营情况提交按钮 */
    submitForm() {
      this.$refs["form4"].validate(valid => {
        if (valid) {
          addCompanyOperate(this.form4).then(response => {
            this.$modal.msgSuccess("新增成功");
            this.open = false;
            this.getList();
          });
        }
      });
    },

    /** 新增按钮操作 */
    handleAdd() {
      listCompanyInformation(this.queryParams).then(res => {

        this.form4.companyName = res.rows[0].companyName,
          this.form4.creditCode = res.rows[0].creditCode,

          this.open = true;
        this.title = "添加企业经营情况信息";
      });
    },

    /** 删除按钮操作 */
    handleDelete(row) {
      const ids = row.id || this.ids;
      this.$modal.confirm('是否确认删除企业经营情况信息编号为"' + ids + '"的数据项？').then(function () {
        return delCompanyOperate(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => { });
    },



  },

  mounted() {
      //回显企业经营状况表
    this.getList()

    //回显表单
    getInfo().then(res => {
      // this.queryParams.creditCode = this.creditCode //'91330683146341270K' // res.user.creditCode
      // this.queryParams.creditCode =  '91330683146341270K' // res.user.creditCode

      this.projectFileInfo = { creditCode: res.user.creditCode, companyName: res.user.companyName, projectCode: this.projectCode, projectId: this.projectId }
       this.queryParams.id=this.$route.query.businessKey;
      // return listProjectBaseInfo({ creditCode: this.queryParams.creditCode, projectId: this.projectId })
      // 审批流程查看申报信息，根据project_base_info.id查询
      return listProjectBaseInfo({ID:this.queryParams.id })

    }).then(res => {
      this.projectBaseInfo = res.rows[0]

      if (this.projectBaseInfo) {
        this.$set(this.form1, "projectName", this.projectBaseInfo.projectName);
        this.$set(this.form1, "projectType", this.projectBaseInfo.projectType);
        this.$set(this.form1, "projectNature", this.projectBaseInfo.projectNature);
        this.$set(this.form1, "beginTime", this.projectBaseInfo.beginTime);
        this.$set(this.form1, "endTime", this.projectBaseInfo.endTime);
        this.$set(this.form1, "expectedInvestment", this.projectBaseInfo.expectedInvestment);

        this.$set(this.form2, "companyName", this.projectBaseInfo.companyName);
        this.$set(this.form2, "creditCode", this.projectBaseInfo.creditCode);
        this.$set(this.form2, "province", this.projectBaseInfo.province);
        this.$set(this.form2, "city", this.projectBaseInfo.city);
        this.$set(this.form2, "county", this.projectBaseInfo.county);
        this.$set(this.form2, "relevantDepartment", this.projectBaseInfo.relevantDepartment);
        this.$set(this.form2, "unitType", this.projectBaseInfo.unitType);
        this.$set(this.form2, "companyType", this.projectBaseInfo.companyType);
        this.$set(this.form2, "registrTime", this.projectBaseInfo.registrTime);
        this.$set(this.form2, "companyLevel", this.projectBaseInfo.companyLevel);
        this.$set(this.form2, "operatingRevenue", this.projectBaseInfo.operatingRevenue);
        this.$set(this.form2, "productValue", this.projectBaseInfo.productValue);
        this.$set(this.form2, "rdCost", this.projectBaseInfo.rdCost);
        this.$set(this.form2, "informationSystemCost", this.projectBaseInfo.informationSystemCost);
        this.$set(this.form2, "contacts", this.projectBaseInfo.contacts);
        this.$set(this.form2, "contactNumber", this.projectBaseInfo.contactNumber);
        this.$set(this.form2, "informationSystemCost", this.projectBaseInfo.informationSystemCost);
        this.$set(this.form2, "businessAddress", this.projectBaseInfo.businessAddress);
        this.$set(this.form2, "constructionAddress", this.projectBaseInfo.constructionAddress);
        this.$set(this.form2, "peopleNumber", this.projectBaseInfo.peopleNumber);
        this.$set(this.form2, "computerPeopleNumber", this.projectBaseInfo.computerPeopleNumber);
        this.$set(this.form2, "bachelorDegreeNumber", this.projectBaseInfo.bachelorDegreeNumber);
        this.$set(this.form2, "intermediateTitleNumber", this.projectBaseInfo.intermediateTitleNumber);

        this.$set(this.form3, "basicInformation", this.projectBaseInfo.basicInformation);
        this.$set(this.form3, "digitalTransformation", this.projectBaseInfo.digitalTransformation);
        this.$set(this.form3, "digitalSituation", this.projectBaseInfo.digitalSituation);


      }

      return listProjectCompanyLabel({ creditCode: this.queryParams.creditCode, projectId: this.projectId })
    }).then(res => {
      this.projectLabelInfo = res.rows[0]

      if (res.rows[0]) {
        this.checkList = res.rows[0].labelId.split(',')
      }

      // return listProjectAttachFile({ creditCode: this.queryParams.creditCode, projectId: this.projectId })
      return listProjectAttachFile({ creditCode: this.creditCode, projectId: this.projectId })
    }).then(res => {
      let projectFile = res.rows


      if (projectFile) {
        for (let i = 0; i < projectFile.length; i++) {
          if (projectFile[i].fileType == 2) {
            this.$set(this.form5, "suzi", '/' + projectFile[i].fileName);
          } else if (projectFile[i].fileType == 3) {
            this.$set(this.form5, "yinye", '/' + projectFile[i].fileName);
          } else if (projectFile[i].fileType == 1) {
            this.$set(this.form5, "xiangmu", '/' + projectFile[i].fileName);
          } else if (projectFile[i].fileType == 10) {
            // this.$set(this.form5, "qita", '/'+projectFile[i].fileName);
            this.form5.qita.push('/' + projectFile[i].fileName);
          }
        }


      }


    })
  }
}



</script>
<style lang="scss" scoped>
.home {
  background-color: #ffffff;
}

.el-header {
  width: 100%;
  margin: 0;
  padding: 0;
}

.el-main {
  width: 100%;
  margin: 0 auto;

  .f1 {
    display: flex;
    flex-direction: column;
    justify-content: space-between;

    .title {
      padding-top: 2rem;
      font-size: 2rem;
      color: rgb(127, 127, 127);
    }

    .step {
      width: 50%;
      margin: 2rem auto;
    }
  }

  .f2 {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    width: 95%;

    .f21 {
      .t {
        margin: 2rem 0;
        font-size: 1.5rem;

      }
    }

    .f22 {
      .t {
        margin: 2rem 0;
        font-size: 1.5rem;

      }
    }

    .f23 {
      .t {
        margin: 2rem 0;
        font-size: 1.5rem;

      }
    }

    .f24 {
      .t {
        margin: 2rem 0;
        font-size: 1.5rem;

      }
    }


    .f25 {
      .t {
        margin: 2rem 0;
        font-size: 2rem;
        font-weight: bold;
      }
    }
  }

  .qr {
    display: flex;
    flex-direction: column;
    justify-content: space-between;

    .f21 {
      .t {
        margin: 2rem 0;
        font-size: 1.5rem;

      }
    }

    .f22 {
      .t {
        margin: 2rem 0;
        font-size: 1.5rem;

      }
    }

    .f23 {
      .t {
        margin: 2rem 0;
        font-size: 1.5rem;

      }
    }

    .f24 {
      .t {
        margin: 2rem 0;
        font-size: 1.5rem;

      }
    }


    .f25 {
      .t {
        margin: 2rem 0;
        font-size: 2rem;
        font-weight: bold;
      }
    }
  }

  .wc {
    .fh {
      width: 25%;
      margin: 0 auto;
      height: 4rem;
      line-height: 4rem;
      font-size: 1.5rem;
      border-radius: 1rem;
      background-color: rgb(20, 146, 255);
      color: white;
      text-align: center;
    }
  }

  .cz {
    width: 100%;
    background-color: rgb(242, 242, 242);
    display: flex;
    justify-content: start;
    margin: 3rem 0;

    .cz1 {
      margin-left: 10rem;
      background-color: rgb(20, 146, 255);
      color: white;
    }

    .cz2 {
      background-color: white;
      color: rgb(20, 146, 255);
      border: 1px solid rgb(20, 146, 255);
    }

    .cz3 {
      background-color: rgb(20, 146, 255);
      color: white;
    }

    .cz4 {
      background-color: rgb(20, 146, 255);
      color: white;
    }

    button {
      width: 8%;
      margin: 2rem 2rem;
      height: 4rem;
      font-size: 1.5rem;
      border-radius: 1rem;
    }
  }

}

.el-footer {
  margin: 0;
  padding: 0;

  .foots {
    width: 100%;
    height: 10rem;
    background-color: rgb(169, 209, 248);
  }
}

.active {
  background-color: #1492FF;
  color: white;
}

.title-css {
  cursor: pointer;
}
</style>