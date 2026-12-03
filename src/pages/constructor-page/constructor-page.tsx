import { selectIngredientsLoading, selectIngredientsError } from '@selectors';
import { Preloader } from '@ui';
import { ConstructorPageUI } from '@ui-pages';

import { useSelector } from '@services/store';

export const ConstructorPage = (): React.JSX.Element => {
  const isLoading = useSelector(selectIngredientsLoading);
  const error = useSelector(selectIngredientsError);

  if (isLoading) {
    return <Preloader />;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return <ConstructorPageUI isIngredientsLoading={false} />;
};
