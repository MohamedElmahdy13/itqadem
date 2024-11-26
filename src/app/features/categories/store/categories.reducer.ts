import { createReducer, on } from '@ngrx/store';

import * as CategoriesActions from './categories.actions';

export interface State {
  catgories: any[];
  error: string | null;
}

const initialState: State = {
  catgories: [],
  error: null,
};

export const reducer = createReducer(
  initialState,
  on(CategoriesActions.catgories, (state) => ({ ...state }))
);
