import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import type { IData } from "./user"

export const todosApi = createApi({
  reducerPath: "todos",
  baseQuery: fetchBaseQuery({ baseUrl: "https://to-dos-api.softclub.tj/api/todos" }),
  tagTypes: ["Todos"],
  endpoints: (builder) => ({
    getTodos: builder.query<IData, null>({
      query: () => "",
      providesTags: ["Todos"],
    }),
    deleteTodos: builder.mutation<null, number>({
      query: (id) => ({
        url: `/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Todos"],
    }),
    addTodos: builder.mutation<unknown,{name: string}>({
      query: (newUser) => ({
        url: ``,
        method: "POST",
        body: newUser
      }),
      invalidatesTags: ["Todos"],
    }),

    editTodos: builder.mutation<unknown, { id: number; formData: FormData }>({
  query: ({ id, formData }) => ({
    url: `/${id}`,
    method: "PUT",
    body: formData,
  }),
  invalidatesTags: ["Todos"],
}),
    getTodoFull: builder.infiniteQuery<IData, null, number>({
      infiniteQueryOptions: {
        initialPageParam: 1,
        getNextPageParam: (lastPage, allPages, lastPageParam) =>
          lastPageParam < lastPage.totalPages ? lastPageParam + 1 : undefined,
      },
      query: ({ pageParam }) => `?page=${pageParam}`,
      providesTags: ["Todos"],
    }),
  }),
})

export const {
  useGetTodosQuery,
  useDeleteTodosMutation,
  useGetTodoFullInfiniteQuery,
  useAddTodosMutation,
  useEditTodosMutation
} = todosApi