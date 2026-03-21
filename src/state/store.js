import { configureStore } from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query'
import shortestPathReducer from './shortestPathSlice'
import { stationsApi } from '../queries/apiSlice'

// createApi generates a reducer + middleware that must be added to the store. [4](https://redux-toolkit.js.org/rtk-query/api/created-api/redux-integration)
export const store = configureStore({
  reducer: {
    shortestPath: shortestPathReducer,
    [stationsApi.reducerPath]: stationsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(stationsApi.middleware),
})

// Enables refetchOnFocus/refetchOnReconnect behaviors via listeners. [4](https://redux-toolkit.js.org/rtk-query/api/created-api/redux-integration)
setupListeners(store.dispatch)

export default store