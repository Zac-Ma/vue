<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="应用名称" prop="appName">
        <el-input
          v-model="queryParams.appName"
          placeholder="请输入应用名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="组织机构" prop="organization">
        <el-input
          v-model="queryParams.organization"
          placeholder="请输入组织机构"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="创建时间" prop="createDate">
        <el-date-picker clearable
          v-model="queryParams.createDate"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择创建时间">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="修改时间" prop="updateDate">
        <el-date-picker clearable
          v-model="queryParams.updateDate"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择修改时间">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="是否支持移动端" prop="h5Flag">
        <el-input
          v-model="queryParams.h5Flag"
          placeholder="请输入是否支持移动端"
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
          v-hasPermi="['application:applicationMenu:add']"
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
          v-hasPermi="['application:applicationMenu:edit']"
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
          v-hasPermi="['application:applicationMenu:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['application:applicationMenu:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="applicationMenuList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="应用编码" align="center" prop="id" />
      <el-table-column label="应用名称" align="center" prop="appName" />
      <!-- <el-table-column label="PCURL" align="center" prop="appUrl" />
      <el-table-column label="移动URL" align="center" prop="appH5Url" />
      <el-table-column label="图标" align="center" prop="icon" />
      <el-table-column label="背景图片" align="center" prop="backgroundImg" /> -->
      <el-table-column label="是否支持移动端" align="center" prop="h5Flag" >
      <template slot-scope="scope">
        <dict-tag :options="dict.type.app_h5_flag" :value="scope.row.h5Flag"/>
      </template>
    </el-table-column>
      <el-table-column label="状态" align="center" prop="state">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_application_state" :value="scope.row.state"/>
        </template>
      </el-table-column>
      <el-table-column label="分类" align="center" prop="type" />
      <el-table-column label="排序" align="center" prop="orderId" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['application:applicationMenu:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['application:applicationMenu:remove']"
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

    <!-- 添加或修改应用管理对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="900px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="应用名称" prop="appName">
          <el-input v-model="form.appName" placeholder="请输入应用名称" />
        </el-form-item>
        <el-form-item label="PCURL" prop="appUrl">
          <el-input v-model="form.appUrl" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="移动URL" prop="appH5Url">
          <el-input v-model="form.appH5Url" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <!-- <el-form-item label="上级ID" prop="sumId">
          <el-input v-model="form.sumId" placeholder="请输入上级ID" />
        </el-form-item> -->

        <el-row>
          <el-col :span="24">
            <el-form-item label="上级应用" prop="sumId">
              <treeselect
                v-model="form.sumId"
                :options="menuOptions"
                :normalizer="normalizer"
                :show-count="true"
                placeholder="选择上级应用"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="组织机构" prop="organization">
          <el-input v-model="form.organization" placeholder="请输入组织机构" />
        </el-form-item>

       <!-- modify by huamf 20230416 图标和大图标放在同一行编辑 -->
        <el-row :gutter="20">
          <el-col :span="12"><div class="grid-content bg-purple">
            <el-form-item label="图标" prop="icon">
              <!-- <el-input v-model="form.icon" placeholder="请输入图标" /> -->
              <oss-image-upload v-model="form.icon" :limit="1"  placeholder="请选择文件"/>
            </el-form-item>
          </div></el-col>
          <el-col :span="12"><div class="grid-content bg-purple">
            <el-form-item label="大图标" prop="bigIcon">
              <!-- <el-input v-model="form.bigIcon" placeholder="请输入大图标" /> -->
              <oss-image-upload v-model="form.bigIcon" :limit="1"  placeholder="请选择文件"/>
            </el-form-item>
          </div></el-col>

        </el-row>

        <el-form-item label="背景图片" prop="backgroundImg">
          <!-- <el-input v-model="form.backgroundImg" placeholder="请输入背景图片" /> -->
          <oss-image-upload v-model="form.backgroundImg" :limit="1"  placeholder="请选择文件"/>
        </el-form-item>
        <!-- <el-form-item label="创建时间" prop="createDate">
          <el-date-picker clearable
            v-model="form.createDate"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择创建时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="修改时间" prop="updateDate">
          <el-date-picker clearable
            v-model="form.updateDate"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择修改时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="创建人" prop="createUserId">
          <el-input v-model="form.createUserId" placeholder="请输入创建人" />
        </el-form-item>
        <el-form-item label="修改人" prop="updateUserId">
          <el-input v-model="form.updateUserId" placeholder="请输入修改人" />
        </el-form-item> -->
        <!-- <el-form-item label="单击次数" prop="clickCount">
          <el-input v-model="form.clickCount" placeholder="请输入单击次数" />
        </el-form-item> -->
        <!-- <el-form-item label="是否支持移动端" prop="h5Flag">
          <el-input v-model="form.h5Flag" placeholder="请输入是否支持移动端" />
        </el-form-item> -->
        <el-form-item label="是否支持移动端" prop="h5Flag">
          <el-select v-model="form.h5Flag" placeholder="请选择是否支持">
            <el-option
              v-for="dict in dict.type.app_h5_flag"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="状态" prop="state">
          <el-select v-model="form.state" placeholder="请选择状态">
            <el-option
              v-for="dict in dict.type.app_application_state"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="分类" prop="type">
          <el-input v-model="form.type" placeholder="请输入分类" />
        </el-form-item>
        <el-form-item label="可用状态" prop="available">
          <el-input v-model="form.available" placeholder="请输入可用状态：0：不可用，1：可用" />
        </el-form-item>
        <el-form-item label="排序" prop="orderId">
          <el-input v-model="form.orderId" placeholder="请输入排序" />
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
import { listApplicationMenu, getApplicationMenu, delApplicationMenu, addApplicationMenu, updateApplicationMenu } from "@/api/application/applicationMenu";

// add by huamf 20230416 添加树型菜单选择，引入vue-treeselect
import Treeselect from "@riophae/vue-treeselect";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import IconSelect from "@/components/IconSelect";

export default {
  name: "ApplicationMenu",
  dicts: ['app_application_state','app_h5_flag'],
  components: { Treeselect, IconSelect },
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
      // 应用管理表格数据
      applicationMenuList: [],
      // 菜单树选项 add by huamf 20230416 编辑页面上级应用，改成下拉树型选择
      menuOptions: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        appName: null,
        appUrl: null,
        appH5Url: null,
        organization: null,
        createDate: null,
        updateDate: null,
        h5Flag: null,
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
    /** 查询应用管理列表 */
    getList() {
      this.loading = true;
      listApplicationMenu(this.queryParams).then(response => {
        this.applicationMenuList = response.rows;
        this.total = response.total;
        this.loading = false;
      });
    },
        /** 转换菜单数据结构 add by huamf 20230416 */
        normalizer(node) {
      if (node.children && !node.children.length) {
        delete node.children;
      }
      return {
        id: node.menuId,
        label: node.menuName,
        children: node.children
      };
    },
    /** 查询菜单下拉树结构  add by huamf 20230416  */
        getTreeselect() {
        listApplicationMenu().then(response => {
        this.menuOptions = [];
        const menu = { id: 0, menuName: '主类目', children: [] };
        menu.children = this.handleTree(response.data, "id");
        this.menuOptions.push(menu);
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
        ID: null,
        appName: null,
        appUrl: null,
        appH5Url: null,
        sumId: null,
        organization: null,
        icon: null,
        bigIcon: null,
        backgroundImg: null,
        createDate: null,
        updateDate: null,
        createUserId: null,
        updateUserId: null,
        clickCount: null,
        h5Flag: null,
        state: "0",
        type: null,
        available: null,
        orderId: null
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
      // this.ids = selection.map(item => item.ID)
      this.ids = selection.map(item => item.id)
      this.single = selection.length!==1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    // handleAdd() {
    //   this.reset();
    //   this.open = true;
    //   this.title = "添加应用管理";
    // },

    handleAdd(row) {
      this.reset();
      this.getTreeselect();
      if (row != null && row.id) {
        this.form.sumId = row.id;
      } else {
        this.form.sumId = 0;
      }
      this.open = true;
      this.title = "添加应用管理";
    },

    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const ID = row.id || this.ids
      getApplicationMenu(ID).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改应用管理";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateApplicationMenu(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addApplicationMenu(this.form).then(response => {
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
      // const IDs = row.ID || this.ids;
      const IDs = row.id || this.ids;
      this.$modal.confirm('是否确认删除应用管理编号为"' + IDs + '"的数据项？').then(function() {
        return delApplicationMenu(IDs);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('application/applicationMenu/export', {
        ...this.queryParams
      }, `applicationMenu_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
