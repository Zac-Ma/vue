<template>
    <div>
    <div class="title">
      <span class="icon"></span> <!-- 蓝色方块 -->
      <span class="text">职位信息</span> <!-- 标题文本 -->
    </div>


  <el-form :model="form" ref="form" label-width="120px" class="job-form">

   
    <el-form-item label="岗位名称">
      <el-input v-model="form.title" placeholder="请输入岗位名称"></el-input>
    </el-form-item>

   
    <el-row>
      <el-col :span="10">
        <el-form-item label="月薪范围（低）">
          <el-input v-model="form.salaryLow" placeholder="请输入最低工资"></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="4" class="text-center">
        <span>至</span>
      </el-col>
      <el-col :span="10">
        <el-form-item label="月薪范围（高）">
          <el-input v-model="form.salaryHigh" placeholder="请输入最高工资"></el-input>
        </el-form-item>
      </el-col>
    </el-row>

    
    <el-row>
      <el-col :span="12">
        <el-form-item label="学历要求">
          <el-select v-model="form.educational" placeholder="请选择学历要求">
             <el-option label="研究生及以上" value="研究生及以上"></el-option>
            <el-option label="本科" value="本科"></el-option>
             <el-option label="大专" value="大专"></el-option>
            <el-option label="高中/技校" value="高中/技校"></el-option>
           <el-option label="小学/初中" value="小学/初中"></el-option>
           
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="计划招工">
          <el-input v-model="form.needSum" placeholder="请输入计划招工人数"></el-input>
        </el-form-item>
      </el-col>
    </el-row>

   
    <el-row>
      <el-col :span="12">
        <el-form-item label="企业名称">
          <el-select v-model="form.companyName" placeholder="请选择企业名称">
            
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="统一信用代码">
          <el-input v-model="form.creditCode" placeholder="请输入统一信用代码"></el-input>
        </el-form-item>
      </el-col>
    </el-row>

    
    <el-row>
      <!-- 岗位联系人 -->
      <el-col :span="10">
        <el-form-item label="岗位联系人">
          <el-input v-model="form.contactsName" placeholder="请输入岗位联系人"></el-input>
        </el-form-item>
      </el-col>
      
      <!-- 联系人电话 -->
      <el-col :span="10">
        <el-form-item label="联系人电话">
          <el-input v-model="form.contactsPhone" placeholder="请输入联系人电话"></el-input>
        </el-form-item>
      </el-col>

      <!-- 对外隐藏 checkbox -->
      <el-col :span="4">
        <el-form-item label="对外隐藏">
          <el-checkbox v-model="form.hideContact"></el-checkbox>
        </el-form-item>
      </el-col>
    </el-row>

  </el-form>
  </div>
</template>

<script>
import Cookies from "js-cookie";
export default {
  props: {
    value: {
      type: Object,
      required: true,
    },
  },
  computed: {
    form: {
      get() {
        return this.value;  // 获取父组件传递的表单数据
      },
      set(value) {
        this.$emit('input', value);  // 将数据更新传递给父组件
      },
    },
  },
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
  margin:30px 0
}

.icon {
  width: 10px;
  height: 10px;
  background-color: #007bff; /* 蓝色方块 */
  margin-right: 20px;
}


</style>
