<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="问卷标题" prop="title">
        <el-input v-model="queryParams.title" placeholder="请输入问卷标题" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="问卷类型" prop="type">
        <el-select v-model="queryParams.type" placeholder="请选择问卷类型" clearable>
          <el-option v-for="dict in dict.type.questionnaire_type" :key="dict.value" :label="dict.label"
            :value="dict.value" />
        </el-select>
      </el-form-item>
      <el-form-item label="计分类型" prop="scoringType">
        <el-select v-model="queryParams.scoringType" placeholder="请选择计分类型：固定分值法,权重计分法,权重+分值组合法；" clearable>
          <el-option v-for="dict in dict.type.questionnaire_scoring_type" :key="dict.value" :label="dict.label"
            :value="dict.value" />
        </el-select>
      </el-form-item>
      <el-form-item label="得分汇总" prop="scoreSum">
        <el-input v-model="queryParams.scoreSum" placeholder="请输入得分汇总" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="答题人" prop="createBy">
        <el-input v-model="queryParams.createBy" placeholder="请输入答题人" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="答题时间" prop="createTime">
        <el-date-picker clearable v-model="queryParams.createTime" type="date" value-format="yyyy-MM-dd"
          placeholder="请选择答题时间">
        </el-date-picker>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="handleAdd"
          v-hasPermi="['questionnaire:questionnaireUser:add']">新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="success" plain icon="el-icon-edit" size="mini" :disabled="single" @click="handleUpdate"
          v-hasPermi="['questionnaire:questionnaireUser:edit']">修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="danger" plain icon="el-icon-delete" size="mini" :disabled="multiple" @click="handleDelete"
          v-hasPermi="['questionnaire:questionnaireUser:remove']">删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="warning" plain icon="el-icon-download" size="mini" @click="handleExport"
          v-hasPermi="['questionnaire:questionnaireUser:export']">导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="questionnaireUserList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="问卷标题" align="center" prop="title" />
      <el-table-column label="问卷内容" align="center" prop="content" />
      <el-table-column label="问卷类型" align="center" prop="type">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.questionnaire_type" :value="scope.row.type" />
        </template>
      </el-table-column>
      <el-table-column label="计分类型" align="center" prop="scoringType">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.questionnaire_scoring_type" :value="scope.row.scoringType" />
        </template>
      </el-table-column>
      <el-table-column label="得分汇总" align="center" prop="scoreSum" />
      <el-table-column label="企业名称" align="center" prop="companyName" />
      <el-table-column label="答题人" align="center" prop="createBy" />
      <el-table-column label="答题时间" align="center" prop="createTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.createTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button size="mini" type="text" icon="el-icon-edit" @click="handleUpdate(scope.row)"
            v-hasPermi="['questionnaire:questionnaireUser:edit']">修改</el-button>
          <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)"
            v-hasPermi="['questionnaire:questionnaireUser:remove']">删除</el-button>
          <el-button size="mini" type="text" icon="el-icon-edit" @click="$router.push(`/questionnaire/questionnaireTopicScore?id=${$route.query.id}&aid=${scope.row.id}&uid=${scope.row.createBy}`)"
            v-hasPermi="['questionnaire:questionnaireUser:edit']">手工打分</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
      @pagination="getList" />

    <!-- 添加或修改用户回答对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="问卷ID" prop="id">
          <el-input v-model="form.ID" placeholder="请输入问卷ID" />
        </el-form-item>
        <el-form-item label="问卷标题" prop="title">
          <el-input v-model="form.title" placeholder="请输入问卷标题" />
        </el-form-item>
        <el-form-item label="问卷内容">
          <editor v-model="form.content" :min-height="192" />
        </el-form-item>
        <el-form-item label="问卷类型" prop="type">
          <el-select v-model="form.type" placeholder="请选择问卷类型">
            <el-option v-for="dict in dict.type.questionnaire_type" :key="dict.value" :label="dict.label"
              :value="dict.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="计分类型" prop="scoringType">
          <el-select v-model="form.scoringType" placeholder="请选择计分类型：固定分值法,权重计分法,权重+分值组合法；">
            <el-option v-for="dict in dict.type.questionnaire_scoring_type" :key="dict.value" :label="dict.label"
              :value="dict.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="得分汇总" prop="scoreSum">
          <el-input v-model="form.scoreSum" placeholder="请输入得分汇总" />
        </el-form-item>
        <el-form-item label="排序" prop="orderId">
          <el-input v-model="form.orderId" placeholder="请输入排序" />
        </el-form-item>
        <el-form-item label="状态：0草稿，1发布，2关闭" prop="state">
          <el-input v-model="form.state" placeholder="请输入状态：0草稿，1发布，2关闭" />
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="form.remark" type="textarea" placeholder="请输入内容" />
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
import { listQuestionnaireUser, getQuestionnaireUser, delQuestionnaireUser, addQuestionnaireUser, updateQuestionnaireUser } from "@/api/questionnaire/questionnaireUser";

export default {
  name: "QuestionnaireUser",
  dicts: ['questionnaire_type', 'questionnaire_scoring_type'],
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
      // 用户回答表格数据
      questionnaireUserList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        title: null,
        content: null,
        type: null,
        scoringType: null,
        scoreSum: null,
        createBy: null,
        createTime: null,
        questionnaireId: this.$route.query.id,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        id: [
          { required: true, message: "问卷ID不能为空", trigger: "blur" }
        ],
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询用户回答列表 */
    getList() {
      this.loading = true;
      listQuestionnaireUser(this.queryParams).then(response => {
        this.questionnaireUserList = response.rows;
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
        title: null,
        content: null,
        type: null,
        scoringType: null,
        scoreSum: null,
        createBy: null,
        createTime: null,
        updateBy: null,
        updateTime: null,
        orderId: null,
        state: null,
        remark: null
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
      this.title = "添加用户回答";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getQuestionnaireUser(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改用户回答";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateQuestionnaireUser(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addQuestionnaireUser(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除用户回答编号为"' + IDs + '"的数据项？').then(function () {
        return delQuestionnaireUser(IDs);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => { });
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('questionnaire/questionnaireUser/export', {
        ...this.queryParams
      }, `questionnaireUser_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
