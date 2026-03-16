import { configureStore } from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query'
import counterReducer from './counterSlice'
import shortestPathReducer from './shortestPathSlice' // if you have one
import { shortestPathApi } from '../queries/shortestPathAPI'

// createApi generates a reducer + middleware that must be added to the store. [4](https://redux-toolkit.js.org/rtk-query/api/created-api/redux-integration)
export const store = configureStore({
  reducer: {
    counter: counterReducer,
    shortestPath: shortestPathReducer,
    [shortestPathApi.reducerPath]: shortestPathApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(shortestPathApi.middleware),
})

// Enables refetchOnFocus/refetchOnReconnect behaviors via listeners. [4](https://redux-toolkit.js.org/rtk-query/api/created-api/redux-integration)
setupListeners(store.dispatch)

export default store