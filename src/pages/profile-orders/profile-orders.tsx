import { selectOrderError, selectUserOrders, selectUserOrdersLoading } from '@selectors';
import { Preloader } from '@ui';
import { ProfileOrdersUI } from '@ui-pages';
import { useEffect } from 'react';

import { fetchUserOrders } from '@services/slices/orderSlice';
import { useDispatch, useSelector } from '@services/store';

export const ProfileOrders = (): React.JSX.Element => {
  const dispatch = useDispatch();
  const orders = useSelector(selectUserOrders);
  const isLoading = useSelector(selectUserOrdersLoading);
  const error = useSelector(selectOrderError);

  useEffect(() => {
    void dispatch(fetchUserOrders());
  }, [dispatch]);

  if (isLoading && !orders.length) return <Preloader />;
  if (error) return <p>{error}</p>;

  return <ProfileOrdersUI orders={orders} />;
};
