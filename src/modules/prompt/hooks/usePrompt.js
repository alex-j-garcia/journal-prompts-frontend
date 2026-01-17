import { useState, useEffect, useRef } from 'react';
import promptsService from '@/services/prompts';

const usePrompt = (user) => {
  const [prompt, setPrompt] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    async function fetchActivePrompt() {
      try {
        const prompt = await promptsService.getActivePrompt(user);
        setPrompt(prompt);
      } catch (error) {
        console.log(`Error fetching prompt: ${error}`);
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
    isLoading,
  };
};

export default usePrompt;
