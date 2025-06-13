<template>
  <el-card class="job-listing" shadow="never" :class="{ 'odd-item': hasMargin }">
    <div class="content" @click="handleClick">
      <div class="left-content">
        <div class="title-section">
          <span class="blue-bar"></span>
          <div class="name-gender">
            <span class="name">{{ name }}</span>
            <!-- 性别图标 -->
            <img
              v-if="gender === '男'"
              src="../../assets/img/male.svg"
              alt="Male"
              class="gender-logo"
            />
            <img
              v-if="gender === '女'"
              src="../../assets/img/female.svg"
              alt="Female"
              class="gender-logo"
            />

            <el-tag type="primary" class="age-tag">{{ age }}岁</el-tag>
          </div>
        </div>
        <div class="details">
          <p>学历：{{ education }} | 领域：{{ field }}</p>
          <p>研究方向：{{ researchDirection.length > 20 ? researchDirection.substring(0, 20) + '...' : researchDirection }}</p>
        </div>

         <div style="text-align: center;">
             <el-button type="primary" class="apply-btn" @click.stop="coperation">合作申请</el-button>
         </div>
      </div>
    </div>
  </el-card>
</template>

<script>
export default {
  name: 'JobListing',
  props: {
    id: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    gender: {
      type: String,
      required: true,
    },
    age: {
      type: Number,
      required: true,
    },
    education: {
      type: String,
      required: true,
    },
    field: {
      type: String,
      required: true,
    },
    researchDirection: {
      type: String,
      required: true,
    },
    hasMargin: {
      type: Boolean,
      default: false,
    },
  },
  methods: {
    handleClick() {
      this.$emit('expert', this.id);
    },
    coperation(){
      this.$emit('apply',this.id);
    }
  },
};
</script>

<style scoped>
.job-listing {
  display: flex;
  justify-content: space-between;
  align-items: center;
  /* padding: 12px; */
  border-radius: 8px;
  background-color: #fff;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: box-shadow 0.3s ease;
  width: 390px;
  display: inline-block;
  cursor: pointer;
}

.job-listing:hover {
  box-shadow: 0 8px 12px rgba(0, 0, 0, 0.15);
}

.content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.left-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.title-section {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
  position: relative;
}

.blue-bar {
  position: absolute;
  left: -20px;
  top: 0;
  bottom: 0;
  width: 5px;
  background-color: #409eff;
}

.name-gender {
  display: flex;
  align-items: center;
  margin-left: 12px; /* 让文字和blue-bar分开 */
}

.name {
  font-size: 16px;
  font-weight: bold;
  color: #333;
  margin-right: 8px; /* 给性别图标留空间 */
}

.gender-logo {
  width: 18px;
  height: 18px;
}

.details p {
  margin: 0;
  font-size: 14px;
  color: #666;
  line-height: 2;
}

.right-content {
  display: flex;
  align-items: center;
}

.age-tag {
    margin-left:200px;
    font-size: 14px;
}
.odd-item{
    margin-right: 10px
}
</style>
