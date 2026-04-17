import { createSlice } from '@reduxjs/toolkit'

const simpleFormSlice = createSlice({
  name: 'simpleForm',
  initialState: {
    columns: {}, 
  },
  reducers: {
    setSimpleSearchParams(state, action) {
      const { columnId, fromStationId, toStationId, simpleFormOption} = action.payload
      state.columns[columnId] = { fromStationId, toStationId, simpleFormOption}
    },
    resetSimpleSearchParams(state, action) {
      const { columnId } = action.payload
      state.columns[columnId] = null
    },
  },
})

export const { setSimpleSearchParams, resetSimpleSearchParams } = simpleFormSlice.actions

// Selector — takes columnId as argument
export const simpleSearchParams = (columnId) => (state) =>
  state.simpleForm.columns[columnId] ?? null

export default simpleFormSlice.reducer