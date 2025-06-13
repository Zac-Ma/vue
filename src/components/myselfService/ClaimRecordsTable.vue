<template>
  <div>
    <!-- 表格部分 -->
    <el-table
      :data="tableData"
      style="width: 100%; border: 1px solid #dcdfe6;"
      v-loading="loading"
      border
    >
      <el-table-column label="创建时间" prop="createTime"></el-table-column>
      <el-table-column label="政策名称" prop="name">
        <template slot-scope="scope">
          <a href="javascript:void(0)" @click="viewPatentDetails(scope.row)" class="link">
            {{ scope.row.name }}
          </a>
        </template>
      </el-table-column>
       <el-table-column label="主体名称" prop="companyName"></el-table-column>
       <el-table-column label="兑付金额" prop="redemptionAmount"></el-table-column>
       <el-table-column label="操作人" prop="createBy"></el-table-column>
       <el-table-column label="审批状态" prop="state">
            <template slot-scope="scope">
                {{ formatState(scope.row.state) }}
            </template>
       </el-table-column>
      <el-table-column label="操作">
        <template slot-scope="scope">
          <a href="javascript:void(0)" @click="viewDetails(scope.row)" class="link">查看</a>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页部分 -->
    <el-pagination
      background
      layout="prev, pager, next"
      :total="totalDataCount"
      :current-page="currentPage"
      :page-size="pageSize"
      @current-change="PageChange"
      style="margin-top: 20px; text-align: right;"
    />
  </div>
</template>

<script>
export default {
  name: "PatentTable",
  props: {
    tableData: {
      type: Array,
      required: true,
    },
    totalDataCount: {
      type: Number,
      required: true,
    },
    currentPage: {
      type: Number,
      required: true,
    },
    pageSize: {
      type: Number,
      required: true,
    },
    loading: {
      type: Boolean,
      required: true, // 确保父组件传递了 loading 状态
    },
  },
  computed: {
    // 当前页数据
    currentPageData() {
      const startIndex = (this.currentPage - 1) * this.pageSize;
      const endIndex = this.currentPage * this.pageSize;
      return this.patentData.slice(startIndex, endIndex);
    },
  },
  methods: {
    formatState(state) {
      const stateMap = {
        '-1': '草稿',      
        '0': '提交审批',  
        '1': '审批通过',   
        '2': '审批未通过', 
        '3': '已兑付'      
      };
      return stateMap[state] || '未知状态'; 
    },
    PageChange(page) {
      this.currentPage = page;
      this.$emit("pageChange", page); // 通知父组件当前页变化
    },
    viewPatentDetails(row) {
      this.$emit("viewClaim", row); // 通知父组件查看专利详情
    },
    viewDetails(row) {
      this.$emit("viewDetails", row); // 通知父组件查看详情
    },
  },
    
  
};
</script>

<style scoped>
.el-table {
  margin-top: 20px;
  border: 1px solid #dcdfe6; /* 表格边框 */
}

.el-pagination {
  text-align: right; /* 分页居右 */
}

.link {
  color: #409EFF; /* 蓝色文字 */
  text-decoration: none; /* 移除下划线 */
}

.link:hover {
  text-decoration: underline; /* 鼠标悬停显示下划线 */
}
</style>
