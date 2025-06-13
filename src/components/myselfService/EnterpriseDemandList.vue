<template>
  <div class="enterprise-demand-list">
    <!-- 表格展示企业诉求数据 -->
    <el-table :data="demands" border style="width: 100%">
      <el-table-column label="创建时间" prop="createTime" />
      <el-table-column label="诉求类型" prop="requestType" />
      <el-table-column label="联系人" prop="contact" />
      <el-table-column label="联系电话" prop="hotline" />
      <el-table-column label="状态" prop="responseStatus" />
      <el-table-column label="操作">
        <template slot-scope="scope">
          <el-link @click="viewDetails(scope.row)" type="primary">查看</el-link>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <el-pagination
      background
      :current-page="currentPage"
      :page-size="pageSize"
      :total="totalItems"
      @current-change="handlePageChange"
      layout="prev, pager, next"
      class="pagination-right"
    />

    <RecordDetails
      :recordData="selectedRecord"
      v-model="dialogVisible"
    />
  </div>
</template>

<script>

import RecordDetails from '@/components/myselfService/RecordDetails.vue'
import {companyRequestInfo} from '@/api/myselfService/getlist'
export default {
    components:{
        RecordDetails
    },
  props: {
    currentPage: {
      type: Number,
      default: 1,
    },
    pageSize: {
      type: Number,
      default: 5,
    },
    totalItems: {
      type: Number,
      default: 0,
    },
    demands: {
      type: Array,
      default: () => [],
    },
  },
  data(){
    return{
        dialogVisible: false,  // 控制弹框显示与否
        selectedRecord: {},  // 用来存储选中的记录数据
    }
  },
  methods: {
    // 页码变化时，向父组件传递页码
    handlePageChange(page) {
      this.$emit("page-change", page); // 触发父组件的 page-change 事件
    },

    // 查看企业诉求详情
    viewDetails(row) {
        this.dialogVisible = true;
        companyRequestInfo(row.id)
        .then(res => {
            this.selectedRecord = res.data
        })
    },
  },
};
</script>

<style scoped>
.enterprise-demand-list {
  margin-top: 20px;
}

/* 分页样式 */
.pagination-right {
  text-align: right; /* 使分页控件居右 */
  margin-top: 20px;
}
</style>
