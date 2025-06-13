<template>
  <transition name="modal-fade">
    <div v-if="isVisible" class="modal">
      <div class="modal-content">
        <span class="close-button" @click="closeModal">×</span>
        <div class="header">
          <el-avatar
            :src="resume.image || undefined"
            size="100"
            shape="circle"
            class="profile-image"
            style="background-color: #409EFF; color: white;"
            >
              {{ resume.name ? resume.name.charAt(0) : '用' }}
          </el-avatar>

          <div class="details">
            <div class="name-row">
              <h3>{{ resume.name }}
              
              <!-- 性别图标 -->
            <img
              v-if="resume.gender === '男'"
              src="../../assets/img/male.svg"
              alt="Male"
              class="gender-logo"
            />
            <img
              v-if="resume.gender === '女'"
              src="../../assets/img/female.svg"
              alt="Female"
              class="gender-logo"
            />
            </h3>
            <span class="age">{{ resume.age }}岁</span>
            </div>
            <p>最高学历: {{ resume.education }}</p>
            <p>期望薪资: {{ resume.salaryLow }} -  {{ resume.salaryHigh }}</p>
            <p>求职岗位: {{ resume.job }}</p>
          </div>
        </div>
        <div class="description">
          <p>{{ resume.description }}</p>
        </div>
        <div class="footer">
          <p>求职类型: <span class="jobtype"> {{ resume.jobType }}</span></p>
          <button class="contact-button">联系电话: {{ resume.contact }}</button>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
export default {
  name: "ResumeModal",
  props: {
    isVisible: {
      type: Boolean,
      default: false,
    },
    resume: {
      type: Object,
      default: () => ({
        image:"",
        name: "",
        age: 24,
        gender:"",
        education: "",
        salaryLow:"",
        salaryHigh: "",
        job: "",
        description:
          "",
        jobType: "全职",
        contact: "13988763291",
      }),
    },
  },
  methods: {
    closeModal() {
      this.$emit("close");
    },
  },
};
</script>

<style scoped>
.modal {
  display: flex;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  justify-content: center;
  align-items: center;
  z-index: 1000;
}
.modal-content {
  background: #fff;
  width: 500px;
  padding: 35px;
  border-radius: 8px;
  position: relative;
  text-align: left;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
  animation: zoomIn 0.3s ease-out;
}

.close-button {
  position: absolute;
  top: 15px;
  right: 15px;
  cursor: pointer;
  font-size: 20px;
  font-weight: bold;
  color: #ccc;
}

.close-button:hover {
  color: #000;
}

.header {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

.profile-image {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  object-fit: cover;
}

.details {
  flex-grow: 1;
  margin-left: 20px;
}

.name-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.name-row h3 {
  margin: 0;
  font-size: 1.5rem;
  color: #333;
}

.name-row .age {
  font-size: 1rem;
  color: #007bff;
  font-weight: bold;
  white-space: nowrap;
}

.details p {
  margin: 5px 0;
  font-size: 1.2rem;
  color: #666;
}

.description {
  font-size: 1.2rem;
  line-height: 2;
  color: #666;
  margin: 15px 0;
}

.footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.footer p {
  font-size: 1.2rem;
  color: #666;
}

.contact-button {
  background-color: #fff;
  color: #007bff;
  border: 1px solid #007bff;
  padding: 10px 20px;
  cursor: pointer;
  border-radius: 4px;
  font-size: 1.2rem;
  transition: background-color 0.2s ease-in-out;
}

/* .contact-button:hover {
  background-color: #007bff;
} */
.jobtype{
    margin-left: 10px;
    color: #333;
}

/* Zoom animation */
@keyframes zoomIn {
  from {
    transform: scale(0.9);
  }
  to {
    transform: scale(1);
  }
}

/* Vue Transition */
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.3s;
}
.modal-fade-enter, .modal-fade-leave-to {
  opacity: 0;
}
.gender-logo{
    display: inline-block;
    width: 12px;
}
</style>
