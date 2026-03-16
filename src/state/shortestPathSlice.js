import { createSlice } from '@reduxjs/toolkit'

export const shortestPathSlice = createSlice({
  name: 'shortestPath',
  initialState: {
    selectedStations: {}
  },
  reducers: {
    setSelectedStations: (state, action) => {
      // Redux Toolkit allows us to write "mutating" logic in reducers. It
      // doesn't actually mutate the state because it uses the immer library,
      // which detects changes to a "draft state" and produces a brand new
      // immutable state based off those changes
      state.value = action.payload
    },
    resetSelectedStations: (state) => {
      state.value = {
        selectedStations: {}
      }
    },
  },
})

export const { setSelectedStations, resetSelectedStations } = shortestPathSlice.actions

// The function below is called a selector and allows us to select a value from
// the state. Selectors can also be defined inline where they're used instead of
// in the slice file. For example: `useSelector((state) => state.counter.value)`
export const selectedStations = (state) => state.shortestPath.value

export default shortestPathSlice.reducer
