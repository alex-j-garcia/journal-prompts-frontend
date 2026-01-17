import api from '@/services/api';
import constants from '@/constants';

const getBearerToken = async (credentials) => {
  try {
    const { data: bearerToken } = await api.post(constants.ENDPOINTS.LOGIN, credentials);
    return bearerToken;
  } catch (error) {
    console.log(error.response.data);
  }
};

export default {
  getBearerToken
};
