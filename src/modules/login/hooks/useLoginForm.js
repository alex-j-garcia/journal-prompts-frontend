import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import loginService from '@/services/login';

const useLoginForm = (handleLogin) => {
  const [errors, setErrors] = useState([]);
  const [credentials, setCredentials] = useState({
    username: '',
    password: '',
  });

  const navigate = useNavigate();

  const login = async (submitEvent) => {
    submitEvent.preventDefault();

    try {
      const authenticationResponse = await loginService.getBearerToken(credentials);

      if (authenticationResponse.status !== 'OK') {
        const { data: errorMessage } = authenticationResponse;
        setErrors(() => [ errorMessage ]);
        return;
      }

      const { data: bearerToken } = authenticationResponse;
      handleLogin(bearerToken);
      navigate('/');
    } catch (error) {
      console.error(`Error while fetching bearer token: ${error}`);
    }
  };

  const updateCredentials = async (changeEvent) => {
    const { id, value } = changeEvent.target;
    setCredentials({ ...credentials, [id]: value,});
  };

  return {
    login,
    errors,
    credentials,
    updateCredentials,
  };
};

export default useLoginForm;
