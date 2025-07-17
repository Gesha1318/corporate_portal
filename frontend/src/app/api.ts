import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const api = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: '/api/',
    prepareHeaders: (headers) => {
      const token = localStorage.getItem('token');
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getDocuments: builder.query({
      query: (sectionId) => `documents/?section=${sectionId}`,
    }),
    uploadDocument: builder.mutation({
      query: (body) => ({
        url: 'documents/',
        method: 'POST',
        body,
      }),
    }),
  }),
});

export const { useGetDocumentsQuery, useUploadDocumentMutation } = api;