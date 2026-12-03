import { selectUserError, selectUserLoading } from '@selectors';
import { LoginUI } from '@ui-pages';
import { type SyntheticEvent, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { loginUser } from '@services/slices/userSlice';
import { useDispatch, useSelector } from '@services/store';

import type { TLocationState } from '../../utils/types';
import type { TLoginData } from '@api';

export const Login = (): React.JSX.Element => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const locationState = location.state as TLocationState | null;
  const error = useSelector(selectUserError);
  const isLoading = useSelector(selectUserLoading);

  const handleSubmit = (event: SyntheticEvent): void => {
    event.preventDefault();

    const data: TLoginData = { email, password };

    void dispatch(loginUser(data))
      .unwrap()
      .then(() => {
        const from = locationState?.from?.pathname ?? '/';
        void navigate(from, { replace: true });
      })
      .catch(() => undefined);
  };

  return (
    <LoginUI
      errorText={isLoading ? 'Выполняется вход...' : (error ?? '')}
      email={email}
      setEmail={setEmail}
      password={password}
      setPassword={setPassword}
      handleSubmit={handleSubmit}
    />
  );
};
