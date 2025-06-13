<template>
  <div>
    <MyHeader/>
    <iframe
    src="https://www.afgxq.com:18081/"
    frameborder="0"
    style="width: 100%; height: 700px"
    allow="microphone"/>
    <MyFoots/>
  </div>
</template>

<script>

import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue';

export default {
  components: {
    MyHeader,
    MyFoots,
  },
};
</script>

