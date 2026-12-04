import {
  selectCurrentOrder,
  selectIngredients,
  selectOrderError,
  selectOrderLoading,
} from '@selectors';
import { Preloader, OrderInfoUI } from '@ui';
import { useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';

import { fetchOrderByNumber } from '@services/slices/orderSlice';
import { useDispatch, useSelector } from '@services/store';

import type { TIngredient } from '@utils-types';

export const OrderInfo = (): React.JSX.Element => {
  const { number } = useParams();
  const dispatch = useDispatch();
  const orderData = useSelector(selectCurrentOrder);
  const ingredients = useSelector(selectIngredients);
  const isLoading = useSelector(selectOrderLoading);
  const error = useSelector(selectOrderError);
  const orderNumber = Number(number);

  useEffect(() => {
    if (Number.isInteger(orderNumber) && orderNumber > 0) {
      void dispatch(fetchOrderByNumber(orderNumber));
    }
  }, [dispatch, orderNumber]);

  const orderInfo = useMemo(() => {
    if (!orderData || orderData.number !== orderNumber || !ingredients.length)
      return null;

    type TIngredientsWithCount = Record<string, TIngredient & { count: number }>;

    const ingredientsInfo = orderData.ingredients.reduce(
      (acc: TIngredientsWithCount, id) => {
        const ingredient = ingredients.find((item) => item._id === id);
        if (!ingredient) return acc;

        if (!acc[id]) acc[id] = { ...ingredient, count: 0 };
        acc[id].count += 1;
        return acc;
      },
      {}
    );

    const total = Object.values(ingredientsInfo).reduce(
      (sum, ingredient) => sum + ingredient.price * ingredient.count,
      0
    );

    return {
      ...orderData,
      ingredientsInfo,
      date: new Date(orderData.createdAt),
      total,
    };
  }, [orderData, orderNumber, ingredients]);

  if (!Number.isInteger(orderNumber) || orderNumber <= 0) {
    return <p>Заказ не найден</p>;
  }
  if (isLoading) return <Preloader />;
  if (error) return <p>{error}</p>;
  if (!orderInfo) return <Preloader />;

  return <OrderInfoUI orderInfo={orderInfo} />;
};
