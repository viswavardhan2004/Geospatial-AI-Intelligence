import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { IntelligenceCollection } from '../../types';

export const intelApi = createApi({
  reducerPath: 'intelApi',
  baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.VITE_API_URL || 'http://localhost:5000/api' }),
  tagTypes: ['OSINT', 'HUMINT', 'IMINT', 'Unified'],
  endpoints: (builder) => ({
    getUnifiedIntelligence: builder.query<IntelligenceCollection, { minLat?: number, maxLat?: number, minLng?: number, maxLng?: number, types?: string }>({
      query: (params) => ({
        url: '/intelligence/unified',
        params,
      }),
      providesTags: ['Unified'],
    }),
    ingestOSINT: builder.mutation<any, any>({
      query: (body) => ({
        url: '/osint/ingest',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Unified'],
    }),
    uploadHUMINT: builder.mutation<any, FormData>({
      query: (body) => ({
        url: '/humint/upload',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Unified'],
    }),
    uploadIMINT: builder.mutation<any, FormData>({
      query: (body) => ({
        url: '/imint/upload',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Unified'],
    }),
  }),
});

export const { 
  useGetUnifiedIntelligenceQuery, 
  useIngestOSINTMutation, 
  useUploadHUMINTMutation, 
  useUploadIMINTMutation 
} = intelApi;
