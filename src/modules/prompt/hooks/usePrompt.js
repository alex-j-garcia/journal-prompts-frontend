import { useState, useEffect, useRef } from 'react';
import promptsService from '@/services/prompts';

const usePrompt = (user) => {
  const [prompt, setPrompt] = useState({});
  const [error, setError] = useState(null); 
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    async function fetchActivePrompt() {
      try {
        const prompt = await promptsService.getActivePrompt(user);
        setPrompt(prompt);
      } catch (exception) {
        console.log(`Error fetching prompt: ${exception}`);
        setError(exception);
      } finally {
        setIsLoading(false);
      }
    };
    setIsLoading(true);
    fetchActivePrompt();
  }, []);

  return { 
    prompt,
    setPrompt,
    error,
    isLoading,
  };
};

export default usePrompt;
