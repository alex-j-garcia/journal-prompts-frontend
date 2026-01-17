import { useState } from 'react';
import getWordCountFromText from '@/modules/prompt/api/getWordCount';

const useWordCount = () => {
  const [wordCount, setWordCount] = useState(0);

  const updateWordCount = (text) => {
    setWordCount(getWordCountFromText(text));
  };

  return [
    wordCount,
    updateWordCount,
  ];
};

export default useWordCount;
