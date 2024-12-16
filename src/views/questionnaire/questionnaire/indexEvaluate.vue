<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="评价模板" prop="title">
        <el-input v-model="queryParams.title" placeholder="请输入评价模板名称" clearable @keyup.enter.native="handleQuery" />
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
      <el-form-item label="排序" prop="orderId">
        <el-input v-model="queryParams.orderId" placeholder="请输入排序" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="状态" prop="state">
        <el-select v-model="queryParams.state" placeholder="请选择状态" clearable>
          <el-option v-for="dict in dict.type.questionnaire_state" :key="dict.value" :label="dict.label"
            :value="dict.value" />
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
          v-hasPermi="['questionnaire:questionnaire:add']">新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="success" plain icon="el-icon-edit" size="mini" :disabled="single" @click="handleUpdate"
          v-hasPermi="['questionnaire:questionnaire:edit']">修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="danger" plain icon="el-icon-delete" size="mini" :disabled="multiple" @click="handleDelete"
          v-hasPermi="['questionnaire:questionnaire:remove']">删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="warning" plain icon="el-icon-download" size="mini" @click="handleExport"
          v-hasPermi="['questionnaire:questionnaire:export']">导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="questionnaireList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <!-- <el-table-column label="问卷ID" align="center" prop="id" /> -->
      <el-table-column label="评价模板名称" align="center" prop="title"  width="155" />
      <!-- <el-table-column label="评价模板描述" align="center" prop="content" /> -->
      <el-table-column label="评价类型" align="center" prop="type"  width="255" >
        <template slot-scope="scope">
          <dict-tag :options="dict.type.questionnaire_type" :value="scope.row.type" />
        </template>
      </el-table-column>
      <el-table-column label="计分类型" align="center" prop="scoringType">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.questionnaire_scoring_type" :value="scope.row.scoringType" />
        </template>
      </el-table-column>
      <!-- <el-table-column label="排序" align="center" prop="orderId" /> -->
      <el-table-column label="状态" align="center" prop="state">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.questionnaire_state" :value="scope.row.state" />
        </template>
      </el-table-column>
      <!-- <el-table-column label="备注" align="center" prop="remark" /> -->
      <el-table-column label="开始时间" align="center" prop="beginTime" width="155" />
      <el-table-column label="结束时间" align="center" prop="endTime" width="155" />
      <el-table-column label="发起单位" align="center" prop="initiateUnits" />
      <!-- <el-table-column label="联系人" align="center" prop="linkman" />
      <el-table-column label="联系电话" align="center" prop="telephone" /> -->
      <el-table-column label="操作" align="center" width="500" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button size="mini" type="text" icon="el-icon-edit" @click="handleUpdate(scope.row)"
            v-hasPermi="['questionnaire:questionnaire:edit']">修改</el-button>
          <el-button size="mini" type="text" icon="el-icon-edit" @click="openTopic(scope.row)"
            v-hasPermi="['questionnaire:questionnaire:edit']">指标管理</el-button>
          <!-- <el-button size="mini" type="text" icon="el-icon-edit" @click="openTopic(scope.row)"
            v-hasPermi="['questionnaire:questionnaire:edit']">权重分值</el-button> -->
          <el-button size="mini" type="text" icon="el-icon-edit"
            @click="$router.push(`/questionnaire/questionnaireStandardAnswer?id=${scope.row.id}`)"
            v-hasPermi="['questionnaire:questionnaire:edit']">指标权重</el-button>
          <el-button size="mini" type="text" icon="el-icon-edit" @click="$router.push(`/questionnaire/questionnaireUser?id=${scope.row.id}`)"
            v-hasPermi="['questionnaire:questionnaire:edit']">手工打分</el-button>
          <!-- <el-button size="mini" type="text" icon="el-icon-edit" @click="handleUpdate(scope.row)"
            v-hasPermi="['questionnaire:questionnaire:edit']">用户结果</el-button> -->
          <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)"
            v-hasPermi="['questionnaire:questionnaire:remove']">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
      @pagination="getList" />

    <!-- 添加或修改调查问卷主题对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="80%" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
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
        <el-form-item label="排序" prop="orderId">
          <el-input v-model="form.orderId" placeholder="请输入排序" />
        </el-form-item>
        <el-form-item label="状态" prop="state">
          <el-radio-group v-model="form.state">
            <el-radio v-for="dict in dict.type.questionnaire_state" :key="dict.value" :label="dict.value">{{ dict.label
            }}</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="form.remark" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="开始时间" prop="beginTime">
          <el-date-picker clearable v-model="form.beginTime" type="date" value-format="yyyy-MM-dd"
            placeholder="请选择开始时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="结束时间" prop="endTime">
          <el-date-picker clearable v-model="form.endTime" type="date" value-format="yyyy-MM-dd"
            placeholder="请选择结束时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="发起单位" prop="initiateUnits">
          <el-input v-model="form.initiateUnits" placeholder="请输入发起单位" />
        </el-form-item>
        <el-form-item label="联系人" prop="linkman">
          <el-input v-model="form.linkman" placeholder="请输入联系人" />
        </el-form-item>
        <el-form-item label="联系电话" prop="telephone">
          <el-input v-model="form.telephone" placeholder="请输入联系电话" />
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
import { listQuestionnaire, getQuestionnaire, delQuestionnaire, addQuestionnaire, updateQuestionnaire } from "@/api/questionnaire/questionnaire";

export default {
  name: "Questionnaire",
  dicts: ['questionnaire_type', 'questionnaire_scoring_type', 'questionnaire_state'],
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
      // 调查问卷主题表格数据
      questionnaireList: [],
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
        orderId: null,
        state: null,
        beginTime: null,
        endTime: null,
        linkman: null,
        telephone: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询调查问卷主题列表 */
    getList() {
      this.loading = true;
      this.queryParams.type=3;
      listQuestionnaire(this.queryParams).then(response => {
        this.questionnaireList = response.rows;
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
        createBy: null,
        createTime: null,
        updateBy: null,
        updateTime: null,
        orderId: null,
        state: '0',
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
      this.title = "添加调查问卷主题";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getQuestionnaire(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改调查问卷主题";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateQuestionnaire(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            // this.form.state=0;
            addQuestionnaire(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除调查问卷主题编号为"' + IDs + '"的数据项？').then(function () {
        return delQuestionnaire(IDs);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => { });
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('questionnaire/questionnaire/export', {
        ...this.queryParams
      }, `questionnaire_${new Date().getTime()}.xlsx`)
    },
    openTopic(row) {
       this.$router.push({
        path: '/a/questionnaire_topic/',
        query: { id: row.id }
      })

    },
  }
};
</script>
