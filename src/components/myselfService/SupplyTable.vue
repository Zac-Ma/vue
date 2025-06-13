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
      <el-table-column label="类型" prop="type"></el-table-column>
      <el-table-column label="标题名称" prop="title">
        <template slot-scope="scope">
          <a
            href="javascript:void(0)"
            class="link"
            @click="viewDetails(scope.row)"
          >
            {{ scope.row.title }}
          </a>
        </template>
      </el-table-column>
      <el-table-column label="联系人" prop="contact"></el-table-column>
      <el-table-column label="联系电话" prop="hotline"></el-table-column>
      <el-table-column label="价格" prop="price">
        <template slot-scope="scope">
            {{ scope.row.price }} 万元
        </template>
      </el-table-column>

      <el-table-column label="留言" prop="total">
        <template slot-scope="scope">
          <a
            href="javascript:void(0)"
            class="link"
            @click="viewDetails(scope.row)"
          >
            {{ scope.row.total }}
          </a>
        </template>
      </el-table-column>
       
     
      <el-table-column label="操作" width="130px">
        <template slot-scope="scope">
          <a href="javascript:void(0)" @click="editRow(scope.row)" 
          style="color: #409EFF; text-decoration: none; font-weight: bold;">修改</a>
          <span> | </span>

          <template  v-if="scope.row.status === '上架'">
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

     <message-dialog 
     :messages="messages" 
     :visible="dialogVisible" 
     @close="closeDialog" />
  </div>
</template>

<script>
import MessageDialog from "@/components/myselfService/MessageDialog.vue"
import {comments}from "@/api/myselfService/getlist";
export default {
  name: "ConsultationTable",
  components:{
    MessageDialog
  },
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
    loading: {
      type: Boolean,
      required: true, // 确保父组件传递了 loading 状态
    },
  },
  data() {
    return {
      currentPage: 1, // 当前页
      dialogVisible: false,
      messages: []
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
    this.dialogVisible = true;
    comments(row.id)
    .then(res =>{
      this.messages = res.rows.map(message =>{
        return{
          name: message.createBy,
          phone: message.hotline,
          message: message.commentContent,
          date: message.createTime
        }
      })
    })
    },

    // 关闭弹框
    closeDialog() {
      this.dialogVisible = false;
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
      this.$emit("outList", row);
    },
    publishRow(row) {
      this.$emit("inblist", row);
    },
    // 删除
    deleteRow(row) {
      this.$emit("deleteList", row);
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
