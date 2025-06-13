<template>
  <el-dialog
    :visible.sync="showDialog"
    width="700px"
    class="custom-dialog"
    :close-on-click-modal="false"
    :show-close="false"
  >
    <!-- 标题 -->
    <div class="dialog-title">记录信息</div>

    <!-- 数据加载中 -->
    <div v-if="loading" class="loading-text">加载中...</div>

    <!-- 表格内容 -->
    <div v-else class="dialog-content">
      <table class="info-table">
        <tbody>
          <tr>
            <th class="fixed-width">名称</th>
            <td colspan="3" style="text-align: center;">{{ record.productName || '-' }}</td>
          </tr>
          <tr>
            <th class="fixed-width">类型</th>
            <td colspan="3" style="text-align: center;">{{ formatType(record.type) }}</td>
          </tr>
          <tr>
            <th class="fixed-width">主体类型</th>
            <td colspan="3" style="text-align: center;">{{ formatProduct(record.productType ) }}</td>
          </tr>
          <tr>
            <th class="fixed-width">姓名</th>
            <td>{{ record.contactName || '-' }}</td>
            <th class="fixed-width">联系电话</th>
            <td>{{ record.contactPhone || '-' }}</td>
          </tr>

          <tr>
            <th class="fixed-width">贷款金额</th>
            <td>{{ record.reqAmount + "万元"|| '-' }}</td>
            <th class="fixed-width">贷款期限</th>
            <td>{{ record.reqTerm + "个月" || '-' }}</td>
          </tr>

           <tr>
            <th class="fixed-width">贷款类型</th>
            <td>{{ record.reqType || '-' }}</td>
            <th class="fixed-width">贷款方式</th>
            <td>{{ formatMode(record.guarantyMode) }}</td>
          </tr>

          <tr>
            <th class="fixed-width">联系地址</th>
            <td colspan="3" style="text-align: center;">{{ record.applyAddr || '-' }}</td>
          </tr>
        
          <tr>
            <th class="fixed-width">处理状态</th>
            <td>{{ record.orderStatus || '-' }}</td>
            <th class="fixed-width">回复内容</th>
            <td>{{ record.responseContent || '-' }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- 底部按钮 -->
    <div slot="footer" class="dialog-footer">
      <el-button class="close-btn" @click="closeDialog">关闭</el-button>
    </div>
  </el-dialog>
</template>

<script>
import { companyLoanInfo } from "@/api/myselfService/getlist"; 
import Cookies from "js-cookie";
export default {
  props: {
    id: {
      type: String,
      default: null
    }
  },
  data() {
    return {
      showDialog: false,
      loading: false, 
      record: {},
    };
  },
  watch: {
    id(newId) {
      if (newId) {
        this.fetchData(newId); // 当 ID 变化时自动获取数据
      }
    }
  },
  methods: {
    formatType(type) {
      switch (type) {
        case 1:
          return "金融服务咨询";
        // 可以根据其他类型的值添加更多的case条件
        default:
          return "-";  // 如果没有匹配的类型，显示 "-"
      }
    },

    formatMode(mode){
        switch(mode){
            case 1:
                return "信用";
            case 2:
                return "抵押";
            default:
                return "-";
        }
    },

    formatProduct(type){
        switch(type){
            case 2:
                return "企业";
            default:
                return "-";
        }
    },


    async fetchData(id) {
      this.loading = true;
      try {
        
        const response = await companyLoanInfo(id); 
        // console.log(response)
        if (response.code == 200) {
          this.record = response.data; 
        } else {
          console.error("数据格式异常", response);
          this.record = {};
        }
      } catch (error) {
        console.error("获取数据失败", error);
        this.record = {};
      } finally {
        this.loading = false;
      }
    },
    openDialog(id) {
      this.showDialog = true;
      this.fetchData(id);
    },
    closeDialog() {
      this.showDialog = false;
    }
  },
};
</script>

<style scoped>
/* 自定义弹框样式 */
.custom-dialog {
  border-radius: 8px;
}

/* 标题样式 */
.dialog-title {
  font-size: 18px;
  font-weight: bold;
  text-align: center;
  margin-bottom: 15px;
  color: #333;
}

/* 表格样式 */
.info-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  color: #333;
}

.info-table th,
.info-table td {
  padding: 12px;
  border: 1px solid #eaeaea;
  text-align: center;
}
.fixed-width {
  width: 25%;
  background-color: #f8f8f8;
  font-weight: 500;
}

.info-table td[colspan="3"] {
  text-align: left;
}

/* 加载中提示 */
.loading-text {
  text-align: center;
  font-size: 16px;
  padding: 20px;
  color: #666;
}

/* 底部按钮 */
.dialog-footer {
  text-align: center;
  padding: 15px 0;
}

.close-btn {
  background-color: #007bff;
  color: white;
  border-radius: 5px;
  font-size: 16px;
  padding: 10px 20px;
  border: none;
  transition: background-color 0.3s ease;
}

.close-btn:hover {
  background-color: #0056b3;
}
</style>
