import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { API_URL } from '../constants'

export const stationsApi = createApi({
  
  reducerPath: 'stationsApi',
  baseQuery: fetchBaseQuery({
    // If API_URL.* are absolute URLs, baseUrl can be ''.
    baseUrl: API_URL.BASE,
  }), // fetchBaseQuery is the recommended lightweight HTTP client for RTK Query. [3](https://www.youtube.com/watch?v=TrvMgjCi5gI)
  endpoints: (builder) => ({
    getStations: builder.query({
      query: () => ({
        url: API_URL.STATIONS,
        method: 'GET',
      }),
    }),

    getCompareShortestPath: builder.query({
      query: ({ fromStationId, toStationId, weightType, resultType }) => ({
        url: API_URL.SHORTEST_PATH,
        method: 'POST',
        body: { fromStationId, toStationId, weightType, resultType },
      }),
    }),

    getSimpleShortestPath: builder.query({
      query: ({ fromStationId, toStationId, simpleFormOption }) => ({
        url: API_URL.SHORTEST_PATH,
        method: 'POST',
        body: { fromStationId, toStationId, simpleFormOption },
      }),
    }),

  }),
})

export const { useGetStationsQuery, useGetCompareShortestPathQuery, useGetSimpleShortestPathQuery} = stationsApi
