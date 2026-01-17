const AnswersList = ({ answers }) => {
  const answerListItems = answers.map((answer) => (
    <li key={answer.id}>{answer.answer}
      <span className='answersList-author'>{answer.user.username}</span>
    </li>
  ));

  return (
    <div className='answersList'>
      <ul>{answerListItems}</ul>
      <p>Come back tomorrow for a new prompt!</p>
    </div>
  );
};

export default AnswersList;
