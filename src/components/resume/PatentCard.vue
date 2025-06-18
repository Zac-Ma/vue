<template>
  <div class="patent-card" @click = "detais(patent)">
    <!-- 标题：显示专利的标题数据 -->
    <h2 class="patent-title">{{ patent.title }}</h2>

    <!-- 其余信息区域 -->
    <div class="patent-info">
      <div class="patent-info-item">
        <span class="label">{{ labels.applicationDate }}</span>
         <div style ="cursor: pointer;"  class="value-link" >
          <span class="value">{{ patent.applicationDate }}</span>
         </div>
      </div>
      <div class="patent-info-item">
        <span class="label">{{ labels.authorizationDate }}</span>
         <div style ="cursor: pointer;"  class="value-link" >
          <span class="value">{{ patent.authorizationDate }}</span>
         </div>
      </div>
      <div class="patent-info-item">
        <span class="label">{{ labels.expirationDate }}</span>
         <div style ="cursor: pointer;"  class="value-link" >
          <span class="value">{{ patent.expirationDate }}</span>
        </div>
      </div>
      <div class="patent-info-item">
        <span  class="label">{{ labels.inventor }}</span>
        <span class="value">{{ patent.maxDuration }}</span>
        <div style ="cursor: pointer;"  class="value-link" >
          <span v-if="patent && patent.inventor" class="value">{{ patent.inventor }}</span>
          <span v-if="patent && patent.maxDuration" class="value">{{ patent.maxDuration }}</span>
        </div>
      </div>
    </div>

    <!-- 专利类型 & 合作申请 按钮 -->
    <div class="patent-actions">
      <span class="patent-type">{{ patent.type }}</span>
      <button class="apply-btn" @click="handleCooperation" @click.stop>
        {{ labels.cooperationButton }}
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PatentCard',
  props: {
    patent: {
      required: true
    },
    labels:{
    },
  },
  methods: {
    handleCooperation() {
      this.$emit('cooperation', this.patent);
    },
    detais(row){
      // console.log(row)

      if(row.link == "/companyService/details"){
        this.$router.push(row.link + "/" + row.id)
      }else{
        
        this.$router.push({ 
        name: 'explation', 
        query: { 
          patentName: encodeURIComponent(row.title),
          companyPatentId :row.id
        }
      })
    }
    }
  }
};
</script>

<style scoped>
.patent-card {
  position: relative; /* 让伪元素能进行绝对定位 */
  width: 800px;
  margin: 16px auto;
  padding: 16px 16px 16px 24px; /* 注意左侧的内边距，避免文字覆盖小长方形 */
  border: 1px solid #eee;
  border-radius: 8px;
  background-color: #fff;
}

/* 左侧小蓝块 */
.patent-card::before {
  content: "";
  position: absolute;
  left: 0;
  top: 20px;
  width: 6px;
  height: 15px;
  background-color: #409EFF; 
}

/* 标题样式 */
.patent-title {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 12px;
  line-height: 1.4;
}

/* 信息区域容器 */
.patent-info {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

/* 每个条目的标签与值 */
.patent-info-item {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-width: 120px;
}

.label {
  color: #666;
  margin-bottom: 4px;
  font-size: 13px;
}

.value {
  font-size: 14px;
}

/* 右上角“专利类型”和“合作申请”按钮 */
.patent-actions {
  position: absolute;
  top: 16px;
  right: 16px;
  display: flex;
  align-items: center;
  gap: 12px;
}

/* “专利类型”显示在按钮左侧 */
.patent-type {
  color: #999;
  font-size: 14px;
}

/* 合作申请按钮 */
.apply-btn {
  background-color: #409EFF;
  color: #fff;
  border: none;
  outline: none;
  padding: 6px 12px;
  font-size: 14px;
  border-radius: 4px;
  cursor: pointer;
}

.apply-btn:hover {
  background-color: #66b1ff;
}
.value-link {
  text-decoration: none;
  color: #007bff; 
}
.value-link:hover {
  text-decoration: underline;
}
</style>
