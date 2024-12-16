<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch"
            label-width="75px">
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
            <el-form-item label="产品名称" prop="productName">
                <el-input v-model="queryParams.productName" placeholder="请输入产品名称" clearable
                    @keyup.enter.native="handleQuery" />
            </el-form-item>
            <!-- <el-form-item label="概要描述" prop="description">
                <el-input v-model="queryParams.description" placeholder="请输入概要描述" clearable
                    @keyup.enter.native="handleQuery" />
            </el-form-item>
            <el-form-item label="产品分类" prop="productClassification">
                <el-input v-model="queryParams.productClassification" placeholder="请输入产品分类" clearable
                    @keyup.enter.native="handleQuery" />
            </el-form-item>
            <el-form-item label="产品标签" prop="productLabeling">
                <el-input v-model="queryParams.productLabeling" placeholder="请输入产品标签" clearable
                    @keyup.enter.native="handleQuery" />
            </el-form-item>
            <el-form-item label="价格区间" prop="priceRange">
                <el-input v-model="queryParams.priceRange" placeholder="请输入价格区间" clearable
                    @keyup.enter.native="handleQuery" />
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
                    v-hasPermi="['company:CompanyProduct:add']">新增</el-button>
            </el-col>
            <!-- <el-col :span="1.5">
                <el-button type="primary" plain icon="el-icon-edit" size="mini" :disabled="single" @click="handleUpdate"
                    v-hasPermi="['company:CompanyProduct:edit']">修改</el-button>
            </el-col>
            <el-col :span="1.5">
                <el-button type="primary" plain icon="el-icon-delete" size="mini" :disabled="multiple"
                    @click="handleDelete" v-hasPermi="['company:CompanyProduct:remove']">删除</el-button>
            </el-col>
            <el-col :span="1.5">
                <el-button type="warning" plain icon="el-icon-download" size="mini" @click="handleExport"
                    v-hasPermi="['company:CompanyProduct:export']">导出</el-button>
            </el-col> -->
            <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
        </el-row>

        <!-- <el-table v-loading="loading" :data="CompanyProductList" @selection-change="handleSelectionChange">
            <el-table-column type="selection" width="55" align="center" />
            <el-table-column label="产品ID" align="center" prop="id" />
            <el-table-column label="公司名称" align="center" prop="companyName"  />
        <el-table-column label="统一社会信用代码" align="center" prop="creditCode" />
            <el-table-column label="产品名称" align="center" prop="productName" />
            <el-table-column label="产品图片" align="center" prop="icon" width="100">
                <template slot-scope="scope">
                    <image-preview :src="scope.row.icon" :width="50" :height="50" />
                </template>
</el-table-column>
<el-table-column label="产品分类" align="center" prop="productClassification" />
<el-table-column label="产品标签" align="center" prop="productLabeling" />
<el-table-column label="价格区间" align="center" prop="priceRange" />
<el-table-column label="型号" align="center" prop="model" />
<el-table-column label="客户案例" align="center" prop="customerStories" />
<el-table-column label="操作" align="center" class-name="small-padding fixed-width">
    <template slot-scope="scope">
                    <el-button size="mini" type="text" icon="el-icon-edit" @click="handleUpdate(scope.row)"
                        v-hasPermi="['company:CompanyProduct:edit']">修改</el-button>
                    <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)"
                        v-hasPermi="['company:CompanyProduct:remove']">删除</el-button>
                </template>
</el-table-column>
</el-table> -->

        <div class="list" v-for="item in CompanyProductList" :key="item.id" @click="handleUpdate(item)">
            <div class="left">
                <img v-if="item.icon" :src="'/api' + item.icon" alt="">
                <div class="dt" v-else>暂无图片</div>
            </div>
            <div class="right">
                <div class="f1"> {{ item.productName }} </div>
                <div class="f2"> {{ item.companyName }} </div>
                <div class="f3 sanhang"> {{ item.description }} </div>
            </div>

        </div>

        <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum"
            :limit.sync="queryParams.pageSize" @pagination="getList" />

        <!-- 添加或修改企业产品信息对话框 -->
        <el-dialog :title="title" :visible.sync="open" width="98%" append-to-body>
            <el-form ref="form" :model="form" :rules="rules" label-width="100px">
                <el-form-item label="公司名称" prop="companyName">
                    <el-input v-model="form.companyName" placeholder="请输入公司名称" readonly
                        style="background-color: gainsboro;" />
                </el-form-item>
                <el-form-item label="统一社会信用代码" prop="creditCode">
                    <el-input v-model="form.creditCode" placeholder="请输入统一社会信用代码" readonly />
                </el-form-item>
                <el-form-item label="产品名称" prop="productName">
                    <el-input v-model="form.productName" placeholder="请输入产品名称" />
                </el-form-item>
                <el-form-item label="产品图片" prop="icon">
                    <image-upload v-model="form.icon" />
                </el-form-item>
                <el-form-item label="产品图片" prop="image">
                    <image-upload v-model="form.image" />
                </el-form-item>
                <el-form-item label="概要描述" prop="description">
                    <el-input v-model="form.description" placeholder="请输入概要描述" />
                </el-form-item>
                <el-form-item label="产品详情">
                    <editor v-model="form.productDetails" :min-height="192" />
                </el-form-item>
                <el-form-item label="附件" prop="enclosure">
                    <file-upload v-model="form.enclosure" />
                </el-form-item>
                <el-form-item label="产品分类" prop="productClassification">
                    <el-input v-model="form.productClassification" placeholder="请输入产品分类" />
                </el-form-item>
                <el-form-item label="产品标签" prop="productLabeling">
                    <el-input v-model="form.productLabeling" placeholder="请输入产品标签" />
                </el-form-item>
                <el-form-item label="价格区间" prop="priceRange">
                    <el-input v-model="form.priceRange" placeholder="请输入价格区间" />
                </el-form-item>
                <el-form-item label="型号" prop="model">
                    <el-input v-model="form.model" placeholder="请输入型号" />
                </el-form-item>
                <el-form-item label="客户案例">
                    <editor v-model="form.customerStories" :min-height="192" />
                </el-form-item>
                <!-- <el-form-item label="点击量" prop="clickCount">
            <el-input v-model="form.clickCount" placeholder="请输入点击量" />
          </el-form-item> -->
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button type="primary" @click="submitForm">确 定</el-button>
                <el-button @click="cancel">取 消</el-button>
                <el-button v-if="title.slice(0,2)=='修改'" type="danger" @click="handleDelete(form)">删除</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
import { getInfo } from '@/api/login'
import { listCompanyProduct, getCompanyProduct, delCompanyProduct, addCompanyProduct, updateCompanyProduct, listCompanyProductByCreditCode } from "@/api/company/CompanyProduct";
import { listCompanyInformation } from "@/api/company/CompanyInformation";

export default {
    name: "CompanyProduct",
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
            // 企业产品信息表格数据
            CompanyProductList: [],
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
                productName: null,
                description: null,
                productClassification: null,
                productLabeling: null,
                priceRange: null,
                customerStories: null,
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
        /** 查询企业产品信息列表 */
        getList() {
            this.loading = true;
            getInfo().then(res => {
                this.queryParams.creditCode = res.user.creditCode

                return listCompanyProductByCreditCode(this.queryParams)

            }).then(response => {
                this.CompanyProductList = response.rows;
                this.total = response.total;
                this.loading = false;
            })

            // listCompanyProductByCreditCode(this.queryParams).then(response => {
            //   this.CompanyProductList = response.rows;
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
                productName: null,
                icon: null,
                image: null,
                description: null,
                productDetails: null,
                enclosure: null,
                productClassification: null,
                productLabeling: null,
                priceRange: null,
                model: null,
                customerStories: null,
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
            //回显公司名和统一码
            listCompanyInformation(this.queryParams).then(res => {
                this.form.companyName = res.rows[0].companyName,
                    this.form.creditCode = res.rows[0].creditCode,

                    this.open = true;
                this.title = "添加企业企业产品信息";
            });


        },
        /** 修改按钮操作 */
        handleUpdate(row) {
            this.reset();
            const id = row.id || this.ids
            getCompanyProduct(id).then(response => {
                this.form = response.data;
                this.open = true;
                this.title = "修改企业产品信息";
            });
        },
        /** 提交按钮 */
        submitForm() {
            this.$refs["form"].validate(valid => {
                if (valid) {
                    if (this.form.id != null) {
                        updateCompanyProduct(this.form).then(response => {
                            this.$modal.msgSuccess("修改成功");
                            this.open = false;
                            this.getList();
                        });
                    } else {
                        addCompanyProduct(this.form).then(response => {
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
            this.$modal.confirm('是否确认删除企业产品信息编号为"' + IDs + '"的数据项？').then(function () {
                return delCompanyProduct(IDs);
            }).then(() => {
                this.getList();
                this.$modal.msgSuccess("删除成功");

                this.open = false;
            }).catch(() => { });
        },
        /** 导出按钮操作 */
        handleExport() {
            this.download('company/CompanyProduct/export', {
                ...this.queryParams
            }, `CompanyProduct_${new Date().getTime()}.xlsx`)
        }
    }
};
</script>

<style lang="scss" scoped>
.list {
    background-color: #fff;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 3rem 0;

    .left {
        width: 30%;

        img{
            width: 95%;
            height: 30rem;
        }

        .dt{
            width: 95%;
            font-size: 5rem;
            text-align: center;
        }

    }

    .right {
        width: 70%;
        padding-left: 5rem;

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
}

.sanhang {
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box !important;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical !important;
}
</style>