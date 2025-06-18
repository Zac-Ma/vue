import axios from "axios";
import { MessageBox, Message } from "element-ui";
import store from "@/store";
import Cookies from "js-cookie";
import qs from "qs";

const instance = axios.create(); // 创建axios实例

// 添加响应拦截器
instance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response && error.response.status === 401) {
      // 清除所有相关的cookies
      Cookies.remove('Admin-Token');
      Cookies.remove('creditCode');
      Cookies.remove('companyName');
      Cookies.remove('userId');
      Cookies.remove('userName');
      
      const cookies = document.cookie.split(";");
      cookies.forEach(cookie => {
        const cookieName = cookie.split("=")[0].trim();
        document.cookie = `${cookieName}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
      });
      
      MessageBox.confirm(
        "登录状态已过期，请重新登录",
        "系统提示",
        {
          confirmButtonText: "确定",
          type: "warning",
        }
      ).then(() => {
        // 跳转到登录页面
        window.location.hash = '/login';
      });
    }
    return Promise.reject(error);
  }
);

const myaxios = {
  /** 用于发送get请求
   *  url: 请求资源路径
   *  params: 请求参数（Object形式）
   */
  get(url, params) {
    return instance({
      url,
      method: "get",
      params,
    });
  },

  /**
   * 用于发送post请求
   * @param {String} url   请求资源路径
   * @param {Object} params   请求参数（对象类型）
   * @returns Promise
   */
  post(url, params) {
    return instance({
      url,
      method: "post",
      data: qs.stringify(params), //qs  对象转字符串
    });
  },
};

export default myaxios; //暴露出来
