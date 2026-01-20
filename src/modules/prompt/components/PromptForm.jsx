import Button from '@/modules/common/components/Button';
import usePromptForm from '@/modules/prompt/hooks/usePromptForm';

const PromptForm = ({ prompt }) => {
  const {
    answer,
    wordCount,
    updateAnswer,
    submitAnswer,
  } = usePromptForm(prompt);

  return (
    <div>
      <form onSubmit={submitAnswer} className='journalEntry-form'>
        <label>Write a response to the prompt, then reflect on the answer to extract powerful insights:
          <textarea name='entry' value={answer} onChange={updateAnswer} />
        </label>

        <div className='journalEntry-wordCount'>
          <span>{`${wordCount}/150 words`}</span>
        </div>

        <Button type="submit">Submit</Button>
      </form>
    </div>
  );
};

export default PromptForm;
