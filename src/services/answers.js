import api from '@/services/api';
import createAuthenticationHeaderFromUser from '@/modules/common/utils/createAuthenticationHeaderFromUser';
import constants from '@/constants';

const addPromptAnswer = async (promptAnswer) => {
  const { answer, promptId, user } = promptAnswer;
  const requestBody = { answer, promptId };
  const authenticationHeader = createAuthenticationHeaderFromUser(user);
  
  try {
    const { data: newAnswer } = await api.post(constants.ENDPOINTS.ANSWERS, requestBody, authenticationHeader);
    return newAnswer;
  } catch (error) {
    console.log(error.response.data);
  }
};

const getPromptAnswers = async (promptId) => {
  const { data: promptAnswers } = await api.get(constants.ENDPOINTS.ANSWER_BY_ID.find(promptId));
  return promptAnswers;
};

export default {
  addPromptAnswer,
  getPromptAnswers,
}
