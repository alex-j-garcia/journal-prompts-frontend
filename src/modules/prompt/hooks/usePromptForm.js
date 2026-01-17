import { useState } from 'react';
import useWordCount from '@/modules/prompt/hooks/useWordCount';
import answersService from '@/services/answers';

const usePromptForm = ({ dailyPrompt, setPrompt, user }) => {
  const [answer, setAnswer] = useState('');
  const [wordCount, setWordCount] = useWordCount();

  const updateAnswer = (changeEvent) => {
    const answer = changeEvent.target.value;
    setAnswer(answer);
    setWordCount(answer);
  };

  const submitAnswer = async (submitEvent) => {
    submitEvent.preventDefault();

    try {
      const allPromptAnswers = await answersService.addPromptAnswer({
        user,
        answer,
        promptId: dailyPrompt.id,
      });

      setAnswer('');
      setWordCount('');
      setPrompt({ ...dailyPrompt, answers: allPromptAnswers });
    } catch (error) {
      console.log(`Error submitting answer: ${error}`)
    }
  };

  return {
    answer,
    wordCount,
    updateAnswer,
    submitAnswer,
  };
};

export default usePromptForm;
