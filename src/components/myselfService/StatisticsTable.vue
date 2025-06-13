<template>
  <div>
    <!-- 表格内容 -->
    <el-table :data="tableData" border style="width: 100%">
      <el-table-column label="开始时间" prop="startTime"></el-table-column>
      <el-table-column label="统计周期" prop="fillFrequency"></el-table-column>
      <el-table-column label="填报项目" prop="dataFillName"></el-table-column>
      <el-table-column label="操作" align="center">
        <template slot-scope="scope">
          <el-button @click="handleUpload(scope.row)"  type="text" >上传报表</el-button>
          ｜
          <el-button @click="handleDownload(scope.row)"  type="text">下载模板</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <el-pagination
      background
      :page-size="pageSize"
      :total="totalItems"
      :current-page="currentPage"
      layout="prev, pager, next"
      @current-change="pageChange"
    ></el-pagination>

    <!-- 数据填报 -->
      <upload-dialog 
      @refreshList="refreshListMethod"
       ref="uploadDialog" />
  </div>
</template>

<script>
import Cookies from "js-cookie";
import { downloadTracker } from "@/api/myselfService/getlist";
import UploadDialog from "@/components/myselfService/UploadDialog.vue"
export default {
    components:{
        UploadDialog
    },
  props: {
    tableData: {
      type: Array,
      required: true
    },
    totalItems: {
      type: Number,
      required: true
    },
    currentPage: {
      type: Number,
      required: true
    },
    pageSize: {
      type: Number,
      required: true
    },
  },
  data() {
    return {
      
    };
  },
  methods: {
    // 上传报表
    handleUpload(row) {
     this.$refs.uploadDialog.openDialog(row)
    },
    // 下载模板
   handleDownload(row) {
    const templateDownload = {
    ...row, 
    createBy: Cookies.get('userName'),
    templateName: row.dataFillName, 
    templateId: row.dataFillId, 
  };

    delete templateDownload.dataFillName;
    delete templateDownload.dataFillId;

    downloadTracker(templateDownload)
    .then(res =>{
        if (res.code == 200){
          this.$message.success('下载成功');
        }
    })


  if (!row.attachmentUrl) {
    return;
  }
  const link = document.createElement('a');
  link.href = row.attachmentUrl;
  link.download = ''; 
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
},
    // 分页变化时触发事件
    pageChange(page) {
      this.$emit('page-change', page);
    },
    refreshListMethod(){
        this.$emit('refreshList');
    },
  },
};
</script>

<style scoped>
.el-table {
  margin-top: 20px;
}

.el-pagination {
  margin-top: 20px;
  text-align: right;
}
</style>
