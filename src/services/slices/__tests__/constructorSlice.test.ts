import constructorReducer, {
  addIngredient,
  clearConstructor,
  moveIngredient,
  removeIngredient,
  setBun,
} from '../constructorSlice';

import type {
  TConstructorIngredient,
  TConstructorState,
  TIngredient,
} from '@utils-types';

const mockBun: TIngredient = {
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
};

const mockFilling: TIngredient = {
  _id: 'main-1',
  name: 'Мясо бессмертных моллюсков Protostomia',
  type: 'main',
  proteins: 30,
  fat: 20,
  carbohydrates: 40,
  calories: 300,
  price: 90,
  image: 'main.png',
  image_large: 'main-large.png',
  image_mobile: 'main-mobile.png',
};

const mockFillingThird: TIngredient = {
  ...mockFilling,
  _id: 'main-3',
  name: 'Сыр с плесенью',
};

const initialState: TConstructorState = {
  bun: null,
  ingredients: [],
};

const filledState: TConstructorState = {
  bun: { ...mockBun, id: 'bun-constructor-id' },
  ingredients: [
    { ...mockFilling, id: 'filling-1' },
    { ...mockFilling, _id: 'main-2', id: 'filling-2' },
    { ...mockFillingThird, id: 'filling-3' },
  ] as TConstructorIngredient[],
};

describe('constructorSlice reducer', () => {
  it('возвращает начальное состояние при неизвестном экшене', () => {
    expect(constructorReducer(undefined, { type: 'UNKNOWN' })).toEqual(initialState);
  });

  it('устанавливает булку при вызове setBun', () => {
    const result = constructorReducer(initialState, setBun(mockBun));

    expect(result.bun).toMatchObject(mockBun);
    expect(result.bun?.id).toEqual(expect.any(String));
    expect(result.ingredients).toEqual([]);
  });

  it('добавляет начинку при вызове addIngredient', () => {
    const result = constructorReducer(initialState, addIngredient(mockFilling));

    expect(result.ingredients).toHaveLength(1);
    expect(result.ingredients[0]).toMatchObject(mockFilling);
    expect(result.ingredients[0].id).toEqual(expect.any(String));
  });

  it('удаляет начинку по id при вызове removeIngredient', () => {
    const result = constructorReducer(filledState, removeIngredient('filling-1'));

    expect(result.ingredients).toHaveLength(2);
    expect(result.ingredients.map((ingredient) => ingredient.id)).toEqual([
      'filling-2',
      'filling-3',
    ]);
  });

  it('перемещает начинку и сохраняет полный порядок ингредиентов', () => {
    const result = constructorReducer(filledState, moveIngredient({ from: 0, to: 2 }));

    expect(result.ingredients.map((ingredient) => ingredient.id)).toEqual([
      'filling-2',
      'filling-3',
      'filling-1',
    ]);

    expect(result.ingredients.map((ingredient) => ingredient.name)).toEqual([
      'Мясо бессмертных моллюсков Protostomia',
      'Сыр с плесенью',
      'Мясо бессмертных моллюсков Protostomia',
    ]);
  });

  it('очищает конструктор при вызове clearConstructor', () => {
    const result = constructorReducer(filledState, clearConstructor());

    expect(result).toEqual(initialState);
  });
});
