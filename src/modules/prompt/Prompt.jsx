import usePrompt from '@/modules/prompt/hooks/usePrompt';
import Layout from '@/modules/common/components/Layout';
import JournalEntry from '@/modules/prompt/components/JournalEntry';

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
    <Layout user={user} >
      <div>
        {dailyPrompt.content ? <h2>{dailyPrompt.content}</h2> : ''}
        <JournalEntry prompt={{ dailyPrompt, setPrompt, user }} />
      </div>
    </Layout>
  );
}

export default Prompt;
