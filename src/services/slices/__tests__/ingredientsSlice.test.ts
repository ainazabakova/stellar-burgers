import ingredientsReducer, { fetchIngredients } from '../ingredientsSlice';

import type { TIngredient } from '@utils-types';

const mockIngredients: TIngredient[] = [
  {
    _id: 'bun-1',
    name: 'Краторная булка N-200i',
    type: 'bun',
    proteins: 80,
    fat: 24,
    carbohydrates: 53,
    calories: 420,
    price: 1255,
    image: 'bun.png',
    image_large: 'bun-large.png',
    image_mobile: 'bun-mobile.png',
  },
];

describe('ingredientsSlice reducer', () => {
  it('возвращает начальное состояние при неизвестном экшене', () => {
    expect(ingredientsReducer(undefined, { type: 'UNKNOWN' })).toEqual({
      ingredients: [],
      isLoading: false,
      error: null,
    });
  });

  it('устанавливает isLoading при fetchIngredients.pending', () => {
    const state = {
      ingredients: mockIngredients,
      isLoading: false,
      error: 'Предыдущая ошибка',
    };

    const action = fetchIngredients.pending('request-id', undefined);

    expect(ingredientsReducer(state, action)).toEqual({
      ingredients: mockIngredients,
      isLoading: true,
      error: null,
    });
  });

  it('сохраняет ингредиенты при fetchIngredients.fulfilled', () => {
    const state = {
      ingredients: [],
      isLoading: true,
      error: null,
    };

    const action = fetchIngredients.fulfilled(mockIngredients, 'request-id', undefined);

    expect(ingredientsReducer(state, action)).toEqual({
      ingredients: mockIngredients,
      isLoading: false,
      error: null,
    });
  });

  it('сохраняет ошибку при fetchIngredients.rejected', () => {
    const state = {
      ingredients: mockIngredients,
      isLoading: true,
      error: null,
    };

    const action = fetchIngredients.rejected(
      new Error('Request failed'),
      'request-id',
      undefined,
      'Не удалось загрузить ингредиенты'
    );

    expect(ingredientsReducer(state, action)).toEqual({
      ingredients: mockIngredients,
      isLoading: false,
      error: 'Не удалось загрузить ингредиенты',
    });
  });
});
