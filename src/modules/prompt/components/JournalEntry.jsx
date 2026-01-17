import PromptForm from '@/modules/prompt/components/PromptForm';
import AnswersList from '@/modules/common/components/AnswersList';

const JournalEntry = ({ prompt }) => {
  const { answers } = prompt.dailyPrompt;

  return (
    <>
      {answers && answers.length
        ? <AnswersList answers={answers} />
        : <PromptForm prompt={prompt} /> 
      }
    </>
    
  );
};

export default JournalEntry;
