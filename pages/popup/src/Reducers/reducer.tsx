import { combineReducers } from 'redux';
import passwordReducer from './passwordReducer';

const rootReducer = combineReducers({
  passwordReducer: passwordReducer,
});

const appReducer = (state: any, action: any) => {
  if (action.type === 'RESET_STATE') {
    state = undefined;
  }
  return rootReducer(state, action);
};

export default appReducer;
