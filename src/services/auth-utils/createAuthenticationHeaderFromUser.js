const createAuthenticationHeaderFromUser = (user) => {
  if (!user) {
    return {
      authorization: null,
    }
  }

  return {
    authorization: `Bearer ${user.token}`,
  };
};

export default createAuthenticationHeaderFromUser;
