import axios from 'axios';
import constants from '@/constants';

const api = axios.create({
  baseURL: constants.ENDPOINTS.BASE_URL
});

export default api;
