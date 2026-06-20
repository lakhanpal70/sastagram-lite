
import authSlice  from "./authSlice.js";
import postSlice from "./postSlice.js";
// Temporary reducer (you can replace later with authSlice, postSlice, etc.)
// const dummyReducer = (state = {}, action) => state;

// const store = configureStore({
//   reducer: {
//     dummy: dummyReducer,
//   },
// });


import { configureStore ,combineReducers } from '@reduxjs/toolkit'
import {
 
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import socketSlice from './socketSlice.js';
import chatSlice from "./chatSlice.js";
import rtnSlice from "./rtnSlice.js";


const rootReducer = combineReducers({
    auth:authSlice,
    post:postSlice,
    socketio:socketSlice,
    chat:chatSlice,
    realTimeNotification:rtnSlice
})
const persistConfig = {
  key: 'root',
  version: 1,
  storage,
}

const persistedReducer = persistReducer(persistConfig, rootReducer)

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export default store;
