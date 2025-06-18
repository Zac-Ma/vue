<template>
  <div class="policy-page" v-loading="loading">
    <MyHeader/>
    <el-container>
      <el-main>
        <div class="main">
          <!-- Title -->
          <div class="title">{{ policyInfo.name }}</div>
          <p class="subtitle">牵头部门: {{policyInfo.leading }} | 有效期: {{ policyInfo.indate }}</p>

          <!-- Section: 支持对象 -->
          <div class="section">
            <h3><span class="bullet">■</span> 扶持对象</h3>
            <p>{{ selectDictLabel(dict.type.app_support, policyInfo.support) }}</p>
          </div>

          <!-- Section: 政策内容 -->
          <div class="section">
            <h3><span class="bullet">■</span> 政策内容</h3>
            <div v-html="policyInfo.content" class="content"></div>
          </div>

          <!-- Section: 政策细则 -->
          <div class="section">
            <h3><span class="bullet">■</span> 政策细则</h3>
            <div v-html="policyInfo.detail" class="content"></div>
          </div>

          <!-- Section: 申报条件 -->
          <div class="section">
            <h3><span class="bullet">■</span> 申报条件</h3>
            <div v-html="policyInfo.condition" class="content"></div>
          </div>

          <!-- Section: 附件 -->
          <div class="section" v-if="policyInfo.files && policyInfo.files.length > 0">
            <h3><span class="bullet">■</span> 政策附件</h3>
            <el-table :data="policyInfo.files" style="width: 100%">
              <el-table-column prop="index" label="序号" width="50" />
              <el-table-column prop="name" label="上传附件" />
              <el-table-column label="操作" width="100">
                <template #default="scope">
                  <el-button type="link" @click="downloadFile(scope.row.url)">下载</el-button>
                </template>
              </el-table-column>
            </el-table>
          </div>

          <!-- Section: 政策原件 -->
          <div class="section">
            <h3><span class="bullet">■</span> 申报条件</h3>
            <el-table :data="fileList" border style="width: 100%;">
              <el-table-column prop="index" label="序号" width="80" align="center">
                <template slot-scope="scope">
                  {{ scope.$index + 1 }}
                </template>
              </el-table-column>
              <el-table-column prop="name" label="上传附件" align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.name }}</span>
                </template>
              </el-table-column>
              <el-table-column label="操作" width="120" align="center">
                <template slot-scope="scope">
                  <a :href="scope.row.url" target="_blank" class="download-link">下载</a>
                </template>
              </el-table-column>
            </el-table>
          </div>

          <!-- Buttons -->
          <div class="action-buttons">
            <el-button type="primary" style="width: 200px;" @click="openPolicyInfoUrl(id,policyInfo.activityKey,policyInfo.activityId)">立即申报</el-button>
          </div>
        </div>
      </el-main>

      <!-- Footer -->
      <el-footer style="height: 5%;">
        <MyFoots />
      </el-footer>
    </el-container>
  </div>
</template>

<script>
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyNavigationBar from '@/components/menhu/MyNavigationBar.vue';
import MyFoots from '@/components/menhu/MyFoots.vue';
import { getPolicyManage,claim } from '@/api/menhu/policy';
import {fetchPolicyData} from "@/api/policy/PolicyManage";

export default {
  data() {
    return {
      loading: false,
      policyInfo: {
        name: '',
        indate: '',
        support: '',
        content: '',
        detail: '',
        condition: '',
        files: [],
        id:"",
        activityKey:"",
        activityId:"",
      },
     dict: {
      type: {
        app_support: {
          1: '企业',
          2: '个人'
        },
      },
    },

      fileList: [
        {
          name: "",
          url: "",
        },
        {
          name: "",
          url: "",
        },
      ],
      
    };
  },
  components: {
    MyHeader,
    MyNavigationBar,
    MyFoots,
  },
  methods: {
    openPolicyInfoUrl(id,activityKey,activityId){
      // console.log(id,activityKey,activityId)
      this.$router.push({
             path: "/myProjectPolicyDetail2",
            query: {
              id: id,
              activityKey: activityKey,
              activityId: activityId,
            },
          });
    },
    selectDictLabel(dict, value) {
      if (!value) return '';
      if (typeof value === 'string' && value.indexOf(',') > -1) {
        return value.split(',').map(v => dict[v] || v).join('，');
      }
      return dict[value] || value;
    }
  },
  created() {
    this.loading = true;
    const id = this.$route.query.id;
    const activity = this.$route.query.activity;
    this.id = id
    this.activityKey = activity

    // 并发请求，全部完成后关闭 loading
    Promise.all([
      getPolicyManage(id).then(res => {
        this.policyInfo = res.data;
      }),
      fetchPolicyData(id).then(res => {
        this.fileList = res.rows;
      })
    ])
    .catch(err => {
      // 可以弹窗提示
      this.$message.error('加载失败，请重试');
    })
    .finally(() => {
      this.loading = false;
    });
  },
};
</script>

<style scoped>
.policy-page {
  font-family: Arial, sans-serif;
  background: #f9f9f9;
  padding: 20px;
}
.main {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  background:#fff;
  
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}
.title {
  font-size: 24px;
  font-weight: bold;
  color: #333;
  text-align: center;
  margin-bottom: 10px;
}
.subtitle {
  font-size: 14px;
  color: #888;
  text-align: center;
  margin-bottom: 20px;
}
.section {
  margin-bottom: 20px;
}
.section h3 {
  font-size: 16px;
  margin-bottom: 10px;
}
.section .content {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
}
.bullet {
  color: #007BFF;
  font-size: 15px;
  margin-right: 15px;
}
.action-buttons {
  text-align: center;
  margin-top: 20px;
}
</style>
