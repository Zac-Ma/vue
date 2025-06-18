<template>
  <div>
    <div class="title">
      <span class="icon"></span>
      <span class="text">基本信息</span>
    </div>

    <el-form :model="form" ref="form" label-width="120px" class="job-form">
      <!-- 技术难题名称 -->
      <el-form-item label="技术难题名称">
        <el-input placeholder="请输入技术难题名称" v-model="form.name"></el-input>
      </el-form-item>

      <!-- 所属领域与程度级别 -->
      <el-row>
        <el-col :span="10">
          <el-form-item label="所属领域">
            <el-select v-model="form.field" placeholder="请选择所属领域">
              <el-option v-for="(field, index) in fieldOptions" :key="index" :label="field" :value="field"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        
        <el-col :span="10">
          <el-form-item label="程度级别">
            <el-radio-group v-model="form.level">
              <el-radio label="不紧急">不紧急</el-radio>
              <el-radio label="紧急">紧急</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 合作方式与截止日期 -->
      <el-row>
        <el-col :span="12">
          <el-form-item label="合作方式">
            <el-select placeholder="请选择合作方式" v-model="form.cooperationType">
              <el-option v-for="(option, index) in cooperationOptions" :key="index" :label="option" :value="option"></el-option>
            </el-select>
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="截止日期">
            <el-date-picker v-model="form.deadline" type="date" placeholder="请选择日期"></el-date-picker>
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 悬赏金额 -->
      <el-form-item label="悬赏金额">
        <el-input placeholder="请输入悬赏金额" v-model="form.rewardAmount" suffix="元"></el-input>
      </el-form-item>

      <!-- 企业名称与统一信用代码 -->
      <el-row>
        <el-col :span="12">
          <el-form-item label="企业名称">
            <el-select placeholder="请选择企业名称" v-model="form.companyName">
              <!-- 填充企业名称选项 -->
            </el-select>
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="统一信用代码">
            <el-input placeholder="请输入统一信用代码" v-model="form.creditCode"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 岗位联系人 -->
      <el-row>
        <el-col :span="10">
          <el-form-item label="联系人">
            <el-input placeholder="请输入联系人" v-model="form.contact"></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="10">
          <el-form-item label="联系人电话">
            <el-input placeholder="请输入联系人电话" v-model="form.hotline"></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="4">
          <el-form-item label="对外隐藏">
            <el-checkbox v-model="form.hide"></el-checkbox>
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 难题介绍、期望目标与企业介绍 -->
      <el-form-item label="难题介绍">
        <el-input type="textarea" placeholder="请输入难题介绍" v-model="form.difficultyIntroduce"></el-input>
      </el-form-item>

      <el-form-item label="期望目标">
        <el-input type="textarea" placeholder="请输入期望目标" v-model="form.expectedGoal"></el-input>
      </el-form-item>

      <el-form-item label="企业介绍">
        <el-input type="textarea" placeholder="请输入企业介绍" v-model="form.companyIntroduce"></el-input>
      </el-form-item>

      <!-- 按钮 -->
      <el-row class="button-row">
        <el-col :span="24" class="button-container">
          <el-button type="default" @click="handleBack">返回</el-button>
          <el-button type="primary" @click="handleSubmit">保存提交</el-button>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>

<script>
import {
  postDifficult,
  difficultFill
} from "@/api/myselfService/getlist";
import Cookies from "js-cookie";
import { Message } from 'element-ui';
export default {
   props:{
    id:{
        type:[Number, String],
        default: null
    }
   },
    
  data() {
    return {
      form: {
        id:"",
        name: '',
        field: '',
        level: '',
        cooperationType: '',
        rewardAmount: '',
        companyName: Cookies.get('companyName') || '',
        creditCode: Cookies.get('creditCode') || '',
        contact: '',
        hotline: '',
        hide: false,
        difficultyIntroduce: '',
        expectedGoal: '',
        companyIntroduce: '',
        deadline: ''
      },
      fieldOptions: ["电子信息", "先进制造", "生命健康", "新材料", "新能源"],
      cooperationOptions: ["技术入股", "技术转让", "技术许可", "委托开发", "其他"]
    };
  },
  methods: {
    handleBack() {
      this.$router.go(-1);
    },
    handleSubmit() {
      postDifficult(this.form)
      .then((res) =>{
        if(res.code == 200){
            Message.success("操作成功！");
        }else{
             Message.error(res.message || "操作失败！");
        }
      })
      .catch((err) =>{
        console.log(err);
      })
      
    }
  },
  created(){
    // 只有在编辑模式（有id）时才调用API获取数据
    if (this.id) {
      difficultFill(this.id)
      .then((res) =>{
          this.form = {
              id: res.data.id,  
              name: res.data.name,
              field: res.data.field,
              level: res.data.level,
              cooperationType: res.data.cooperationType,
              rewardAmount: res.data.rewardAmount,
              companyName: res.data.companyName,
              creditCode: res.data.creditCode,
              contact: res.data.contact,
              hotline: res.data.hotline,
              difficultyIntroduce: res.data.difficultyIntroduce,
              expectedGoal: res.data.expectedGoal,
              companyIntroduce: res.data.companyIntroduce,
              deadline: res.data.deadline,
          };
      })
      .catch((err) => {
          console.log(err);
      });
    }
  }
};
</script>

<style scoped>
.job-form {
  max-width: 800px;
  margin: 0 auto;
}

.text-center {
  text-align: center;
}

.el-form-item {
  margin-bottom: 20px;
}

.title {
  display: flex;
  align-items: center;
  font-size: 18px;
  margin: 30px 0;
}

.icon {
  width: 10px;
  height: 10px;
  background-color: #007bff; /* 蓝色方块 */
  margin-right: 20px;
}

.button-row {
  margin: 30px;
}

.button-container {
  display: flex;
  justify-content: center;
  gap: 20px;
}

.button-container button {
  width: 150px;
}
</style>
