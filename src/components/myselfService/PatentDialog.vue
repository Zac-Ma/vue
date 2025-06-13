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
            <th class="fixed-width">专利名称</th>
            <td colspan="3" style="text-align: center;">{{ record.patentName || '-' }}</td>
          </tr>
          <tr>
            <th class="fixed-width">合作方式</th>
            <td>{{ record.cooperationType || '-' }}</td>
            <th class="fixed-width">申请企业</th>
            <td>{{ record.companyName || '-' }}</td>
          </tr>
          <tr>
            <th class="fixed-width">联系人</th>
            <td>{{ record.contactName || '-' }}</td>
            <th class="fixed-width">联系电话</th>
            <td>{{ record.contactPhone || '-' }}</td>
          </tr>
          <tr>
            <th class="fixed-width">合作内容</th>
            <td colspan="3" style="text-align: center;">{{ record.cooperationContent || '-' }}</td>
          </tr>
          <tr>
            <th class="fixed-width">合作报酬</th>
            <td colspan="3" style="text-align: center;">{{ record.cooperationReward || '-' }}</td>
          </tr>
          <tr>
            <th class="fixed-width">处理状态</th>
            <td>{{ record.status || '-' }}</td>
            <th class="fixed-width">回复内容</th>
            <td>{{ record.replyContent || '-' }}</td>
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
import { patentOperate,lawList } from "@/api/myselfService/getlist"; 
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
        // lawList()
        // .then((res)=>{
        //     console.log(res)
        // })
      }
    }
  },
  methods: {
    async fetchData(id) {
      this.loading = true;
      try {
        const params = {
            id : id,
            creditCode : Cookies.get('creditCode')
        }
        const response = await patentOperate(params); 
        console.log(response)
        if (response.code == 200) {
          this.record = response.rows[0]; 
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
