<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
            <!-- <el-form-item label="公司名称" prop="companyName">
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
        </el-form-item> -->
            <!-- <el-form-item label="发证日期" prop="dateOfIssuance">
                <el-date-picker clearable v-model="queryParams.dateOfIssuance" type="date" value-format="yyyy-MM-dd"
                    placeholder="请选择发证日期">
                </el-date-picker>
            </el-form-item>
            <el-form-item label="证书类型" prop="certificateType">
                <el-input v-model="queryParams.certificateType" placeholder="请输入证书类型" clearable
                    @keyup.enter.native="handleQuery" />
            </el-form-item> -->
            <el-form-item label="主产品" prop="productNameUnit">
                <el-input v-model="queryParams.productNameUnit" placeholder="请输入产品名称及单元(主)" clearable
                    @keyup.enter.native="handleQuery" />
            </el-form-item>
            <!-- <el-form-item label="证书编号" prop="certificateNumber">
                <el-input v-model="queryParams.certificateNumber" placeholder="请输入证书编号" clearable
                    @keyup.enter.native="handleQuery" />
            </el-form-item>
            <el-form-item label="截止日期" prop="closingDate">
                <el-date-picker clearable v-model="queryParams.closingDate" type="date" value-format="yyyy-MM-dd"
                    placeholder="请选择截止日期">
                </el-date-picker>
            </el-form-item>
            <el-form-item label="点击量" prop="clickCount">
                <el-input v-model="queryParams.clickCount" placeholder="请输入点击量" clearable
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
                    v-hasPermi="['company:CompanyQualification:add']">新增</el-button>
            </el-col>
            <!-- <el-col :span="1.5">
                <el-button type="primary" plain icon="el-icon-edit" size="mini" :disabled="single" @click="handleUpdate"
                    v-hasPermi="['company:CompanyQualification:edit']">修改</el-button>
            </el-col>
            <el-col :span="1.5">
                <el-button type="primary" plain icon="el-icon-delete" size="mini" :disabled="multiple" @click="handleDelete"
                    v-hasPermi="['company:CompanyQualification:remove']">删除</el-button>
            </el-col>
            <el-col :span="1.5">
                <el-button type="warning" plain icon="el-icon-download" size="mini" @click="handleExport"
                    v-hasPermi="['company:CompanyQualification:export']">导出</el-button>
            </el-col> -->
            <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
        </el-row>

        <!-- <el-table v-loading="loading" :data="CompanyQualificationList" @selection-change="handleSelectionChange">
            <el-table-column type="selection" width="55" align="center" />
            <el-table-column label="id" align="center" prop="id" />
            <el-table-column label="公司名称" align="center" prop="companyName" />
        <el-table-column label="统一社会信用代码" align="center" prop="creditCode" />
            <el-table-column label="发证日期" align="center" prop="dateOfIssuance" width="180">
                <template slot-scope="scope">
                    <span>{{ parseTime(scope.row.dateOfIssuance, '{y}-{m}-{d}') }}</span>
                </template>
            </el-table-column>
            <el-table-column label="证书类型" align="center" prop="certificateType" />
            <el-table-column label="产品名称及单元(主)" align="center" prop="productNameUnit" />
            <el-table-column label="证书编号" align="center" prop="certificateNumber" />
            <el-table-column label="截止日期" align="center" prop="closingDate" width="180">
                <template slot-scope="scope">
                    <span>{{ parseTime(scope.row.closingDate, '{y}-{m}-{d}') }}</span>
                </template>
            </el-table-column>
            <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
                <template slot-scope="scope">
                    <el-button size="mini" type="text" icon="el-icon-edit" @click="handleUpdate(scope.row)"
                        v-hasPermi="['company:CompanyQualification:edit']">修改</el-button>
                    <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)"
                        v-hasPermi="['company:CompanyQualification:remove']">删除</el-button>
                </template>
            </el-table-column>
        </el-table> -->

        <div class="list" v-for="item in CompanyQualificationList" :key="item.id">
            <div class="left" @click="handleUpdate(item)">
                <div class="f1">{{ item.productNameUnit }}</div>
                <div class="f2">证书编号: {{ item.certificateNumber }}</div>
                <div class="f3">发证日期: {{ item.dateOfIssuance }} </div>
            </div>
            <div class="right">
                <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(item)"
                    v-hasPermi="['company:DigitalDemand:remove']">删除</el-button>
            </div>
        </div>

        <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
            @pagination="getList" />

        <!-- 添加或修改资质信息对话框 -->
        <el-dialog :title="title" :visible.sync="open" width="98%" append-to-body>
            <el-form ref="form" :model="form" :rules="rules" label-width="80px">
                <el-form-item label="公司名称" prop="companyName">
                    <el-input v-model="form.companyName" placeholder="请输入公司名称" aria-readonly="true" />
                </el-form-item>
                <el-form-item label="统一社会信用代码" prop="creditCode">
                    <el-input v-model="form.creditCode" placeholder="请输入统一社会信用代码" aria-readonly="true" />
                </el-form-item>
                <el-form-item label="发证日期" prop="dateOfIssuance">
                    <el-date-picker clearable v-model="form.dateOfIssuance" type="date" value-format="yyyy-MM-dd"
                        placeholder="请选择发证日期">
                    </el-date-picker>
                </el-form-item>
                <el-form-item label="证书类型" prop="certificateType">
                    <el-input v-model="form.certificateType" placeholder="请输入证书类型" />
                </el-form-item>
                <el-form-item label="产品名称及单元(主)" prop="productNameUnit">
                    <el-input v-model="form.productNameUnit" placeholder="请输入产品名称及单元(主)" />
                </el-form-item>
                <el-form-item label="证书编号" prop="certificateNumber">
                    <el-input v-model="form.certificateNumber" placeholder="请输入证书编号" />
                </el-form-item>
                <el-form-item label="截止日期" prop="closingDate">
                    <el-date-picker clearable v-model="form.closingDate" type="date" value-format="yyyy-MM-dd"
                        placeholder="请选择截止日期">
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
import { getInfo } from '@/api/login'
import { listCompanyQualification, getCompanyQualification, delCompanyQualification, addCompanyQualification, updateCompanyQualification, listCompanyQualificationByCreditCode } from "@/api/company/CompanyQualification";
import { listCompanyInformation } from "@/api/company/CompanyInformation";

export default {
    name: "CompanyQualification",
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
            // 资质信息表格数据
            CompanyQualificationList: [],
            // 弹出层标题
            title: "",
            // 是否显示弹出层
            open: false,
            // 查询参数
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                companyName: null,
                creditCode: null,
                dateOfIssuance: null,
                certificateType: null,
                productNameUnit: null,
                certificateNumber: null,
                closingDate: null,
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
        /** 查询资质信息列表 */
        getList() {
            this.loading = true;

            getInfo().then(res => {
                this.queryParams.creditCode = res.user.creditCode

                return listCompanyQualificationByCreditCode(this.queryParams)

            }).then(response => {
                this.CompanyQualificationList = response.rows;
                this.total = response.total;
                this.loading = false;
            })
            // listCompanyQualification(this.queryParams).then(response => {
            //   this.CompanyQualificationList = response.rows;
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
                dateOfIssuance: null,
                certificateType: null,
                productNameUnit: null,
                certificateNumber: null,
                closingDate: null,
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
            this.single = selection.length !== 1
            this.multiple = !selection.length
        },
        /** 新增按钮操作 */
        handleAdd() {
            this.reset();
            listCompanyInformation(this.queryParams).then(res=> {
                this.form.companyName=res.rows[0].companyName,
                this.form.creditCode=res.rows[0].creditCode,

                this.open = true;
                 this.title = "添加资质信息";
            });
           
        },
        /** 修改按钮操作 */
        handleUpdate(row) {
            this.reset();
            const id = row.id || this.ids
            getCompanyQualification(id).then(response => {
                this.form = response.data;
                this.open = true;
                this.title = "修改资质信息";
            });
        },
        /** 提交按钮 */
        submitForm() {
            this.$refs["form"].validate(valid => {
                if (valid) {
                    if (this.form.id != null) {
                        updateCompanyQualification(this.form).then(response => {
                            this.$modal.msgSuccess("修改成功");
                            this.open = false;
                            this.getList();
                        });
                    } else {
                        addCompanyQualification(this.form).then(response => {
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
            this.$modal.confirm('是否确认删除资质信息编号为"' + ids + '"的数据项？').then(function () {
                return delCompanyQualification(ids);
            }).then(() => {
                this.getList();
                this.$modal.msgSuccess("删除成功");
            }).catch(() => { });
        },
        /** 导出按钮操作 */
        handleExport() {
            this.download('company/CompanyQualification/export', {
                ...this.queryParams
            }, `CompanyQualification_${new Date().getTime()}.xlsx`)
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
  