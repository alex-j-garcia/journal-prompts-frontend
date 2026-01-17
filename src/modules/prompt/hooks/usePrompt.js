import { useState, useEffect } from 'react';
import useLocalStorage from '@/modules/prompt/hooks/useLocalStorage';
import promptsService from '@/services/prompts';
import answersService from '@/services/answers';

const usePrompt = (user) => {
  const [prompt, setPrompt] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [_isRefetch, setIsRefetch] = useState(false);
  const [localEntries, setLocalEntries] = useLocalStorage();

  // const setActivePrompt = async () => {
  //   setIsLoading(true);

  //   try {
  //     const prompt = await fetchPrompt();
      
  //     // Unregistered users who've answered prompt are shown modified prompt
  //     if (!user && Object.hasOwn(localEntries, prompt.id)) {
  //       const freshAnswers = await answersService.getPromptAnswers(prompt.id);
  //       const currentPromptUpdate = {
  //         ...prompt,
  //         answers: freshAnswers
  //       };
        
  //       setPrompt({ ...currentPromptUpdate });

  //       setLocalEntries({
  //         ...localEntries,
  //         [prompt.id]: currentPromptUpdate,
  //       });
  //     } else {
  //       // All users that haven't answered are shown prompt as-is.
  //       // If a registered user's answered, payload includes answers
  //       setPrompt(prompt);
  //     }
  //   } catch (exception) {
  //     console.log(`Error fetching prompt: ${exception.name}: ${exception.message}`);
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  const setActivePromptWithAnswers = async () => {
    setIsRefetch(false);

    try {
      if (user) {
        const data = await fetchPrompt();
        setPrompt(data);
      } else {
        const currentPromptAnswers = await answersService.getPromptAnswers(prompt.id);
        const newData = { ...prompt, answers: currentPromptAnswers };
        setLocalEntries({
          ...localEntries,
          [prompt.id]: newData
        });
        setPrompt(newData);
      }
    } catch (exception) {
      console.log(`Error refetching prompt: ${exception.name}: ${exception.message}`);
    }
  };

  useEffect(() => {
    setIsLoading(true);
    
    const fetchPrompt = async () => {
      try {
        const prompt = await promptsService.getActivePrompt(user);
        setPrompt(prompt);
      } catch (error) {
        console.log(`Error fetching prompt: ${error}`);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPrompt();
  }, []);

  // const triggerRefetch = () => {
  //   setIsRefetch(true);
  // };

  return { 
    prompt,
    setPrompt,
    isLoading,
    // triggerRefetch,
  };
};

export default usePrompt;
