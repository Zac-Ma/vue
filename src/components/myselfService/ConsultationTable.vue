<template>
  <div>
    <!-- 表格 -->
    <el-table
      :data="data"
      style="width: 100%;"
      border
      v-loading="loading"
    >
      <el-table-column label="创建时间" prop="createTime"></el-table-column>
      <el-table-column label="需求难题" prop="demand">
        <template slot-scope="scope">
          <a
            href="javascript:void(0)"
            class="link"
            @click="viewDetails(scope.row)"
          >
            {{ scope.row.demand }}
          </a>
        </template>
      </el-table-column>
      <el-table-column label="悬赏金额" prop="reward"></el-table-column>
      <el-table-column label="操作人" prop="operator"></el-table-column>
      <el-table-column label="对接咨询" prop="consultationCount">
        <template slot-scope="scope">
          <a
            href="javascript:void(0)"
            class="link"
            @click="viewConsultations(scope.row)"
          >
            {{ scope.row.consultationCount }}
          </a>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="130px">
        <template slot-scope="scope">
          <a href="javascript:void(0)" @click="editRow(scope.row)" 
          style="color: #409EFF; text-decoration: none; font-weight: bold;">修改</a>
          <span> | </span>
          <template  v-if="scope.row.statusX === '上架'">
            <a href="javascript:void(0)" @click="unpublishRow(scope.row)" 
            style="color: #409EFF; text-decoration: none; font-weight: bold;">下架</a>
          </template>

           <template v-else>
            <a href="javascript:void(0)" @click="publishRow(scope.row)" 
            style="color: #409EFF; text-decoration: none; font-weight: bold;">上架</a>
          </template>
          <span> | </span>
          <a
            href="javascript:void(0)"
            class="delete-link"
            @click="deleteRow(scope.row)"
          >
            删除
          </a>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <el-pagination
      style="margin-top: 20px; text-align: right;"
      background
      layout="prev, pager, next"
      :total="totalDataCount"
      :current-page="currentPage"
      :page-size="pageSize"
      @current-change="handlePageChange"
    />
  </div>
</template>

<script>
export default {
  name: "ConsultationTable",
  props: {
    data: {
      type: Array,
      required: true,
    },
    totalDataCount: {
      type: Number,
      required: true,
    },
    pageSize: {
      type: Number,
      default: 5, // 每页显示的条数
    },
  },
  data() {
    return {
      currentPage: 1, // 当前页
      loading: false, // 加载状态
    };
  },
  computed: {
    // 当前页的数据
    currentPageData() {
      const startIndex = (this.currentPage - 1) * this.pageSize;
      const endIndex = this.currentPage * this.pageSize;
      return this.data.slice(startIndex, endIndex);
    },
  },
  methods: {
    // 分页切换处理
    handlePageChange(page) {
      this.currentPage = page;
      this.$emit("pageChange", page); // 通知父组件分页变化
    },
    // 查看需求详情
    viewDetails(row) {
      this.$emit("viewDetails", row);
    },
    // 查看对接咨询详情
    viewConsultations(row) {
      this.$emit("viewConsultations", row);
    },
    // 修改
    editRow(row) {
      this.$emit("editRow", row);
    },
    // 下架
    unpublishRow(row) {
      this.$emit("unpublishRow", row);
    },
    publishRow(row) {
      this.$emit("publishRow", row);
    },
    // 删除
    deleteRow(row) {
      this.$emit("deleteRow", row);
    },
  },
};
</script>

<style scoped>
.link {
  color: #409eff;
  text-decoration: none;
}
.link:hover {
  text-decoration: underline;
}
.delete-link {
  color: red;
}
.delete-link:hover {
  text-decoration: underline;
}
</style>
