<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="100px">

            <el-form-item style="display: block;">
                <el-form-item label="标注设置:" style="display: block;">

                </el-form-item>

                <el-form-item label="分级属性:" prop="classification" style="padding-left: 70px;">
                    <el-select v-model="queryParams.classification" placeholder="请选择分级" clearable>
                        <el-option v-for="dict in dict.type.app_classification" :key="dict.value" :label="dict.label"
                            :value="dict.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label="分类属性:" prop="grading">
                    <el-select v-model="queryParams.grading" placeholder="请选择分类" clearable>
                        <el-option v-for="dict in dict.type.app_grade" :key="dict.value" :label="dict.label"
                            :value="dict.value" />
                    </el-select>
                </el-form-item>
            </el-form-item>


            <el-form-item style="display: block;">
                <el-form-item label="查询条件:" style="display: block;">

                </el-form-item>

                <el-form-item style="display: block;">
                    <el-form-item prop="objectName" style="padding-left: 250px;">
                        <el-select v-model="queryParams.arrayObject[0].objectName" placeholder="字段名称" clearable>
                            <el-option v-for="dict in dict.type.app_fieldname" :key="dict.value" :label="dict.label"
                                :value="dict.value" />
                        </el-select>
                    </el-form-item>
                    <el-form-item prop="compare">
                        <el-select v-model="queryParams.arrayObject[0].compare" placeholder="比较符" clearable>
                            <el-option v-for="dict in dict.type.app_comparator" :key="dict.value" :label="dict.label"
                                :value="dict.value" />
                        </el-select>
                    </el-form-item>
                    <el-form-item prop="content">
                        <el-input v-model="queryParams.arrayObject[0].content" placeholder="请输入业务表名称"></el-input>
                    </el-form-item>
                </el-form-item>

                <el-form-item v-for="(item, i) of items" v-model="items[i]" :key="i" style="display: block;">
                    <el-form-item prop="logic" style="padding-left: 30px;">
                        <el-select v-model="queryParams.arrayObject[i + 1].logic" placeholder="逻辑符" clearable>
                            <el-option v-for="dict in dict.type.app_logic" :key="dict.value" :label="dict.label"
                                :value="dict.value" />
                        </el-select>
                    </el-form-item>
                    <el-form-item prop="objectName">
                        <el-select v-model="queryParams.arrayObject[i + 1].objectName" placeholder="字段名称" clearable>
                            <el-option v-for="dict in dict.type.app_fieldname" :key="dict.value" :label="dict.label"
                                :value="dict.value" />
                        </el-select>
                    </el-form-item>
                    <el-form-item prop="compare">
                        <el-select v-model="queryParams.arrayObject[i + 1].compare" placeholder="比较符" clearable>
                            <el-option v-for="dict in dict.type.app_comparator" :key="dict.value" :label="dict.label"
                                :value="dict.value" />
                        </el-select>
                    </el-form-item>
                    <el-form-item prop="content">
                        <el-input v-model="queryParams.arrayObject[i + 1].content" placeholder="请输入业务表名称"></el-input>
                    </el-form-item>
                </el-form-item>



                <el-form-item style="padding-left: 20px;">
                    <el-button type="success" plain size="mini" @click="queryConditionsAdd">新增查询条件</el-button>
                    <el-button type="success" plain size="mini" @click="queryConditions">查询</el-button>
                    <el-button plain size="mini" @click="resetQueryConditions">重置</el-button>
                </el-form-item>

            </el-form-item>
        </el-form>



        <el-button type="success" plain size="mini" @click="batchAnnotation" style="margin: 0 0 20px 500px;">A
            批量标注</el-button>
        <el-button type="success" plain size="mini" @click="bulkRevocation">D
            批量撤销</el-button>
        <el-button type="success" plain size="mini" @click="inducts">P
            导入</el-button>
        <el-button plain size="mini" @click="derived">O 导出</el-button>
        <el-button plain size="mini" @click="columnSettings">列设置</el-button>

        <el-table v-loading="loading" :data="proTableColumnsList" @selection-change="handleSelectionChange">
            <el-table-column type="selection" width="55" align="center" />
            <el-table-column label="资源编号" align="center" prop="tableCode" width="200" />
            <el-table-column label="资源名称(中文)" align="center" prop="columnCode" />
            <el-table-column label="资源表(英文)" align="center" prop="columnName" />
            <el-table-column label="字段代码" align="center" prop="columnType" />
            <el-table-column label="字段名称" align="center" prop="columnLength" />
            <el-table-column label="字段类型" align="center" prop="columnLength" />
            <el-table-column label="字段长度" align="center" prop="columnLength" />
            <el-table-column label="分级" align="center" prop="classification">
                <template slot-scope="scope">
                    <dict-tag :options="dict.type.app_grade" :value="scope.row.classification" />
                </template>
            </el-table-column>
            <el-table-column label="分类" align="center" prop="grading">
                <template slot-scope="scope">
                    <dict-tag :options="dict.type.app_classification" :value="scope.row.grading" />
                </template>
            </el-table-column>
            <el-table-column label="是否脱敏" align="center" prop="hideFlag">
                <template slot-scope="scope">
                    <dict-tag :options="dict.type.app_encryption" :value="scope.row.hideFlag" />
                </template>
            </el-table-column>
            <el-table-column label="标签" align="center" prop="hideFlag">
                <template slot-scope="scope">
                    <dict-tag :options="dict.type.app_encryption" :value="scope.row.hideFlag" />
                </template>
            </el-table-column>
            <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
                <template slot-scope="scope">
                    <el-button size="mini" type="text" icon="el-icon-edit" @click="handleUpdate(scope.row)"
                        v-hasPermi="['dataAssets:proTableColumns:edit']">编辑</el-button>
                    <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)"
                        v-hasPermi="['dataAssets:proTableColumns:remove']">删除</el-button>
                </template>
            </el-table-column>
        </el-table>

        <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
            @pagination="getList" />

        <!-- 添加或修改数据字段管理对话框 -->
        <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
            <el-form ref="form" :model="form" :rules="rules" label-width="80px">
                <el-form-item label="资源编号" prop="tableListId">
                    <el-input v-model="form.tableListId" placeholder="请输入资源编号" />
                </el-form-item>
                <el-form-item label="资源名称" prop="tableCode">
                    <el-input v-model="form.tableCode" placeholder="请输入资源名称" />
                </el-form-item>
                <el-form-item label="资源表" prop="columnCode">
                    <el-input v-model="form.columnCode" placeholder="请输入资源表" />
                </el-form-item>
                <el-form-item label="字段代码" prop="columnName">
                    <el-input v-model="form.columnName" placeholder="请输入字段代码" />
                </el-form-item>
                <el-form-item label="字段名称" prop="columnName">
                    <el-input v-model="form.columnName" placeholder="请输入字段名称" />
                </el-form-item>
                <el-form-item label="字段类型" prop="columnType">
                    <el-input v-model="form.columnType" placeholder="请输入字段类型" />
                </el-form-item>
                <el-form-item label="字段长度" prop="columnLength">
                    <el-input v-model="form.columnLength" type="textarea" placeholder="请输入内容" />
                </el-form-item>

                <el-form-item label="分级" prop="classification">
                    <el-select v-model="form.classification" placeholder="请选择分级">
                        <el-option v-for="dict in dict.type.app_grade" :key="dict.value" :label="dict.label"
                            :value="dict.value"></el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="分类" prop="grading">
                    <el-select v-model="form.grading" placeholder="请选择分类">
                        <el-option v-for="dict in dict.type.app_classification" :key="dict.value" :label="dict.label"
                            :value="dict.value"></el-option>
                    </el-select>
                </el-form-item>

                <el-form-item label="是否脱敏" prop="hideFlag">
                    <el-select v-model="form.hideFlag" placeholder="请选择是否脱敏">
                        <el-option v-for="dict in dict.type.app_encryption" :key="dict.value" :label="dict.label"
                            :value="dict.value"></el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="标签" prop="detail">
                    <el-input v-model="form.detail" type="textarea" placeholder="标签" />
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
import { listProTableColumns, getProTableColumns, delProTableColumns, addProTableColumns, updateProTableColumns,queryByMultiple,queryByMultipleNew } from "@/api/dataAssets/proTableColumnsBatchUpdate";

export default {
    name: "ProTableColumns",
    dicts: ['app_grade', 'app_classification', 'app_fieldname', 'app_comparator', 'app_logic', 'app_encryption', 'app_view_flag'],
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
            // 数据字段管理表格数据
            proTableColumnsList: [],
            // 弹出层标题
            title: "",
            // 是否显示弹出层
            open: false,
            // 查询参数
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                classification: null,
                grading: null,

                arrayObject: [{
                    logic: null,
                    objectName: null,
                    compare: null,
                    content: null
                }],
            },
            // 表单参数
            form: {},
            // 表单校验
            rules: {
            },

            items: []   //新增查询条件
        };
    },
    created() {
        this.getList();
    },
    methods: {
        /** 查询数据字段管理列表 */
        getList() {
            this.loading = true;
            listProTableColumns(this.queryParams).then(response => {
                this.proTableColumnsList = response.rows;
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
                tableListId: null,
                tableCode: null,
                columnCode: null,
                columnName: null,
                columnType: null,
                columnLength: null,
                linkTableCode: null,
                classification: null,
                grading: null,
                themeDataId: null,
                themeDataName: null,
                primaryKey: null,
                viewFlag: null,
                hideFlag: null,
                detail: null,
                createDate: null,
                updateDate: null,
                createUserId: null,
                updateUserId: null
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
            this.title = "添加数据字段管理";
        },
        /** 修改按钮操作 */
        handleUpdate(row) {
            this.reset();
            const id = row.id || this.ids
            getProTableColumns(id).then(response => {
                this.form = response.data;
                this.open = true;
                this.title = "修改数据字段管理";
            });
        },
        /** 提交按钮 */
        submitForm() {
            this.$refs["form"].validate(valid => {
                if (valid) {
                    if (this.form.id != null) {
                        updateProTableColumns(this.form).then(response => {
                            this.$modal.msgSuccess("修改成功");
                            this.open = false;
                            this.getList();
                        });
                    } else {
                        addProTableColumns(this.form).then(response => {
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
            this.$modal.confirm('是否确认删除数据字段管理编号为"' + IDs + '"的数据项？').then(function () {
                return delProTableColumns(IDs);
            }).then(() => {
                this.getList();
                this.$modal.msgSuccess("删除成功");
            }).catch(() => { });
        },
        /** 导出按钮操作 */
        handleExport() {
            this.download('dataAssets/proTableColumns/export', {
                ...this.queryParams
            }, `proTableColumns_${new Date().getTime()}.xlsx`)
        },






        //新增查询条件按钮
        queryConditionsAdd() {
            this.items.push('')
            this.queryParams.arrayObject.push({
                logic: null,
                objectName: null,
                compare: null,
                content: null
            })

        },
        //查询按钮
        queryConditions() {
            this.loading = true;
            // queryByMultiple(this.queryParams).then(response => {
                queryByMultipleNew(this.queryParams.arrayObject).then(response => {
                // console.log(this.queryParams);
                this.proTableColumnsList = response.rows;
                this.total = response.total;
                this.loading = false;
            });
            
        },
        //重置按钮
        resetQueryConditions() {
            this.items = []
            this.resetForm("queryForm");
            this.queryParams.arrayObject = [{
                logic: null,
                objectName: null,
                compare: null,
                content: null
            }]
        },
        //批量标注
        batchAnnotation() {

        },
        //批量撤销
        bulkRevocation() {

        },
        //导入
        inducts() {

        },
        //导出
        derived() {

        },
        //列设置
        columnSettings() {

        }
    }
};
</script>
  