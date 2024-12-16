<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="标题" prop="title">
        <el-input v-model="queryParams.title" placeholder="请输入标题" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="栏目" prop="classifyId">
        <el-input v-model="queryParams.classifyId" placeholder="请输入栏目" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="来源url地址" prop="url">
        <el-input v-model="queryParams.url" placeholder="请输入来源url地址" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="来源网站名称" prop="websiteName">
        <el-input v-model="queryParams.websiteName" placeholder="请输入来源网站名称" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="文章作者" prop="author">
        <el-input v-model="queryParams.author" placeholder="请输入文章作者" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="点赞数量" prop="favorCount">
        <el-input v-model="queryParams.favorCount" placeholder="请输入点赞数量" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="评论数量" prop="commentCount">
        <el-input v-model="queryParams.commentCount" placeholder="请输入评论数量" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="社会信用代码" prop="creditCode">
        <el-input v-model="queryParams.creditCode" placeholder="请输入社会信用代码" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="新闻标签" prop="label">
        <el-input v-model="queryParams.label" placeholder="请输入新闻标签" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="点击量" prop="clickCount">
        <el-input v-model="queryParams.clickCount" placeholder="请输入点击量" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="展示方式" prop="listTemplate">
        <el-input v-model="queryParams.listTemplate" placeholder="请输入展示方式" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="handleAdd"
          v-hasPermi="['information:News:add']">新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="success" plain icon="el-icon-edit" size="mini" :disabled="single" @click="handleUpdate"
          v-hasPermi="['information:News:edit']">修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="danger" plain icon="el-icon-delete" size="mini" :disabled="multiple" @click="handleDelete"
          v-hasPermi="['information:News:remove']">删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="warning" plain icon="el-icon-download" size="mini" @click="handleExport"
          v-hasPermi="['information:News:export']">导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="NewsList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="id" align="center" prop="id" />
      <el-table-column label="标题" align="center" prop="title" />
      <el-table-column label="栏目" align="center" prop="classifyId" />
      <el-table-column label="来源网站名称" align="center" prop="websiteName" />
      <el-table-column label="文章作者" align="center" prop="author" />
      <el-table-column label="新闻图片" align="center" prop="image" width="100">
        <template slot-scope="scope">
          <image-preview :src="scope.row.image" :width="50" :height="50" />
        </template>
      </el-table-column>
      <el-table-column label="新闻标签" align="center" prop="label" />
      <el-table-column label="展示方式" align="center" prop="listTemplate" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button size="mini" type="text" icon="el-icon-edit" @click="handleUpdate(scope.row)"
            v-hasPermi="['information:News:edit']">修改</el-button>
          <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)"
            v-hasPermi="['information:News:remove']">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
      @pagination="getList" />

    <!-- 添加或修改新闻信息对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="80%" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="标题" prop="title">
          <el-input v-model="form.title" placeholder="请输入标题" />
        </el-form-item>
        <el-form-item label="栏目" prop="classifyId">
          <el-input v-model="form.classifyId" placeholder="请输入栏目" />
        </el-form-item>
        <el-form-item label="新闻内容">
          <editor2 v-model="form.content" :min-height="192" />
        </el-form-item>
        <el-form-item label="来源url地址" prop="url">
          <el-input v-model="form.url" placeholder="请输入来源url地址" />
        </el-form-item>
        <el-form-item label="来源网站名称" prop="websiteName">
          <el-input v-model="form.websiteName" placeholder="请输入来源网站名称" />
        </el-form-item>
        <el-form-item label="文章作者" prop="author">
          <el-input v-model="form.author" placeholder="请输入文章作者" />
        </el-form-item>
        <el-form-item label="点赞数量" prop="favorCount">
          <el-input v-model="form.favorCount" placeholder="请输入点赞数量" />
        </el-form-item>
        <el-form-item label="评论数量" prop="commentCount">
          <el-input v-model="form.commentCount" placeholder="请输入评论数量" />
        </el-form-item>
        <el-form-item label="新闻图片" prop="image">
          <image-upload v-model="form.image" />
        </el-form-item>
        <el-form-item label="社会信用代码" prop="creditCode">
          <el-input v-model="form.creditCode" placeholder="请输入社会信用代码" />
        </el-form-item>
        <el-form-item label="新闻标签" prop="label">
          <el-input v-model="form.label" placeholder="请输入新闻标签" />
        </el-form-item>
        <el-form-item label="点击量" prop="clickCount">
          <el-input v-model="form.clickCount" placeholder="请输入点击量" />
        </el-form-item>
        <!-- <el-form-item label="展示方式" prop="listTemplate">
          <el-input v-model="form.listTemplate" placeholder="请输入展示方式" />
        </el-form-item> -->
        <el-form-item label="展示方式" prop="listTemplate">
          <el-radio-group v-model="form.listTemplate">
            <el-radio-button label="1">左文右图</el-radio-button>
            <el-radio-button label="2">左图右文</el-radio-button>
            <el-radio-button label="3">上文下大图</el-radio-button>
            <el-radio-button label="4">上文下多图</el-radio-button>
            <el-radio-button label="5">纯文</el-radio-button>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="样式展示:" style="width: 500px">
          <one v-if="form.listTemplate == 1" :data="form2" />
          <four v-if="form.listTemplate == 2" :data="form2" />
          <three v-if="form.listTemplate == 3" :data="form2" />
          <tow v-if="form.listTemplate == 4" :data="form2" />
          <five v-if="form.listTemplate == 5" :data="form2" />
        </el-form-item>
        <el-form-item label="排序位置" prop="orderId">
          <el-input v-model="form.orderId" placeholder="请输入排序位置" />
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
import { listNews, getNews, delNews, addNews, updateNews } from "@/api/information/News";
import one from "@/views/information/News/liststyle/one";
import Tow from "@/views/information/News/liststyle/tow";
import Three from "@/views/information/News/liststyle/three";
import Four from "@/views/information/News/liststyle/four";
import Five from "@/views/information/News/liststyle/five";

import editor2 from "@/components/Editor2";

export default {
  name: "News",
  components: { Five, Four, Three, Tow, one, editor2},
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
      // 新闻信息表格数据
      NewsList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        title: null,
        classifyId: null,
        content: null,
        url: null,
        websiteName: null,
        author: null,
        favorCount: null,
        commentCount: null,
        creditCode: null,
        label: null,
        clickCount: null,
        listTemplate: null,
      },
      // 表单参数
      form: {
      },
      form2: {
        themeName: null,
        author: null,
        commentCount: null,
        img:[]
      },
      // 表单校验
      rules: {
        title: [
          { required: true, message: "标题不能为空", trigger: "blur" }
        ],
        content: [
          { required: true, message: "新闻内容不能为空", trigger: "blur" }
        ],
      }
    };
  },
  watch: {
    form: {
      handler(newName, oldName) {
        this.form2.themeName=newName.title
        this.form2.author=newName.author
        this.form2.commentCount=newName.commentCount
        if(newName.image) this.form2.img=newName.image.split(',')
      },
      deep: true
    }
  },

  created() {
    this.getList();
  },
  methods: {
    /** 查询新闻信息列表 */
    getList() {
      this.loading = true;
      listNews(this.queryParams).then(response => {
        this.NewsList = response.rows;
        this.total = response.total;
        this.loading = false;
      });
    },
    // 取消按钮
    cancel() {
      this.open = false;
      this.reset();

      this.form2={}
    },
    // 表单重置
    reset() {
      this.form = {
        id: null,
        title: null,
        classifyId: null,
        content: null,
        url: null,
        websiteName: null,
        author: null,
        favorCount: null,
        commentCount: null,
        image: null,
        creditCode: null,
        label: null,
        clickCount: null,
        listTemplate: null,
        orderId: null,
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
      this.open = true;
      this.title = "添加新闻信息";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getNews(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改新闻信息";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateNews(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addNews(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除新闻信息编号为"' + ids + '"的数据项？').then(function () {
        return delNews(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => { });
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('information/News/export', {
        ...this.queryParams
      }, `News_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
