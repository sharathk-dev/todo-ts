import axios, { type AxiosRequestConfig } from 'axios';

const axiosInstance = axios.create({
  baseURL: 'http://localhost:3001/api',
});

class APIClient<T> {
  endpoint: string;

  constructor(endpoint: string) {
    this.endpoint = endpoint;
  }

  async getAll() {
    return axiosInstance.get<T[]>(this.endpoint).then(res => res.data);
  }

  async get(params?: AxiosRequestConfig) {
    return axiosInstance.get<T[]>(this.endpoint, params).then(res => res.data);
  }

  async post(data: T) {
    return axiosInstance.post<T>(this.endpoint, data).then(res => res.data);
  }
}

export default APIClient;
