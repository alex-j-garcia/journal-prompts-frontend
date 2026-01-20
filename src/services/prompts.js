import api from '@/services/api';
import createAuthenticationHeaderFromUser from '@/services/auth-utils/createAuthenticationHeaderFromUser';
import constants from '@/constants';

const getActivePrompt = async (user) => {
  const authenticationHeader = createAuthenticationHeaderFromUser(user);
  
  try {
    const { data: activePrompt } = await api.get(
      constants.ENDPOINTS.ACTIVE_PROMPT,
      {
        headers: { ...authenticationHeader },
      }
    );
    return activePrompt;
  } catch (error) {
    console.log(error.response.data);
  }
}

export default {
  getActivePrompt
};
