<template>
    <div>
        <MyHeader/>
        <EventCard :event="eventData" />
        <EventDetails :eventData="eventDetails" @register="handleRegister" />
        <MyFoots/>

        <el-dialog
        title="活动报名"
        :visible.sync="showModal"
        width="30%"
        @close="handleClose"
      >
        <el-form ref="registerForm" :model="formData" label-width="80px">
          <el-form-item label="姓名">
            <el-input
              v-model="formData.name"
              placeholder="请输入您的姓名"
            ></el-input>
          </el-form-item>
          <el-form-item label="电话">
            <el-input
              v-model="formData.phone"
              placeholder="请输入您的电话"
            ></el-input>
          </el-form-item>
          <el-form-item label="留言">
            <el-input
              type="textarea"
              v-model="formData.message"
              placeholder="最多填写50字留言"
              maxlength="50"
            ></el-input>
          </el-form-item>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="handleClose">关闭</el-button>
          <el-button type="primary" @click="handleSubmit">提交</el-button>
        </div>
      </el-dialog>
    </div>
</template>

<script>
import Cookies from "js-cookie";
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue';
import EventCard from "@/components/parkNews/EventCard.vue";
import EventDetails from "@/components/parkNews/EventDetails.vue";
import {
   details,
   enroll,
} from "@/api/myselfService/parkNews";

export default{
    components:{
        MyHeader,
        MyFoots,
        EventCard,
        EventDetails
    },
    methods:{
        handleRegister() {
          this.showModal = true;
        },
        
        handleClose() {
          this.showModal = false;
        },

        //活动报名
    handleSubmit() {
      if (!this.formData.name || !this.formData.phone || !this.formData.message) {
        this.$message.error("请填写完整的姓名、电话和留言！");
        return;
      }
      const params = {
        activityId: Number(this.id), 
        activityTitle: String(this.title), 
        enrollTime: String(this.date), 
        enrollName: String(this.formData.name), 
        enrollPhone: String(this.formData.phone),
        message: String(this.formData.message), // 留言信息，
        companyName: String(Cookies.get('companyName')), // 公司名称，确保从 Cookies 中获取并转换为字符串类型
        creditCode: String(Cookies.get('creditCode')), // 公司信用代码，确保从 Cookies 中获取并转换为字符串类型

      }
      enroll(params)
      .then((response) =>{
        console.log(response)
        this.$message.success("提交成功！");
      })
      .catch((err) =>{
          console.log("接口请求失败",err)
      })
      this.showModal = false;
    },




    fetchData(id){
      details(id)
      .then(res=>{
        this.eventData = {
          image: res.data.activityPhoto, 
        title: res.data.title,
        publishTime: res.data.publishTime,
        date: res.data.activityTime,
        location: res.data.activityPlace,
        deadline: res.data.enrollDeadline,
          tags:[
            { name: res.data.activityType, active: true }, 
          { name: res.data.activityLabel, active: false }, ]
        }
        this.eventDetails = {
          object:res.data.activityObject,
          introduce:res.data.activityIntroduce,
          precautions:res.data.precautions

        }

      })
      .catch(err=>{
        console.log("请求数据出错",err)
      })

      }

    },
    data(){
       return{
        formData: {
        name: "", // 用户姓名
        phone: "", // 用户电话
        message: "", // 用户留言
      },


         title:"",
      date:null,
      id:null,
        showModal: false, // 控制弹框显示状态
         eventData: {
        image: '', 
        title: '',
        tags: [
          { name: '线下活动', active: true },
          { name: '园区企业', active: false },
        ],
        publishTime: '',
        date: '',
        location: '',
        deadline: '',
      },
      eventDetails: {
        object: "",
        introduce:"",
        precautions: "",
      },
       }
    },
    mounted() {
      const id = this.$route.params.id;
      this.fetchData(id);
      this.title = this.$route.params.title;
      this.date =this.$route.params.date;
  },
}

</script>