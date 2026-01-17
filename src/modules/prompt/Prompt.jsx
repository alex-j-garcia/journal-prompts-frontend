import JournalEntry from '@/modules/prompt/components/JournalEntry';
import usePrompt from '@/modules/prompt/hooks/usePrompt';

const Prompt = ({ user, }) => {
  const {
    prompt: dailyPrompt,
    setPrompt,
    isLoading,
  } = usePrompt(user);

  if (isLoading) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      {dailyPrompt.content ? <h2>{dailyPrompt.content}</h2> : ''}
      <JournalEntry prompt={{ dailyPrompt, setPrompt, user }} />
    </div>
  );
}

export default Prompt;
