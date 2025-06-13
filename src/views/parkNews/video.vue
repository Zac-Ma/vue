<template>
    <div>
        <MyHeader/>

        <VideoComponent
        :title="videoTitle"
        :likes="videoLikes"
        :published-time="publishedTime"
        :views="videoViews"
        :video-source="videoSource"
        :video-poster="videoPoster"
        @like="incrementLikes"
    />

        <VideoList 
        :videos="videoData"
         />
        
        <MyFoots/>
    </div>
</template>

<script>
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue';
import VideoComponent from '@/components/parkNews/VideoComponent.vue';
import VideoList from "@/components/parkNews/VideoList.vue";
import {
  activityDetails,
  newestVideo,
} from "@/api/myselfService/parkNews";

export default{
    components:{
        MyHeader,
        MyFoots,
        VideoComponent,
        VideoList
    },

    data() {
    return {
      videoTitle: "高校体育活动风采", // 视频标题
      videoLikes: 289, // 点赞数量
      publishedTime: "2024/12/20 12:32:20", // 发布时间
      videoViews: 9832, // 浏览量
      videoSource: "your-video-source.mp4", // 视频地址
      videoPoster: "https://img02.mockplus.cn/preview/2024-12-31/CR6BzDSw5/dd44d43a-2c81-409f-ab95-6f4cdf39f8cb/images/%E8%A7%86%E9%A2%91%E4%BF%A1%E6%81%AF%E8%AF%A6%E6%83%85/u42.svg", // 视频封面地址

      videoData: [
        {
          title: "安福高新技术产业园的魅力之处",
          poster: "https://via.placeholder.com/400x200.png?text=Video+1",
          date: "2024/10/15",
          likes: 1983,
        }
      ],
    };
  },
  methods: {
    incrementLikes() {
      this.videoLikes++;
    },
    fetchData(id){
      activityDetails(id)
      .then((res)=>{
        const serverData = res.data;
        this.videoTitle = serverData.title,
        this.videoLikes = serverData.favorCount
        this.publishedTime = serverData.publishTime
        this.videoViews= serverData.browseCount
        this.videoSource = serverData.video
        this.videoPoster = serverData.image
      })
      .catch(err =>{
        console.log(err)
      })

      newestVideo()
      .then((res) =>{
        const rows = res.rows;
        this.videoData = rows.slice(3).map(row => ({
          title: row.title,         // 标题
          poster: row.image,        // 封面图
          date: row.publishTime,    // 发布时间
          likes: row.favorCount     // 点赞量
        }));

      }).catch((error) =>
    console.error("请求视频列表时出错：", error))}
  },mounted() {
    const id = this.$route.params.id;
    this.fetchData(id)
  }
}
</script>