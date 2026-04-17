import { createSlice } from '@reduxjs/toolkit'

const compareFormSlice = createSlice({
  name: 'compareForm',
  initialState: {
    columns: {}, // { [columnId]: { fromStationId, toStationId, weightsType } | null }
  },
  reducers: {
    setCompareSearchParams(state, action) {
      const { columnId, fromStationId, toStationId, weightType, resultType} = action.payload
      state.columns[columnId] = { fromStationId, toStationId, weightType, resultType}
    },
    resetCompareSearchParams(state, action) {
      const { columnId } = action.payload
      state.columns[columnId] = null
    },
  },
})

export const { setCompareSearchParams, resetCompareSearchParams } = compareFormSlice.actions

// Selector — takes columnId as argument
export const compareSearchParams = (columnId) => (state) =>
  state.compareForm.columns[columnId] ?? null

export default compareFormSlice.reducer