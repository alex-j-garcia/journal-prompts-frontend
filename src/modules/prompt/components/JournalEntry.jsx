import PromptForm from '@/modules/prompt/components/PromptForm';
import AnswersList from '@/modules/common/components/AnswersList';

const JournalEntry = ({ prompt }) => {
  const { dailyPrompt, setPrompt, user } = prompt;

  return (
    <>
      {dailyPrompt.answers && dailyPrompt.answers.length
        ? <AnswersList answers={dailyPrompt.answers} />
        : <PromptForm prompt={prompt} /> 
      }
    </>
    
  );
};

export default JournalEntry;
