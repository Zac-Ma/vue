<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="词库名称" prop="word">
        <el-input
          v-model="queryParams.word"
          placeholder="请输入词库名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="语言种类" prop="language">
        <el-select v-model="queryParams.language" placeholder="请选择语言种类" clearable>
          <el-option
            v-for="dict in dict.type.app_language"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="词库分类" prop="wordType">
        <el-select v-model="queryParams.wordType" placeholder="请选择词库分类" clearable>
          <el-option
            v-for="dict in dict.type.app_word_type"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="词库属性" prop="wordAttr">
        <el-select v-model="queryParams.wordAttr" placeholder="请选择词库属性" clearable>
          <el-option
            v-for="dict in dict.type.app_word_attr"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="出现频率" prop="wordFre">
        <el-select v-model="queryParams.wordFre" placeholder="请选择出现频率" clearable>
          <el-option
            v-for="dict in dict.type.app_word_fre"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="出现次数" prop="wordNum">
        <el-input
          v-model="queryParams.wordNum"
          placeholder="请输入出现次数"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="分级" prop="grading">
        <el-select v-model="queryParams.grading" placeholder="请选择分级" clearable>
          <el-option
            v-for="dict in dict.type.app_grade"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="分类" prop="classification">
        <el-select v-model="queryParams.classification" placeholder="请选择分类" clearable>
          <el-option
            v-for="dict in dict.type.app_classification"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="是否脱敏" prop="flag">
        <el-input
          v-model="queryParams.flag"
          placeholder="请输入是否脱敏"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="标签" prop="wordLaber">
        <el-input
          v-model="queryParams.wordLaber"
          placeholder="请输入标签"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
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
          v-hasPermi="['dataAssets:WordBanks:add']"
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
          v-hasPermi="['dataAssets:WordBanks:edit']"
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
          v-hasPermi="['dataAssets:WordBanks:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['dataAssets:WordBanks:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="WordBanksList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="词库编号" align="center" prop="id" />
      <el-table-column label="词库名称" align="center" prop="word" />
      <el-table-column label="语言种类" align="center" prop="language">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_language" :value="scope.row.language"/>
        </template>
      </el-table-column>
      <el-table-column label="词库分类" align="center" prop="wordType">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_word_type" :value="scope.row.wordType"/>
        </template>
      </el-table-column>
      <el-table-column label="词库属性" align="center" prop="wordAttr">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_word_attr" :value="scope.row.wordAttr"/>
        </template>
      </el-table-column>
      <el-table-column label="出现频率" align="center" prop="wordFre">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_word_fre" :value="scope.row.wordFre"/>
        </template>
      </el-table-column>
      <el-table-column label="出现次数" align="center" prop="wordNum" />
      <el-table-column label="分级" align="center" prop="grading">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_grade" :value="scope.row.grading"/>
        </template>
      </el-table-column>
      <el-table-column label="分类" align="center" prop="classification">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_classification" :value="scope.row.classification"/>
        </template>
      </el-table-column>
      <el-table-column label="是否脱敏" align="center" prop="flag" />
      <el-table-column label="标签" align="center" prop="wordLaber" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['dataAssets:WordBanks:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['dataAssets:WordBanks:remove']"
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

    <!-- 添加或修改词库管理对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="800px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="词库名称" prop="word">
          <el-input v-model="form.word" placeholder="请输入词库名称" />
        </el-form-item>
        <el-form-item label="语言种类" prop="language">
          <el-select v-model="form.language" placeholder="请选择语言种类">
            <el-option
              v-for="dict in dict.type.app_language"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="词库分类" prop="wordType">
          <el-select v-model="form.wordType" placeholder="请选择词库分类">
            <el-option
              v-for="dict in dict.type.app_word_type"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="词库属性" prop="wordAttr">
          <el-select v-model="form.wordAttr" placeholder="请选择词库属性">
            <el-option
              v-for="dict in dict.type.app_word_attr"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="出现频率" prop="wordFre">
          <el-select v-model="form.wordFre" placeholder="请选择出现频率">
            <el-option
              v-for="dict in dict.type.app_word_fre"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="出现次数" prop="wordNum">
          <el-input v-model="form.wordNum" placeholder="请输入出现次数" />
        </el-form-item>
        <el-form-item label="分级" prop="grading">
          <el-select v-model="form.grading" placeholder="请选择分级">
            <el-option
              v-for="dict in dict.type.app_grade"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="分类" prop="classification">
          <el-select v-model="form.classification" placeholder="请选择分类">
            <el-option
              v-for="dict in dict.type.app_classification"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="是否脱敏" prop="flag">
          <el-input v-model="form.flag" placeholder="请输入是否脱敏" />
        </el-form-item>
        <el-form-item label="标签" prop="wordLaber">
          <el-input v-model="form.wordLaber" placeholder="请输入标签" />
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
import { listWordBanks, getWordBanks, delWordBanks, addWordBanks, updateWordBanks } from "@/api/dataAssets/WordBanks";

export default {
  name: "WordBanks",
  dicts: ['app_word_fre', 'app_word_type', 'app_grade', 'app_classification', 'app_word_attr', 'app_language'],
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
      // 词库管理表格数据
      WordBanksList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        word: null,
        language: null,
        wordType: null,
        wordAttr: null,
        wordFre: null,
        wordNum: null,
        grading: null,
        classification: null,
        flag: null,
        wordLaber: null
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        word: [
          { required: true, message: "词库名称不能为空", trigger: "blur" }
        ],
        language: [
          { required: true, message: "语言种类不能为空", trigger: "change" }
        ],
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询词库管理列表 */
    getList() {
      this.loading = true;
      listWordBanks(this.queryParams).then(response => {
        this.WordBanksList = response.rows;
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
        word: null,
        language: null,
        wordType: null,
        wordAttr: null,
        wordFre: null,
        wordNum: null,
        grading: null,
        classification: null,
        flag: null,
        wordLaber: null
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
      this.single = selection.length!==1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加词库管理";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getWordBanks(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改词库管理";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateWordBanks(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addWordBanks(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除词库管理编号为"' + IDs + '"的数据项？').then(function() {
        return delWordBanks(IDs);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('dataAssets/WordBanks/export', {
        ...this.queryParams
      }, `WordBanks_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
