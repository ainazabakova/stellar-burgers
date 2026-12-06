import type { RootState } from '../store';

export const selectIngredients = (
  state: RootState
): RootState['ingredients']['ingredients'] => state.ingredients.ingredients;

export const selectIngredientsLoading = (
  state: RootState
): RootState['ingredients']['isLoading'] => state.ingredients.isLoading;

export const selectIngredientsError = (
  state: RootState
): RootState['ingredients']['error'] => state.ingredients.error;

export const selectFeed = (state: RootState): RootState['feed'] => state.feed;

export const selectCurrentOrder = (
  state: RootState
): RootState['order']['currentOrder'] => state.order.currentOrder;

export const selectOrderModalData = (
  state: RootState
): RootState['order']['orderModalData'] => state.order.orderModalData;

export const selectOrderLoading = (state: RootState): RootState['order']['isLoading'] =>
  state.order.isLoading;

export const selectOrderRequest = (
  state: RootState
): RootState['order']['orderRequest'] => state.order.orderRequest;

export const selectOrderError = (state: RootState): RootState['order']['error'] =>
  state.order.error;

export const selectUserOrders = (state: RootState): RootState['order']['userOrders'] =>
  state.order.userOrders;

export const selectUserOrdersLoading = (
  state: RootState
): RootState['order']['userOrdersLoading'] => state.order.userOrdersLoading;

export const selectUser = (state: RootState): RootState['user']['user'] =>
  state.user.user;

export const selectIsAuthenticated = (
  state: RootState
): RootState['user']['isAuthenticated'] => state.user.isAuthenticated;

export const selectIsAuthChecked = (
  state: RootState
): RootState['user']['isAuthChecked'] => state.user.isAuthChecked;

export const selectUserLoading = (state: RootState): RootState['user']['isLoading'] =>
  state.user.isLoading;

export const selectUserError = (state: RootState): RootState['user']['error'] =>
  state.user.error;

export const selectConstructorItems = (
  state: RootState
): RootState['burgerConstructor'] => state.burgerConstructor;
