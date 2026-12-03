import { selectUserError, selectUserLoading } from '@selectors';
import { RegisterUI } from '@ui-pages';
import { type SyntheticEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { registerUser } from '@services/slices/userSlice';
import { useDispatch, useSelector } from '@services/store';

import type { TRegisterData } from '@api';

export const Register = (): React.JSX.Element => {
  const [userName, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const error = useSelector(selectUserError);
  const isLoading = useSelector(selectUserLoading);

  const handleSubmit = (event: SyntheticEvent): void => {
    event.preventDefault();

    const data: TRegisterData = { name: userName, email, password };

    void dispatch(registerUser(data))
      .unwrap()
      .then(() => {
        void navigate('/', { replace: true });
      })
      .catch(() => undefined);
  };

  return (
    <RegisterUI
      errorText={isLoading ? 'Выполняется регистрация...' : (error ?? '')}
      email={email}
      userName={userName}
      password={password}
      setEmail={setEmail}
      setPassword={setPassword}
      setUserName={setUserName}
      handleSubmit={handleSubmit}
    />
  );
};
