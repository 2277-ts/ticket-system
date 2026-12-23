import axios from 'axios';

// 创建一个 axios 实例，配置基础信息
const request = axios.create({
  baseURL:'http://localhost:8080',
  timeout:10000,
})

// 请求拦截器：每次发请求前执行的逻辑
request.interceptors.request.use(
  (config) => {
    // 如果有 token，就放在请求头里带过去
    //浏览器api
    const token = localStorage.getItem('token');
    if (token){
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
)

request.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) =>{
    if(error.response?.status === 401){
      //如果返回401，说明token过期或者无效，清除本地token
      localStorage.removeItem('token');
      //让浏览器跳转到登入页面
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
)

//模块导出
export default request;