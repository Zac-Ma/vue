<template>
  <div class="file-table">
    <el-table
      :data="files"
      border
      style="width: 100%"
      header-row-class-name="table-header"
      row-class-name="table-row"
    >
      <!-- 序号列 -->
      <el-table-column
        :label="columnLabels.index || '序号'" 
        type="index"
        width="80"
        align="center"
      ></el-table-column>

      <!-- 产品资料列 -->
      <el-table-column
        :label="columnLabels.name || '产品资料'" 
        prop="name"
        align="center"
      ></el-table-column>

      <!-- 操作列 -->
      <el-table-column 
        :label="columnLabels.action || '操作'" 
        width="120" 
        align="center"
      >
        <template #default="scope">
          <el-link
            type="primary"
            @click="downloadFile(scope.row, 'preview')"
          >
            下载
          </el-link>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script>

export default {
  name: "FileTable",
  props: {
    files: {
      type: Array,
      required: true, // 文件数据列表
    },
    // 父组件传递的列头配置
    columnLabels: {
      type: Object,
      default: () => ({
        index: '序号',
        name: '产品资料',
        action: '操作',
      }), // 如果父组件没有传递该值，则使用默认的列头
    },
  },
  methods: {

        downloadFile(file, mode = 'preview') {
        if (!file.url) {
          this.$message.warning('文件地址无效');
          return;
        }

        if (mode === 'preview') {
          window.open(file.url, '_blank');
        } else if (mode === 'download') {
          const link = document.createElement("a");
          link.href = file.url;
          link.download = file.name || 'download';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }
      }

    
  },

};
</script>

<style scoped>
.file-table {
  margin: 20px auto;
  max-width: 1000px;
}

/* 表格头部样式 */
.table-header {
  background-color: #f5f7fa;
  color: #333;
  font-weight: bold;
}

/* 表格行样式 */
.table-row:hover {
  background-color: #f9f9f9; /* 鼠标悬停时背景色 */
}
</style>
