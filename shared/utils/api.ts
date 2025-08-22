import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getData = async (endpoint: string) => {
  const response = await apiClient.get(endpoint);
  return response.data;
};

export const postData = async (endpoint: string, data: any) => {
  const response = await apiClient.post(endpoint, data);
  return response.data;
};

export const putData = async (endpoint: string, data: any) => {
  const response = await apiClient.put(endpoint, data);
  return response.data;
};

export const deleteData = async (endpoint: string) => {
  const response = await apiClient.delete(endpoint);
  return response.data;
};