import { createSlice } from '@reduxjs/toolkit'

const shortestPathSlice = createSlice({
  name: 'shortestPath',
  initialState: {
    columns: {}, // { [columnId]: { fromStationId, toStationId, weightsType } | null }
  },
  reducers: {
    setSearchParams(state, action) {
      const { columnId, fromStationId, toStationId, weightType, resultType} = action.payload
      state.columns[columnId] = { fromStationId, toStationId, weightType, resultType}
    },
    resetSearchParams(state, action) {
      const { columnId } = action.payload
      state.columns[columnId] = null
    },
  },
})

export const { setSearchParams, resetSearchParams } = shortestPathSlice.actions

// Selector — takes columnId as argument
export const searchParams = (columnId) => (state) =>
  state.shortestPath.columns[columnId] ?? null

export default shortestPathSlice.reducer