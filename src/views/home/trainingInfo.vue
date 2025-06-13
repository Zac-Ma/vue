 <template>
  <div v-loading = "loading">
    <MyHeader/>
        <SchoolInfoList :schoolList="schoolList" />
    <MyFoots/>
  </div>
</template>

<script>

import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue';
import SchoolInfoList from '@/components/home/SchoolInfo.vue';
import { trainingList } from '@/api/job/home';

export default {
  components: {
    MyHeader,
    MyFoots,
   SchoolInfoList
  },

  data(){
    return {
      loading:true,
      params:{
        pageSize:10,
        pageNum:1
      },
        schoolList: [],
    }
  },
  created(){
    trainingList(this.params)
    .then(res =>{
      this.loading = true;
      this.schoolList = res.rows.map( row =>{
        return{
          schoolTitle:row.trainInstitutionName,
          description:row.institutionIntroduction,
          tableData: [
            { label: "培训课程", value:row.trainCourse  },
            { label: "联系人", value: row.contact },
            { label: "联系电话", value: row.hotline },
            { label: "学校地址", value: row.institutionAddress },
          ],
        }
      })
    })
    .catch(e =>{
      console.log("数据获取失败", e)
    })
    .finally(() =>{
      this.loading = false
    })
  }
};
</script>