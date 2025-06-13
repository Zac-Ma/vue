<template>
  <div class="appeal-form">
    <!-- 标题 -->
    <div class="title">
      <span class="bullet"></span>
      <h3>诉求信息</h3>
    </div>

    <!-- 表单内容 -->
    <form class="form" @submit.prevent="handleSubmit">
      <!-- 诉求类型 -->
      <div class="form-row">
        <div class="form-item">
          <label for="appealType">诉求类型：</label>
          <select id="appealType" v-model="localAppealType">
            <option v-for="type in appealTypes" :key="type" :value="type">
              {{ type }}
            </option>
          </select>
        </div>
      </div>

      <!-- 困难描述 -->
      <div class="form-row">
        <div class="form-item">
          <label for="difficultyDescription">困难描述：</label>
          <textarea
            id="difficultyDescription"
            v-model="localDifficultyDescription"
            placeholder="例如：目前经营贷款门槛高"
          ></textarea>
        </div>
      </div>

      <!-- 期望目标 -->
      <div class="form-row">
        <div class="form-item">
          <label for="expectedGoal">期望目标：</label>
          <textarea
            id="expectedGoal"
            v-model="localExpectedGoal"
            placeholder="例如：帮助协调到合适的金融服务资源"
          ></textarea>
        </div>
      </div>

      <!-- 操作按钮 -->
      <div class="form-actions">
        <button type="button" class="btn btn-secondary" @click="emitBack">
          返回
        </button>
        <button type="submit" class="btn btn-primary">立刻提交</button>
      </div>
    </form>
  </div>
</template>

<script>
export default {
  name: "AppealForm",
  props: {
    appealTypes: {
      type: Array,
      required: true,
    },
    defaultAppealType: {
      type: String,
      default: "",
    },
    defaultDifficultyDescription: {
      type: String,
      default: "",
    },
    defaultExpectedGoal: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      localAppealType: this.defaultAppealType,
      localDifficultyDescription: this.defaultDifficultyDescription,
      localExpectedGoal: this.defaultExpectedGoal,
    };
  },
  methods: {
    handleSubmit() {
      this.$emit("submit", {
        requestType: this.localAppealType,
        problemDescription: this.localDifficultyDescription,
        expectedGoal: this.localExpectedGoal,
      });
    },
    emitBack() {
      this.$emit("back");
    },
  },
};
</script>

<style scoped>
/* 整体布局 */
.appeal-form {
  font-family: Arial, sans-serif;
  background-color: #fff;
  max-width: 800px;
  margin: 20px auto;
}

/* 标题样式 */
.title {
  display: flex;
  align-items: center;
  margin-bottom: 30px;
}

.bullet {
  width: 8px;
  height: 8px;
  background-color: #007bff;
  margin-right: 20px;
}

.title h3 {
  margin: 0;
  font-size: 18px;
  color: #333;
}

/* 表单样式 */
.form {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.form-row {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.form-item {
  display: flex;
  align-items: center; /* 垂直居中对齐 */
  gap: 20px;
}

.form-item label {
  width: 120px;
  font-size: 16px;
  color: #333;
  text-align: right;
  flex-shrink: 0; /* 防止 label 收缩 */
}

.form-item select,
.form-item textarea {
  flex: 1; /* 占据剩余空间 */
  padding: 12px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 16px;
  transition: border-color 0.3s, box-shadow 0.3s;
}

.form-item select:focus,
.form-item textarea:focus {
  border-color: #007bff;
  box-shadow: 0 0 6px rgba(0, 123, 255, 0.3);
  outline: none;
}

textarea {
  min-height: 120px;
  resize: vertical;
}

/* 操作按钮 */
.form-actions {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 30px;
}

.btn {
  padding: 12px 40px;
  border-radius: 6px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s, box-shadow 0.3s;
  width: 150px; /* 按钮宽度统一 */
  text-align: center;
}

.btn-secondary {
  background-color: #f9f9f9;
  border: 1px solid #ddd;
  color: #333;
}

.btn-secondary:hover {
  background-color: #f0f0f0;
}

.btn-primary {
  background-color: #007bff;
  border: none;
  color: #fff;
  box-shadow: 0 3px 6px rgba(0, 123, 255, 0.3);
}

.btn-primary:hover {
  background-color: #0056b3;
  box-shadow: 0 4px 8px rgba(0, 123, 255, 0.4);
}

/* 响应式优化 */
@media (max-width: 768px) {
  .form-actions {
    flex-direction: column;
    gap: 10px;
  }

  .btn {
    width: 100%; /* 在小屏幕上按钮宽度占满 */
  }
}
</style>
