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
            <!-- <el-form-item label="申请日" prop="filingDate">
                <el-date-picker clearable v-model="queryParams.filingDate" type="date" value-format="yyyy-MM-dd"
                    placeholder="请选择申请日">
                </el-date-picker>
            </el-form-item> -->
            <el-form-item label="专利名称" prop="patentName">
                <el-input v-model="queryParams.patentName" placeholder="请输入专利名称" clearable
                    @keyup.enter.native="handleQuery" />
            </el-form-item>
            <!-- <el-form-item label="专利类型" prop="patentType">
                <el-select v-model="queryParams.patentType" placeholder="请选择专利类型" clearable>
                    <el-option v-for="dict in dict.type.app_patent_type" :key="dict.value" :label="dict.label"
                        :value="dict.value" />
                </el-select>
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
                    v-hasPermi="['company:CompanyPatent:add']">新增</el-button>
            </el-col>
            <!-- <el-col :span="1.5">
                <el-button type="primary" plain icon="el-icon-edit" size="mini" :disabled="single" @click="handleUpdate"
                    v-hasPermi="['company:CompanyPatent:edit']">修改</el-button>
            </el-col>
            <el-col :span="1.5">
                <el-button type="primary" plain icon="el-icon-delete" size="mini" :disabled="multiple" @click="handleDelete"
                    v-hasPermi="['company:CompanyPatent:remove']">删除</el-button>
            </el-col>
            <el-col :span="1.5">
                <el-button type="warning" plain icon="el-icon-download" size="mini" @click="handleExport"
                    v-hasPermi="['company:CompanyPatent:export']">导出</el-button>
            </el-col> -->
            <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
        </el-row>

        <!-- <el-table v-loading="loading" :data="CompanyPatentList" @selection-change="handleSelectionChange">
            <el-table-column type="selection" width="55" align="center" />
            <el-table-column label="id" align="center" prop="id" />
            <el-table-column label="公司名称" align="center" prop="companyName" />
        <el-table-column label="统一社会信用代码" align="center" prop="creditCode" />
            <el-table-column label="申请日" align="center" prop="filingDate" width="180">
                <template slot-scope="scope">
                    <span>{{ parseTime(scope.row.filingDate, '{y}-{m}-{d}') }}</span>
                </template>
            </el-table-column>
            <el-table-column label="专利名称" align="center" prop="patentName" />
            <el-table-column label="专利类型" align="center" prop="patentType">
                <template slot-scope="scope">
                    <dict-tag :options="dict.type.app_patent_type" :value="scope.row.patentType" />
                </template>
            </el-table-column>
            <el-table-column label="发明人" align="center" prop="inventor" />
            <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
                <template slot-scope="scope">
                    <el-button size="mini" type="text" icon="el-icon-edit" @click="handleUpdate(scope.row)"
                        v-hasPermi="['company:CompanyPatent:edit']">修改</el-button>
                    <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)"
                        v-hasPermi="['company:CompanyPatent:remove']">删除</el-button>
                </template>
            </el-table-column>
        </el-table> -->

        <div class="list" v-for="item in CompanyPatentList" :key="item.id">
            <div class="left" @click="handleUpdate(item)">
                <div class="f1">{{item.patentName}}</div>
                <div class="f2">申请号: {{ item.applicationNumber }}</div>
                <div class="f3">发明人: {{ item.inventor }} </div>
            </div>
            <div class="right">
                <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(item)"
                    v-hasPermi="['company:DigitalDemand:remove']">删除</el-button>
            </div>
        </div>

        <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
            @pagination="getList" />

        <!-- 添加或修改专利知识产权信息对话框 -->
        <el-dialog :title="title" :visible.sync="open" width="98%" append-to-body>
            <el-form ref="form" :model="form" :rules="rules" label-width="80px">
                <el-form-item label="公司名称" prop="companyName">
                    <el-input v-model="form.companyName" placeholder="请输入公司名称" aria-readonly="true" />
                </el-form-item>
                <el-form-item label="统一社会信用代码" prop="creditCode">
                    <el-input v-model="form.creditCode" placeholder="请输入统一社会信用代码" aria-readonly="true" />
                </el-form-item>
                <el-form-item label="申请日" prop="filingDate">
                    <el-date-picker clearable v-model="form.filingDate" type="date" value-format="yyyy-MM-dd"
                        placeholder="请选择申请日">
                    </el-date-picker>
                </el-form-item>
                <el-form-item label="专利名称" prop="patentName">
                    <el-input v-model="form.patentName" placeholder="请输入专利名称" />
                </el-form-item>
                <el-form-item label="专利类型" prop="patentType">
                    <el-select v-model="form.patentType" placeholder="请选择专利类型">
                        <el-option v-for="dict in dict.type.app_patent_type" :key="dict.value" :label="dict.label"
                            :value="dict.value"></el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="专利状态" prop="patentStatus">
                    <el-select v-model="form.patentStatus" placeholder="请选择专利状态">
                        <el-option v-for="dict in dict.type.app_patent_status" :key="dict.value" :label="dict.label"
                            :value="dict.value"></el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="申请号" prop="applicationNumber">
                    <el-input v-model="form.applicationNumber" placeholder="请输入申请号" />
                </el-form-item>
                <el-form-item label="公开" prop="publicationNumber">
                    <el-input v-model="form.publicationNumber" placeholder="请输入公开" />
                </el-form-item>
                <el-form-item label="公开" prop="publicAnnouncementDay">
                    <el-date-picker clearable v-model="form.publicAnnouncementDay" type="date" value-format="yyyy-MM-dd"
                        placeholder="请选择公开">
                    </el-date-picker>
                </el-form-item>
                <el-form-item label="发明人" prop="inventor">
                    <el-input v-model="form.inventor" placeholder="请输入发明人" />
                </el-form-item>
                <!-- <el-form-item label="点击量" prop="clickCount">
                    <el-input v-model="form.clickCount" placeholder="请输入点击量" />
                </el-form-item> -->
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
import { listCompanyPatent, getCompanyPatent, delCompanyPatent, addCompanyPatent, updateCompanyPatent, listCompanyPatentByCreditCode } from "@/api/company/CompanyPatent";
import { listCompanyInformation } from "@/api/company/CompanyInformation";

export default {
    name: "CompanyPatent",
    dicts: ['app_patent_type', 'app_patent_status'],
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
            // 专利知识产权信息表格数据
            CompanyPatentList: [],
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
                filingDate: null,
                patentName: null,
                patentType: null,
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
        /** 查询专利知识产权信息列表 */
        getList() {
            this.loading = true;
            getInfo().then(res => {
                this.queryParams.creditCode = res.user.creditCode

                return listCompanyPatentByCreditCode(this.queryParams)

            }).then(response => {
                this.CompanyPatentList = response.rows;
                this.total = response.total;
                this.loading = false;
            })
            // listCompanyPatent(this.queryParams).then(response => {
            //   this.CompanyPatentList = response.rows;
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
                filingDate: null,
                patentName: null,
                patentType: null,
                patentStatus: null,
                applicationNumber: null,
                publicationNumber: null,
                publicAnnouncementDay: null,
                inventor: null,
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
                this.title = "添加专利知识产权信息";
            });
  
        },
        /** 修改按钮操作 */
        handleUpdate(row) {
            this.reset();
            const id = row.id || this.ids
            getCompanyPatent(id).then(response => {
                this.form = response.data;
                this.open = true;
                this.title = "修改专利知识产权信息";
            });
        },
        /** 提交按钮 */
        submitForm() {
            this.$refs["form"].validate(valid => {
                if (valid) {
                    if (this.form.id != null) {
                        updateCompanyPatent(this.form).then(response => {
                            this.$modal.msgSuccess("修改成功");
                            this.open = false;
                            this.getList();
                        });
                    } else {
                        addCompanyPatent(this.form).then(response => {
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
            this.$modal.confirm('是否确认删除专利知识产权信息编号为"' + ids + '"的数据项？').then(function () {
                return delCompanyPatent(ids);
            }).then(() => {
                this.getList();
                this.$modal.msgSuccess("删除成功");
            }).catch(() => { });
        },
        /** 导出按钮操作 */
        handleExport() {
            this.download('company/CompanyPatent/export', {
                ...this.queryParams
            }, `CompanyPatent_${new Date().getTime()}.xlsx`)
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