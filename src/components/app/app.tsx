import { AppHeader, IngredientDetails, Modal, OrderInfo } from '@components';
import {
  ConstructorPage,
  Feed,
  ForgotPassword,
  Login,
  NotFound404,
  Profile,
  ProfileOrders,
  Register,
  ResetPassword,
} from '@pages';
import {
  selectIngredients,
  selectIngredientsError,
  selectIngredientsLoading,
} from '@selectors';
import { Preloader } from '@ui';
import { useEffect } from 'react';
import { Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';

import { fetchIngredients } from '@services/slices/ingredientsSlice';
import { checkUserAuth } from '@services/slices/userSlice';
import { useDispatch, useSelector } from '@services/store';

import { ProtectedRoute } from '../protected-route/protected-route';

import type { TLocationState } from '../../utils/types';
import type { AppContentProps } from './type';

import '../../index.css';

import styles from './app.module.css';

const IngredientModal = (): React.JSX.Element => {
  const navigate = useNavigate();
  const location = useLocation();
  const locationState = location.state as TLocationState | null;

  const handleClose = (): void => {
    if (locationState?.background) {
      void navigate(-1);
    } else {
      void navigate('/', { replace: true });
    }
  };

  return (
    <Modal title="Детали ингредиента" onClose={handleClose}>
      <IngredientDetails />
    </Modal>
  );
};

const OrderModal = ({ profile = false }: { profile?: boolean }): React.JSX.Element => {
  const navigate = useNavigate();
  const location = useLocation();
  const locationState = location.state as TLocationState | null;
  const { number } = useParams();

  const handleClose = (): void => {
    if (locationState?.background) {
      void navigate(-1);
    } else {
      void navigate(profile ? '/profile/orders' : '/feed', {
        replace: true,
      });
    }
  };

  return (
    <Modal title={`Заказ №${number}`} onClose={handleClose}>
      <OrderInfo />
    </Modal>
  );
};

const IngredientPage = (): React.JSX.Element => (
  <main className={styles.detailPageWrap}>
    <h1 className={`text text_type_main-large mb-5 ${styles.detailHeader}`}>
      Детали ингредиента
    </h1>
    <IngredientDetails />
  </main>
);

const OrderPage = (): React.JSX.Element => {
  const { number } = useParams();

  return (
    <main className={styles.detailPageWrap}>
      <h1 className={`text text_type_main-large mb-5 ${styles.detailHeader}`}>
        Заказ №{number}
      </h1>
      <OrderInfo />
    </main>
  );
};

const AppContent = ({
  ingredients,
  isLoading,
  error,
}: AppContentProps): React.JSX.Element => {
  const location = useLocation();
  const locationState = location.state as TLocationState | null;
  const background = locationState?.background;

  if (isLoading) {
    return <Preloader />;
  }

  if (error) {
    return <p className={styles.message}>Не удалось загрузить ингредиенты</p>;
  }

  if (ingredients.length === 0) {
    return <p className={styles.message}>Нет ингредиентов</p>;
  }

  return (
    <>
      <Routes location={background ?? location}>
        <Route path="/" element={<ConstructorPage />} />
        <Route path="/feed" element={<Feed />} />
        <Route path="/feed/:number" element={<OrderPage />} />
        <Route path="/ingredients/:id" element={<IngredientPage />} />
        <Route
          path="/login"
          element={
            <ProtectedRoute onlyUnAuth>
              <Login />
            </ProtectedRoute>
          }
        />
        <Route
          path="/register"
          element={
            <ProtectedRoute onlyUnAuth>
              <Register />
            </ProtectedRoute>
          }
        />
        <Route
          path="/forgot-password"
          element={
            <ProtectedRoute onlyUnAuth>
              <ForgotPassword />
            </ProtectedRoute>
          }
        />
        <Route
          path="/reset-password"
          element={
            <ProtectedRoute onlyUnAuth>
              <ResetPassword />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile/orders"
          element={
            <ProtectedRoute>
              <ProfileOrders />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile/orders/:number"
          element={
            <ProtectedRoute>
              <OrderPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFound404 />} />
      </Routes>

      {background && (
        <Routes>
          <Route path="/ingredients/:id" element={<IngredientModal />} />
          <Route path="/feed/:number" element={<OrderModal />} />
          <Route
            path="/profile/orders/:number"
            element={
              <ProtectedRoute>
                <OrderModal profile />
              </ProtectedRoute>
            }
          />
        </Routes>
      )}
    </>
  );
};

const App = (): React.JSX.Element => {
  const dispatch = useDispatch();
  const ingredients = useSelector(selectIngredients);
  const isLoading = useSelector(selectIngredientsLoading);
  const error = useSelector(selectIngredientsError);

  useEffect(() => {
    void dispatch(fetchIngredients());
    void dispatch(checkUserAuth());
  }, [dispatch]);

  return (
    <div className={styles.app}>
      <AppHeader />
      <AppContent ingredients={ingredients} isLoading={isLoading} error={error} />
    </div>
  );
};

export default App;
