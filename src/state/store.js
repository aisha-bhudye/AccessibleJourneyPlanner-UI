import { configureStore } from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query'
import { stationsApi } from '../queries/apiSlice'
import shortestPathReducer from './shortestPathSlice'
import allStopsShortestPathReducer from './allStopsShortestPathSlice'

// createApi generates a reducer + middleware that must be added to the store. [4](https://redux-toolkit.js.org/rtk-query/api/created-api/redux-integration)
export const store = configureStore({
  reducer: {
    shortestPath: shortestPathReducer,
    allStopsShortestPath: allStopsShortestPathReducer,
    [stationsApi.reducerPath]: stationsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(stationsApi.middleware),
})

// Enables refetchOnFocus/refetchOnReconnect behaviors via listeners. [4](https://redux-toolkit.js.org/rtk-query/api/created-api/redux-integration)
setupListeners(store.dispatch)

export default store