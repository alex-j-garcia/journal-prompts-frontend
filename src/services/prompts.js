import api from '@/services/api';
import createAuthenticationHeaderFromUser from '@/modules/common/utils/createAuthenticationHeaderFromUser';
import constants from '@/constants';

const getActivePrompt = async (user) => {
  const authenticationHeader = createAuthenticationHeaderFromUser(user);
  
  try {
    const { data: activePrompt } = await api.get(constants.ENDPOINTS.ACTIVE_PROMPT, authenticationHeader);
    return activePrompt;
  } catch (error) {
    console.log(error.response.data);
  }
}

export default {
  getActivePrompt
};
