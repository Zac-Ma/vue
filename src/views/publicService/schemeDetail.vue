<template>
  <div class="home">
    <el-container>
      <el-header style="height: 15%;">
        <MyHeader></MyHeader>
        <MyNavigationBar fa-msg="解决方案"></MyNavigationBar>


      </el-header>

    
      <el-footer style="height: 5%;">
        <div class="foots">
          <MyFoots></MyFoots>
        </div>
      </el-footer>
    </el-container>
  </div>
</template>

<script>
import MyHeader from '@/components/menhu/MyHeader.vue'
import MyNavigationBar from '@/components/menhu/MyNavigationBar.vue'
import MyFoot from '@/components/menhu/MyFoot.vue'
import MyFoots from '@/components/menhu/MyFoots.vue'
import { getCompanySolution } from '@/api/menhu/scheme'
import { downloadResource } from '@/utils/request'

export default {
  data() {
    return {
      active: 0,

      schemeInfo: {},
      label: [],

      fileSuffix: ''
    }

  },
  //引入组件
  components: {
    MyFoots,
    MyFoot,
    MyHeader,
    MyNavigationBar
  },
  methods: {

    openUrl(url, e) {
      if (this.$route.path != url) {
        this.$router.push(url)
      }
    },

    go(i, e) {
      if (this.active != i) {
        e.target.className = 'active'
        this.active = i

        for (let j = 0; j < e.target.parentElement.children.length; j++) {
          if (e.target.parentElement.children[j] != e.target) {
            e.target.parentElement.children[j].className = ''
          }
        }
      }
    },



    downloadFile(url) {
      let list = url.split("/");
      let fileName = list[list.length - 1];
      let params = {
        resource: url
      }
      downloadResource('/common/download/resource', params, fileName)
    },
    openViewFile(url1) {
      let url = '/api' + url1
      window.open(url, '_target')
    },

  },



  created() {
    //加载方案信息
    let id = this.$route.query.id;
    getCompanySolution(id).then(res => {
      this.schemeInfo = res.data
      if(res.data.schemeLabel) this.label = res.data.schemeLabel.split(',')

      if(res.data.enclosure) this.fileSuffix = res.data.enclosure.split('.')[res.data.enclosure.split('.').length - 1]
    })


  }
}



</script>
<style lang="scss" scoped>
.home {
  background-color: #F4F5F7;
}

.el-header {
  width: 100%;

  margin: 0;
  padding: 0;

  .zjzw-head {
    width: 100%;
    height: 10rem;
    display: flex;
    justify-content: center;
    position: relative;
    float: left;

    img {
      position: absolute;
      width: 5rem;
      height: 5rem;
      left: 25rem;
      top: 1.8rem;
    }

    p {
      position: absolute;
      font-size: 1.6rem;
      display: inline-block;
      display: flex;
      top: 1.2rem;
      left: 33rem;

      span {
        display: inline-block;
        position: absolute;
        font-size: 3.2rem;
        font-weight: 500;
        letter-spacing: 2px;
        padding-top: 1.6rem;
        white-space: nowrap;
        left: 0.15rem;

      }

    }

    .qy {
      width: 5rem;
      height: 3rem;
      position: absolute;
      left: 62rem;
      top: 4rem;
      border: 1px solid #999;
      border-radius: 1rem;
      text-align: center;
      line-height: 3rem;
    }

    div {
      height: 2rem;
      position: absolute;
      right: 29rem;
      top: 1.1rem;

      .ce {
        // color: #575757;
        font-size: 1.8rem;
        // font-weight: bold;
        position: absolute;
        right: 30rem;
        top: 1rem;
      }

      span {

        display: inline-block;
        position: absolute;
        font-size: 1rem;
        font-weight: 500;
        letter-spacing: 2px;
        padding-top: 1.6rem;
        white-space: nowrap;
        left: 0.15rem;
        top: 4rem;
      }

      button {
        display: inline-block;
        position: absolute;
        color: red;
        white-space: nowrap;
        left: 9rem;
        top: 5.6rem;
        cursor: pointer;
      }
    }
  }

  .daohanglan {
    margin: 0;
    padding: 0;
    width: 100%;
    display: flex;
    justify-content: space-between;

    background-color: #1492FF;

    ul {
      display: flex;
      justify-content: center;
      padding-left: 19rem;

      li {
        display: block;
        padding: 0.8rem 5rem;
        font-size: 2rem;
        color: #fff;
      }

      .active {
        font-weight: bold;
      }

    }
  }


}

.el-main {
  padding: 0;

  .main {
    width: 80%;
    margin: 2rem auto;

    .f1 {
      width: 100%;

      background-color: #fff;
      display: flex;
      align-items: center;
      justify-content: space-evenly;

      img {
        width: 25%;
        height: 20rem;
        box-shadow: 2px 2px 2px 1px rgba(#000000, 0.4);
      }

      .dt {
        width: 25%;
        height: 20rem;
        background-color: #1492FF;
        color: #fff;
        font-size: 2rem;
        text-align: center;
      }

      div {
        width: 60%;
        display: flex;
        flex-direction: column;
        justify-content: space-evenly;
        margin: 1rem 0;

        .yi {
          width: 100%;
          display: flex;
          flex-direction: row;
          justify-content: start;
          margin-top: 3rem;

          .le {
            font-size: 2rem;
            font-weight: bold;
          }

          .ri {
            font-size: 1rem;
          }
        }

        .er {
          width: 100%;

        }

        .san {
          width: 100%;
          flex-direction: row;
          justify-content: start;
          align-items: center;
          flex-wrap: wrap;

          .la {
            width: 17%;
            background-color: rgb(236, 236, 236);
            padding: 0.5rem 1rem;
            margin-right: 1rem;
            text-align: center;
          }

          span {
            color: #1492FF;
          }
        }

        .si {
          width: 20%;
          background-color: #1492FF;
          color: white;
          text-align: center;
          font-weight: bold;
          padding: 1rem 0;
        }
      }

    }

    .f2 {
      display: flex;
      justify-content: start;
      font-size: 2rem;
      background-color: white;
      margin: 1rem 0;

      div {
        padding: 1rem 10rem;
        font-weight: bold;
        cursor: pointer;
      }
    }

    .f31 {
      width: 100%;
      ::v-deep img {
        width: 100%;
      }

      div {
        background-color: #fff;
      }
      background-color: white;
    }

    .f32 {
      width: 100%;
      background-color: white;
      ::v-deep img {
        width: 100%;
      }

      div {
        background-color: #fff;
      }
    }

    .f33 {
      width: 100%;
      background-color: white;
      padding: 3rem;

      .fj {
        width: 20%;
        height: 25rem;
        border: 1px solid #999;
        border-radius: 2rem;
        box-shadow: 2px 2px 2px 1px rgba(#000000, 0.4);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-evenly;

        img {
          width: 50%;
        }

        div {
          padding: 0 2rem;
          font-size: 2rem;
          font-weight: bold;
        }
      }

      .wfj {
        font-size: 2rem;
        font-weight: bold;
      }

    }


  }

}

.el-footer {
  margin: 0;
  padding: 0;

  .foots {
    width: 100%;
    // margin-top:20rem;
  }
}

.active {
  background-color: #1492FF;
  color: white;
}

.title-css {

  cursor: pointer;
}

.sanhang {
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box !important;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical !important;
}
::v-deep .ql-size-huge{
  font-size: 32px;
}
::v-deep .ql-size-large{
  font-size: 18px;
}
::v-deep .ql-size-small{
  font-size: 10px;
}
</style>