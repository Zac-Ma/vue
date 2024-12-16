<template>
  <div class="app-container">
    <!-- <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="调查问卷ID" prop="questionnaireId">
        <el-input
          v-model="queryParams.questionnaireId"
          placeholder="请输入调查问卷ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="题目类型" prop="topicType">
        <el-select v-model="queryParams.topicType" placeholder="请选择题目类型：单选、多选、填空、打分" clearable>
          <el-option
            v-for="dict in dict.type.questionnaire_option_type"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="上级问题" prop="sumTopicId">
        <el-input
          v-model="queryParams.sumTopicId"
          placeholder="请输入上级问题，应用于问题分组"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="排序" prop="orderId">
        <el-input
          v-model="queryParams.orderId"
          placeholder="请输入排序"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item>
	    <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form> -->

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="handleAdd"
          v-hasPermi="['questionnaire:questionnaire_topic:add']">新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="info" plain icon="el-icon-sort" size="mini" @click="toggleExpandAll">展开/折叠</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="info" plain icon="el-icon-sort" size="mini" @click="queryPrevPage">上一页</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="info" plain icon="el-icon-sort" size="mini" @click="queryNextPage">下一页</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="info" plain icon="el-icon-sort" size="mini" @click="queryNextPage">到第一页</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="info" plain icon="el-icon-sort" size="mini" @click="queryNextPage">最后一页</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getUnionList"></right-toolbar>
    </el-row>

    <el-table v-if="refreshTable" v-loading="loading" :data="questionnaire_topicList" row-key="id"
      :default-expand-all="isExpandAll" :tree-props="{ children: 'children', hasChildren: 'hasChildren' }">
      <!-- <el-table-column label="调查问卷ID" prop="questionnaireId" /> -->
      <el-table-column label="问卷标题/选项" align="left" prop="topicContent" width="600" :show-overflow-tooltip="true">


        <span slot-scope="scope" v-if="scope.row.topicType == 61">
          <!-- <el-radio-group v-model="radio">  -->
          <el-radio v-model="radio" :label="scope.row.id">{{ scope.row.topicContent }}</el-radio>
          <!-- </el-radio-group> -->
        </span>
        <span slot-scope="scope" v-else-if="scope.row.topicType == 62">
          <!-- <el-checkbox-group v-model="checkList"> -->
          <el-checkbox :label="scope.row.id">{{ scope.row.topicContent }}</el-checkbox>
          <!-- </el-checkbox-group> -->
        </span>


        <span slot-scope="scope" v-else>
          {{ scope.row.topicContent }}
        </span>




      </el-table-column>
      <!-- <el-table-column label="topicType" align="center" prop="topicType" /> -->

      <el-table-column label="题目/选项" align="center" prop="topicType">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.questionnaire_option_type" :value="scope.row.topicType" />
        </template>
      </el-table-column>
      <!-- <el-table-column label="上级问题" align="center" prop="sumTopicId" /> -->
      <el-table-column label="排序" align="center" prop="orderId" />
      <!-- <el-table-column label="备注" align="center" prop="remark" /> -->
      <el-table-column label="操作" align="center" width="400" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button size="mini" type="text" icon="el-icon-edit" @click="handleUpdate(scope.row)"
            v-hasPermi="['questionnaire:questionnaire_topic:edit']">修改</el-button>
          <el-button size="mini" type="text" icon="el-icon-plus" @click="handleAdd(scope.row)"
            :disabled="(scope.row.topicType === '1' || scope.row.topicType === '2' || scope.row.topicType === '5') ? false : true"
            v-hasPermi="['questionnaire:questionnaire_topic:add']">新增</el-button>
          <el-button size="mini" type="text" icon="el-icon-top" @click="handleAdd(scope.row)"
            v-hasPermi="['questionnaire:questionnaire_topic:add']">上移</el-button>
          <el-button size="mini" type="text" icon="el-icon-bottom" @click="handleAdd(scope.row)"
            v-hasPermi="['questionnaire:questionnaire_topic:add']">下移</el-button>
          <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)"
            v-hasPermi="['questionnaire:questionnaire_topic:remove']">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 添加或修改调查问卷题目对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="80%" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="120px">
        <!-- <el-form-item label="调查问卷ID" prop="questionnaireId">
          <el-input v-model="form.questionnaireId" placeholder="请输入调查问卷ID" />
        </el-form-item> -->
        <!-- <el-form-item label="问卷标题">
          <editor v-model="form.topicContent" :min-height="192"/>
        </el-form-item> -->
        <el-form-item label="问卷标题(必填*)" prop="topicContent">
          <el-input v-model="form.topicContent" type="textarea" placeholder="请输入问卷标题" />
        </el-form-item>
        <el-form-item label="题目类型" prop="topicType">
          <el-select v-model="form.topicType" placeholder="请选择题目类型：单选、多选、单行文本、多行文本、分组">
            <el-option v-for="dict in dict.type.questionnaire_option_type" :key="dict.value" :label="dict.label"
              :value="dict.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="上级问题" prop="sumTopicId">
          <treeselect v-model="form.sumTopicId" :options="questionnaire_topicOptions" :normalizer="normalizer"
            placeholder="请选择上级问题，应用于问题分组" />
        </el-form-item>
        <el-form-item label="排序" prop="orderId">
          <el-input v-model="form.orderId" placeholder="请输入排序" />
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

    <!-- 添加或修改问卷调查题目选项对话框 -->
    <el-dialog :title="title" :visible.sync="openOption" width="80%" append-to-body>
      <el-form ref="formOption" :model="form" :rules="rules" label-width="150px">
        <!-- <el-form-item label="调查问卷ID" prop="questionnaireId">
          <el-input v-model="formOption.questionnaireId" placeholder="请输入调查问卷ID" />
        </el-form-item>
        <el-form-item label="调查问卷题目ID" prop="topicId">
          <el-input v-model="formOption.topicId" placeholder="请输入调查问卷题目ID" />
        </el-form-item> -->
        <!-- <el-form-item label="调查问题题目选项">
          <editor v-model="formOption.optionContent" :min-height="192"/>
        </el-form-item> -->
        <el-form-item label="题目选项(必填*)" prop="optionContent">
          <el-input v-model="formOption.optionContent" type="textarea" placeholder="请输入题目选项" />
        </el-form-item>
        <el-form-item label="排序（建议填写）" prop="orderId">
          <el-input v-model="formOption.orderId" placeholder="请输入排序" />
        </el-form-item>
        <el-form-item label="备注（可不填）" prop="remark">
          <el-input v-model="formOption.remark" type="textarea" placeholder="请输入内容" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitFormOption">确 定</el-button>
        <el-button @click="cancelOption">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { listQuestionnaire_topic, getQuestionnaire_topic, delQuestionnaire_topic, addQuestionnaire_topic, updateQuestionnaire_topic, listQuestionnaireTopicUnionOption, listQuestionnaireTopicUnionOptionPage, listQuestionnaireTopicUnionOptionAPage } from "@/api/questionnaire/questionnaire_topic";
import Treeselect from "@riophae/vue-treeselect";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import { listQuestionnaireTopicOption, getQuestionnaireTopicOption, delQuestionnaireTopicOption, addQuestionnaireTopicOption, updateQuestionnaireTopicOption } from "@/api/questionnaire/questionnaireTopicOption";

export default {
  name: "questionnaireTopicSystem",
  dicts: ['questionnaire_option_type'],
  components: {
    Treeselect
  },
  data() {
    return {
      // 遮罩层
      loading: true,
      // 显示搜索条件
      showSearch: true,
      // 调查问卷题目表格数据
      questionnaire_topicList: [],
      // 调查问卷题目树选项
      questionnaire_topicOptions: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 是否显示弹出层-题目选项
      openOption: false,
      // 是否展开，默认全部展开
      isExpandAll: true,
      // 重新渲染表格状态
      refreshTable: true,
      topicId: null,
      //当前加载行的topicType缓存
      nowTopicType: null,
      // 查询参数
      queryParams: {
        questionnaireId: null,
        topicContent: null,
        optionContent: null,
        topicType: null,
        sumTopicId: null,
        orderId: null,
        pageNum: 1,
        pageSize: 1000,
        pageNumNew: 1,
      },
      // 表单参数
      form: {},
      // 表单参数
      formOption: {},
      // 表单校验
      rules: {
      },
      radio: '1'

    };
  },
  created() {//questionnaireId不会刷新
    this.queryParams.questionnaireId = this.$route.query && this.$route.query.qID;
    this.form.questionnaireId = this.$route.query && this.$route.query.qID;
    this.getUnionList();
  },
  activated() { //activated by 20230827,不然从问卷到题库，questionnaireId不会刷新
    this.queryParams.questionnaireId = this.$route.query && this.$route.query.qID;
    this.form.questionnaireId = this.$route.query && this.$route.query.qID;
    this.getUnionList();
  },
  methods: {
    /** 查询调查问卷题目列表 */
    getList() {
      this.loading = true;
      listQuestionnaire_topic(this.queryParams).then(response => {
        this.questionnaire_topicList = this.handleTree(response.data, "id", "sumTopicId");
        this.loading = false;
      });
    },
    /** 查询调查问卷题目和问题选项合并结果列表 */
    getUnionList() {
      this.loading = true;
      // this.queryParams.pageNum=1;
      // this.queryParams.pageSize=10;
      listQuestionnaireTopicUnionOption(this.queryParams).then(response => {
        // listQuestionnaireTopicUnionOptionPage(this.queryParams).then(response => {
        // listQuestionnaireTopicUnionOptionAPage(this.queryParams).then(response => {
        // this.questionnaireList = response.rows;
        this.questionnaire_topicList = this.handleTree(response.data, "id", "sumTopicId");
        this.loading = false;
      });
    },

    /** 查询调查问卷主题列表 */
    getListPt() {
      this.loading = true;
      listQuestionnaireTopicUnionOption(this.queryParams).then(response => {
        this.questionnaireList = response.rows;
        this.total = response.total;
        this.loading = false;
      });
    },

    /** 转换调查问卷题目数据结构 */
    normalizer(node) {
      if (node.children && !node.children.length) {
        delete node.children;
      }
      return {
        id: node.id,
        label: node.topicContent,
        children: node.children
      };
    },
    /** 查询调查问卷题目下拉树结构 */
    getTreeselect() {
      // listQuestionnaire_topic().then(response => {
      listQuestionnaire_topic(this.queryParams).then(response => {
        this.questionnaire_topicOptions = [];
        const data = { id: 0, topicContent: '顶级节点', children: [] };
        data.children = this.handleTree(response.data, "id", "sumTopicId");
        this.questionnaire_topicOptions.push(data);
      });
    },
    /** 查询调查问卷题目下拉树结构 */
    getTreeselectTopicUnionOption() {
      // listQuestionnaire_topic().then(response => {
      listQuestionnaireTopicUnionOption(this.queryParams).then(response => {
        this.questionnaire_topicOptions = [];
        const data = { id: 0, topicContent: '顶级节点', children: [] };
        data.children = this.handleTree(response.data, "id", "sumTopicId");
        this.questionnaire_topicOptions.push(data);
      });
    },
    // 取消按钮
    cancel() {
      this.open = false;
      this.reset();
    },

    // 取消按钮-题目选项
    cancelOption() {
      this.openOption = false;
      this.resetFormOption();
    },
    // 表单重置--题目表单
    reset() {

      this.form = {
        id: null,
        questionnaireId: this.queryParams.questionnaireId,
        topicContent: null,
        topicType: null,
        sumTopicId: null,
        createBy: null,
        createTime: null,
        updateBy: null,
        updateTime: null,
        orderId: null,
        remark: null
      };
      this.resetForm("form");
    },

    // 表单重置-题目选项表单
    resetFormOption() {
      this.formOption = {
        id: null,
        questionnaireId: this.queryParams.questionnaireId,
        topicId: this.topicId,
        optionContent: null,
        createBy: null,
        createTime: null,
        updateBy: null,
        updateTime: null,
        remark: null,
        orderId: null
      };
      this.resetForm("formOption");
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.getUnionList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.handleQuery();
    },
    /** 新增按钮操作 */
    handleAdd(row) {
      if (row.topicType == 5 || row.topicType == null) {
        this.reset();
        // this.getTreeselect();
        this.getTreeselectTopicUnionOption();
        if (row != null && row.id) {
          this.form.sumTopicId = row.id;
        } else {
          this.form.sumTopicId = 0;
        }
        this.open = true;
        this.title = "添加调查问卷题目";
      }
      else if (row.topicType == 1 || row.topicType == 2 || row.topicType == 3 || row.topicType == 4) {
        // alert('1');

        this.topicId = row.id;
        // alert(this.topicId)
        this.resetFormOption();
        // this.getTreeselect();
        // if (row != null && row.id) {
        //   this.form.sumTopicId = row.id;
        // } else {
        //   this.form.sumTopicId = 0;
        // }
        this.openOption = true;
        this.title = "添加调查问卷题目选项";
      }
      // else{
      //   alert('当前选择的是问题，不可以新增！')
      // }
    },
    /** 展开/折叠操作 */
    toggleExpandAll() {
      this.refreshTable = false;
      this.isExpandAll = !this.isExpandAll;
      this.$nextTick(() => {
        this.refreshTable = true;
      });
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      if (row.topicType == 1 || row.topicType == 2 || row.topicType == 3 || row.topicType == 4 || row.topicType == 5) {
        this.reset();
        // this.getTreeselect();
        this.getTreeselectTopicUnionOption();
        if (row != null) {
          this.form.sumTopicId = row.id;
        }
        getQuestionnaire_topic(row.id).then(response => {
          this.form = response.data;
          this.open = true;
          this.title = "修改调查问卷题目";
        });
      }
      else if (row.topicType == 6) {
        // alert('1');

        // this.topicId=row.id;
        // alert(this.topicId)
        this.resetFormOption();
        // this.getTreeselect();
        // if (row != null && row.id) {
        //   this.form.sumTopicId = row.id;
        // } else {
        //   this.form.sumTopicId = 0;
        // }
        // const id = row.id || this.ids
        const id = row.id - 90000000000000 //为了避免选项id和题目id数值重复，要减去90000000000000，还原成数据库里的topic_option_id
        getQuestionnaireTopicOption(id).then(response => {
          this.formOption = response.data;
          this.openOption = true;
          this.title = "修改调查问卷题目选项";
        });

      }
      // else{
      //   alert('当前选择的是问题，不可以修改！')
      // }
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateQuestionnaire_topic(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getUnionList();
            });
          } else {
            addQuestionnaire_topic(this.form).then(response => {
              this.$modal.msgSuccess("新增成功");
              this.open = false;
              this.getUnionList();
            });
          }
        }
      });
    },
    /** 提交按钮-题目选项 */
    submitFormOption() {
      this.$refs["formOption"].validate(valid => {
        if (valid) {
          if (this.formOption.id != null) {
            updateQuestionnaireTopicOption(this.formOption).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.openOption = false;
              this.getUnionList();
            });
          } else {
            addQuestionnaireTopicOption(this.formOption).then(response => {
              this.$modal.msgSuccess("新增成功");
              this.openOption = false;
              this.getUnionList();
            });
          }
        }
      });
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      this.$modal.confirm('是否确认删除调查问卷题目编号为"' + row.id + '"的数据项？').then(function () {
        return delQuestionnaire_topic(row.id);
      }).then(() => {
        this.getUnionList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => { });
    },
    queryNextPage() {
      this.queryParams.pageNum++;
      this.getUnionList();
    },
    queryPrevPage() {
      this.queryParams.pageNum--;
      this.getUnionList();
    }
  }
};
</script>
