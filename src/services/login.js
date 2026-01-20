import api from '@/services/api';
import constants from '@/constants';

const getBearerToken = async (credentials) => {
  try {
    const { data: bearerToken } = await api.post(constants.ENDPOINTS.LOGIN, credentials);
    return {
      status: 'OK',
      data: bearerToken,
    };
  } catch (error) {
    const { message } = error.response.data;
    return {
      status: 'ERROR',
      data: message,
    }
  }
};

export default {
  getBearerToken
};
