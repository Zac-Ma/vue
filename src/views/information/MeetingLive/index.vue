<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="标题" prop="title">
        <el-input
          v-model="queryParams.title"
          placeholder="请输入标题"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="来源url地址" prop="url">
        <el-input
          v-model="queryParams.url"
          placeholder="请输入来源url地址"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="直播链接" prop="liveUrl">
        <el-input
          v-model="queryParams.liveUrl"
          placeholder="请输入直播链接"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="会议开始日期" prop="beginTime">
        <el-date-picker clearable
          v-model="queryParams.beginTime"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择会议开始日期">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="会议结束日期" prop="endTime">
        <el-date-picker clearable
          v-model="queryParams.endTime"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择会议结束日期">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="会议主办方" prop="organizer">
        <el-input
          v-model="queryParams.organizer"
          placeholder="请输入会议主办方"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="会议地址" prop="addr">
        <el-input
          v-model="queryParams.addr"
          placeholder="请输入会议地址"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="是否收费" prop="chargeRequired">
        <el-select v-model="queryParams.chargeRequired" placeholder="请选择是否收费" clearable>
          <el-option
            v-for="dict in dict.type.app_charge_required"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="是否直播" prop="live">
        <el-select v-model="queryParams.live" placeholder="请选择是否直播" clearable>
          <el-option
            v-for="dict in dict.type.app_live"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="点赞数量" prop="favorCount">
        <el-input
          v-model="queryParams.favorCount"
          placeholder="请输入点赞数量"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="评论数量" prop="commentCount">
        <el-input
          v-model="queryParams.commentCount"
          placeholder="请输入评论数量"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="新闻标签" prop="label">
        <el-input
          v-model="queryParams.label"
          placeholder="请输入新闻标签"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="点击量" prop="clickCount">
        <el-input
          v-model="queryParams.clickCount"
          placeholder="请输入点击量"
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
          v-hasPermi="['information:MeetingLive:add']"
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
          v-hasPermi="['information:MeetingLive:edit']"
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
          v-hasPermi="['information:MeetingLive:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['information:MeetingLive:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="MeetingLiveList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="id" align="center" prop="id" />
      <el-table-column label="标题" align="center" prop="title" />
      <!-- <el-table-column label="来源url地址" align="center" prop="url" /> -->
      <!-- <el-table-column label="直播链接" align="center" prop="liveUrl" /> -->
      <el-table-column label="会议开始日期" align="center" prop="beginTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.beginTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="会议结束日期" align="center" prop="endTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.endTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="会议主办方" align="center" prop="organizer" />
      <el-table-column label="会议地址" align="center" prop="addr" />
      <!-- <el-table-column label="是否收费" align="center" prop="chargeRequired">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_charge_required" :value="scope.row.chargeRequired"/>
        </template>
      </el-table-column> -->
      <!-- <el-table-column label="是否直播" align="center" prop="live">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.app_live" :value="scope.row.live"/>
        </template>
      </el-table-column> -->
      <el-table-column label="点赞数量" align="center" prop="favorCount" />
      <el-table-column label="评论数量" align="center" prop="commentCount" />
      <el-table-column label="新闻图片" align="center" prop="image" width="100">
        <template slot-scope="scope">
          <image-preview :src="scope.row.image" :width="50" :height="50"/>
        </template>
      </el-table-column>
      <!-- <el-table-column label="新闻标签" align="center" prop="label" /> -->
      <el-table-column label="点击量" align="center" prop="clickCount" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['information:MeetingLive:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['information:MeetingLive:remove']"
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

    <!-- 添加或修改会议信息对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="80%" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="标题" prop="title">
          <el-input v-model="form.title" placeholder="请输入标题" />
        </el-form-item>
        <el-form-item label="会议内容">
          <editor v-model="form.content" :min-height="192"/>
        </el-form-item>
        <el-form-item label="来源url地址" prop="url">
          <el-input v-model="form.url" placeholder="请输入来源url地址" />
        </el-form-item>
        <el-form-item label="线上视频地址" prop="liveUrl">
          <el-input v-model="form.liveUrl" placeholder="请输入直播链接" />
        </el-form-item>
        <el-form-item label="上传视频" prop="videoFilePath">
          <file-upload v-model="form.videoFilePath" />
        </el-form-item>
        <el-form-item label="会议开始日期" prop="beginTime">
          <el-date-picker clearable
            v-model="form.beginTime"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择会议开始日期">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="会议结束日期" prop="endTime">
          <el-date-picker clearable
            v-model="form.endTime"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择会议结束日期">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="会议主办方" prop="organizer">
          <el-input v-model="form.organizer" placeholder="请输入会议主办方" />
        </el-form-item>
        <el-form-item label="会议地址" prop="addr">
          <el-input v-model="form.addr" placeholder="请输入会议地址" />
        </el-form-item>
        <el-form-item label="是否收费" prop="chargeRequired">
          <el-select v-model="form.chargeRequired" placeholder="请选择是否收费">
            <el-option
              v-for="dict in dict.type.app_charge_required"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="是否直播" prop="live">
          <el-select v-model="form.live" placeholder="请选择是否直播">
            <el-option
              v-for="dict in dict.type.app_live"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
  
        <el-form-item label="直播分类" prop="liveType">
          <el-select v-model="form.liveType" placeholder="请选择直播分类">
            <el-option
              v-for="dict in dict.type.app_live_type"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>

        <el-form-item label="点赞数量" prop="favorCount">
          <el-input v-model="form.favorCount" placeholder="请输入点赞数量" />
        </el-form-item>
        <el-form-item label="评论数量" prop="commentCount">
          <el-input v-model="form.commentCount" placeholder="请输入评论数量" />
        </el-form-item>
        <el-form-item label="新闻图片" prop="image">
          <image-upload v-model="form.image"/>
        </el-form-item>
        <el-form-item label="新闻标签" prop="label">
          <el-input v-model="form.label" placeholder="请输入新闻标签" />
        </el-form-item>
        <el-form-item label="点击量" prop="clickCount">
          <el-input v-model="form.clickCount" placeholder="请输入点击量" />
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
import { listMeetingLive, getMeetingLive, delMeetingLive, addMeetingLive, updateMeetingLive } from "@/api/information/MeetingLive";

export default {
  name: "MeetingLive",
  dicts: ['app_charge_required', 'app_live','app_live_type'],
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
      // 会议信息表格数据
      MeetingLiveList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        title: null,
        url: null,
        liveUrl: null,
        beginTime: null,
        endTime: null,
        organizer: null,
        addr: null,
        chargeRequired: null,
        live: null,
        favorCount: null,
        commentCount: null,
        label: null,
        clickCount: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        title: [
          { required: true, message: "标题不能为空", trigger: "blur" }
        ],
        content: [
          { required: true, message: "会议内容不能为空", trigger: "blur" }
        ],
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询会议信息列表 */
    getList() {
      this.loading = true;
      listMeetingLive(this.queryParams).then(response => {
        this.MeetingLiveList = response.rows;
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
        url: null,
        liveUrl: null,
        beginTime: null,
        endTime: null,
        organizer: null,
        addr: null,
        chargeRequired: null,
        live: null,
        favorCount: null,
        commentCount: null,
        image: null,
        label: null,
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
      this.single = selection.length!==1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加会议信息";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getMeetingLive(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改会议信息";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateMeetingLive(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addMeetingLive(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除会议信息编号为"' + ids + '"的数据项？').then(function() {
        return delMeetingLive(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('information/MeetingLive/export', {
        ...this.queryParams
      }, `MeetingLive_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
