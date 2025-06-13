<template>
    <div>
         <MyHeader/>
         <div class="profile-card">
    <div class="header">
      <img :src="image" alt="Profile Picture" class="avatar" />
      <div class="basic-info">
        <h2>{{ name }}</h2>
        <p class="sub-info">{{ gender }} | {{ age }}岁 | {{ degree }}</p>
        <p class="field">领域: {{ field }}</p>
      </div>
      <button class="apply-button" @click="applyForCollaboration">合作申请</button>
    </div>
    <div class="info-grid">
      <div class="info-item">
        <span class="label">技术职称:</span> {{ title }}
      </div>
      <div class="info-item">
        <span class="label">职称级别:</span> {{ rank }}
      </div>
      <div class="info-item">
        <span class="label">毕业院校:</span> {{ university }}
      </div>
      <div class="info-item">
        <span class="label">学位信息:</span> {{ degree }}
      </div>
      <div class="info-item">
        <span class="label">所在单位:</span> {{ company }}
      </div>
      <div class="info-item">
        <span class="label">单位性质:</span> {{ companyType }}
      </div>
      <div class="info-item">
        <span class="label">所在部门:</span> {{ department }}
      </div>
      <div class="info-item">
        <span class="label">所在岗位:</span> {{ position }}
      </div>
      <div class="info-item">
        <span class="label">所在城市:</span> {{ city }}
      </div>
    </div>
    <div class="research">
      <div class="section-header">
        <span class="blue-square"></span>
        <h3>研究方向</h3>
      </div>
      <p>{{ researchDirection }}</p>
    </div>
    <div class="achievements">
      <div class="section-header">
        <span class="blue-square"></span>
        <h3>学术成就</h3>
      </div>
       <p>{{ achievement }}</p> 
    </div>
  </div>

         <MyFoots/>
    </div>
</template>


<script>
import { getExpertDetail } from '@/api/job/jobsearch'
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue'


export default{
    name: "ProfileCard",
    components:{
        MyHeader,
        MyFoots
    },
    data() {
    return {
        image:"",
        id: null,
      name: "",
      gender: "",
      age: "",
      degree: "",
      field: "",
      title: "",
      rank: "",
      university: "",
      company: "",
      companyType: "",
      department: "",
      position: "",
      city: "",
      researchDirection:"",
      achievements: ""
    };
  },
   methods: {
    applyForCollaboration() {
        this.$router.push({ name: "/IndustryExpert/application", params: { id: this.id } });
      
    },
    fetchData(id) {
        getExpertDetail(id)
        .then((res) => {
            this.image = res.data.expertPhoto || ""
            this.name = res.data.expertName || "";
            this.gender = res.data.sex || "";
            this.age = res.data.age || "";
            this.degree = res.data.degree || "";
            this.field= res.data.field|| "",
            this.title = res.data.technologyTitle|| "";
            this.rank = res.data.titleLevel|| "";
            this.university = res.data.graduateSchool|| "";
            this.company = res.data.unit|| "";
            this.companyType= res.data.unitNature|| "";
            this.department = res.data.department|| "";
            this.position = res.data.jobTitle|| "";
            this.city =  res.data.city|| "";
            this.researchDirection =res.data.researchDirection|| "";
            this.achievement = res.data.scholarlyAchievement|| "";
        })
    }
  },
  created() {
    this.id = this.$route.params.id;
    this.fetchData(this.id)
    
},
}



</script>

<style scoped>
.profile-card {
  max-width: 800px;
  margin: 30px auto;
  padding: 20px;
  background-color: #fff;
  font-family: Arial, sans-serif;
}

.header {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

.avatar {
  width: 100px;
  height: 100px;
  background-color: #f0f0f0;
}

.basic-info {
  flex: 1;
  margin-left: 20px;
}

.basic-info h2 {
  margin: 0;
  font-size: 24px;
  color: #333;
}

.sub-info {
  margin: 5px 0;
  font-size: 14px;
  color: #7f7f7f;
}

.field {
  font-size: 16px;
   color: #7f7f7f;
}

.apply-button {
  background-color: #007bff;
  color: #fff;
  border: none;
  padding: 10px 15px;
  border-radius: 5px;
  font-size: 14px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.apply-button:hover {
  background-color: #0056b3;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-bottom: 40px;
}

.info-item {
  font-size: 14px;
   color: #7f7f7f;
}



.research,
.achievements {
  margin-bottom: 40px;
}

.section-header {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

.blue-square {
  width: 8px;
  height: 8px;
  background-color: #007bff;
  margin-right: 20px;
  border-radius: 2px;
}

.research h3,
.achievements h3 {
  font-size: 18px;
  color: #7f7f7f;
  margin: 0;
}

.research, .achievements p {
  font-size: 14px;
   color: #7f7f7f;
  line-height: 1.6;
}

.achievements ul {
  list-style: disc;
  padding-left: 20px;
}

.achievements li {
  font-size: 14px;
  color: #7f7f7f;
  margin-bottom: 5px;
  line-height: 1.6;
}
</style>