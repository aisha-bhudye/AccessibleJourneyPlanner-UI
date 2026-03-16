import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { API_URL } from '../constants'

export const shortestPathApi = createApi({
  reducerPath: 'shortestPathApi',
  baseQuery: fetchBaseQuery({
    // If API_URL.SHORTEST_PATH is a full URL, baseUrl can be empty.
    // If it's relative (e.g. '/api/shortest-path'), set baseUrl to your server origin.
    baseUrl: API_URL.BASE,
  }),
  endpoints: (builder) => ({
    getShortestPath: builder.query({
      query: ({ fromStationId, toStationId }) => ({
        url: API_URL.SHORTEST_PATH,
        method: 'POST',
        body: { fromStationId, toStationId },
      }),
    }),
  }),
})

export const { useGetShortestPathQuery } = shortestPathApi