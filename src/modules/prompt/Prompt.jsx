import JournalEntry from '@/modules/prompt/components/JournalEntry';
import ErrorComponent from '@/modules/common/components/ErrorComponent/ErrorComponent';
import usePrompt from '@/modules/prompt/hooks/usePrompt';

const Prompt = ({ user, }) => {
  const {
    prompt: dailyPrompt,
    setPrompt,
    error,
    isLoading,
  } = usePrompt(user);

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <ErrorComponent error={error} />;
  }

  return (
    <div>
      <h2>{dailyPrompt.content}</h2>
      <JournalEntry prompt={{ dailyPrompt, setPrompt, user }} />
    </div>
  );
}

export default Prompt;
