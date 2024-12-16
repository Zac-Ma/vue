<template>
    <div class="app-container">

        <div class="f1">

            <div class="t">
                <div class="title">选择年份</div>
                <el-select v-model="year" placeholder="请选择年份">
                    <el-option v-for="dict in dict.type.app_particular_year" :key="dict.value" :label="dict.label"
                        :value="dict.value"></el-option>
                </el-select>


                <el-button type="primary" plain icon="el-icon-search" size="mini" @click="search"
                    style="margin-left: 2rem;">搜索</el-button>
                <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
            </div>

            <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="handleAdd"
                style="margin-right: 2rem;">新增</el-button>


        </div>


        <el-table :data="CompanyOperateList">
            <el-table-column label="年份" align="center" prop="particularYear">
                <template slot-scope="scope">
                    <dict-tag :options="dict.type.app_particular_year" :value="scope.row.particularYear" />
                </template>
            </el-table-column>
            <el-table-column label="总资产" align="center" prop="totalAssets" />
            <el-table-column label="主营业务收入" align="center" prop="mainBusinessIncome" />
            <el-table-column label="销售收入" align="center" prop="includingSalesRevenue" />
            <el-table-column label="税金" align="center" prop="taxes" />
            <el-table-column label="利润" align="center" prop="profit" />
            <el-table-column label="研发投入" align="center" prop="investment" />

            <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
                <template slot-scope="scope">
                    <el-button size="mini" type="text" icon="el-icon-edit" @click="handleUpdate(scope.row)"
                        v-hasPermi="['company:CompanyOperate:edit']">修改</el-button>
                    <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)"
                        v-hasPermi="['company:CompanyOperate:remove']">删除</el-button>
                </template>
            </el-table-column>
        </el-table>
        <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
            @pagination="getList" />


        <el-dialog :title="title" :visible.sync="open" width="80%" append-to-body>
            <el-form ref="form" :model="form" :rules="rules" label-width="180px">
                <el-form-item label="公司名称" prop="companyName">
                    <el-input v-model="form.companyName" placeholder="请输入公司名称" aria-readonly="true" />
                </el-form-item>
                <el-form-item label="统一社会信用代码" prop="creditCode">
                    <el-input v-model="form.creditCode" placeholder="请输入统一社会信用代码" aria-readonly="true" />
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
                        <el-option v-for="dict in dict.type.app_particular_year" :key="dict.value" :label="dict.label"
                            :value="dict.value"></el-option>
                    </el-select>
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button type="primary" @click="submitForm">确 定</el-button>
            </div>
        </el-dialog>



    </div>
</template>
  
<script>
import { getInfo } from '@/api/login'
import { listCompanyInformation } from "@/api/company/CompanyInformation";
import { listCompanyOperate, getCompanyOperate, delCompanyOperate, addCompanyOperate, updateCompanyOperate, listCompanyOperateByCreditCode } from "@/api/company/CompanyOperate";

export default {
    dicts: ['app_particular_year'],
    data() {
        return {
            year: '',
            form: {},
            CompanyOperateList: [],
            open: false,
            title: null,
            total: 0,
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                companyName: null,
                creditCode: null,
            },
            rules: {
            },
        };
    },
    created() {
        //回显企业经营状况表
        this.getList()
    },
    methods: {
        search() {
            this.queryParams.pageNum = 1;
            getInfo().then(res => {
                this.queryParams.creditCode = res.user.creditCode
                if (this.year) {
                    this.queryParams.particularYear = this.year
                }
                else {
                    delete this.queryParams.particularYear
                }

                return listCompanyOperateByCreditCode(this.queryParams)

            }).then(response => {
                this.CompanyOperateList = response.rows;
                this.total = response.total;
                this.loading = false;
            })
        },
        /** 重置按钮操作 */
        resetQuery() {
            this.year = null
            this.search()
        },

        /** 查询企业经营情况信息列表 */
        getList() {
            getInfo().then(res => {
                this.queryParams.creditCode = res.user.creditCode

                return listCompanyOperateByCreditCode(this.queryParams)

            }).then(response => {
                this.CompanyOperateList = response.rows;
                this.total = response.total;
                this.loading = false;
            })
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
        /** 企业经营情况提交按钮 */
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

        /** 新增按钮操作 */
        handleAdd() {
            listCompanyInformation(this.queryParams).then(res => {

                this.form.companyName = res.rows[0].companyName,
                    this.form.creditCode = res.rows[0].creditCode,

                    this.open = true;
                this.title = "添加企业经营情况信息";
            });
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
    }
};
</script>
  

<style lang="scss" scoped>
.f1 {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;

    .t {
        display: flex;
        justify-content: space-between;
        align-items: center;

        .title {
            margin: 2rem 2rem;
            font-size: 1.5rem;
        }


    }
}
</style>