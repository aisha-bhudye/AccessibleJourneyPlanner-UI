import { createSlice } from '@reduxjs/toolkit'

const shortestPathSlice = createSlice({
  name: 'shortestPath',
  initialState: {
    columns: {}, // { [columnId]: { fromStationId, toStationId } | null }
  },
  reducers: {
    setSelectedStations(state, action) {
      const { columnId, fromStationId, toStationId } = action.payload
      state.columns[columnId] = { fromStationId, toStationId }
    },
    resetSelectedStations(state, action) {
      const { columnId } = action.payload
      state.columns[columnId] = null
    },
  },
})

export const { setSelectedStations, resetSelectedStations } = shortestPathSlice.actions

// Selector — takes columnId as argument
export const selectedStations = (columnId) => (state) =>
  state.shortestPath.columns[columnId] ?? null

export default shortestPathSlice.reducer