import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import type { IData, IUser } from "./user"

export const usersApi = createApi({
  reducerPath: "users",
  baseQuery: fetchBaseQuery({ baseUrl: "https://to-dos-api.softclub.tj/api/users" }),
  tagTypes: ["Users"],
  endpoints: (build) => ({
    getUsers: build.query<IData, null>({
      query: () => "",
      providesTags: ["Users"],
    }),
    deleteUser: build.mutation({
      query: (id: number) => ({
        url: `/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Users"],
    }),
    addUser: build.mutation<unknown, Omit<IUser, "id" | "createdAt">>({
      query: (newUser) => ({
        url: "",
        method: "POST",
        body: newUser,
      }),
      invalidatesTags: ["Users"],
    }),
    editUser: build.mutation<unknown, Omit<IUser, "createdAt">>({
      query: (user) => ({
        url: "",
        method: "PUT",
        body: user,
      }),
      invalidatesTags: ["Users"],
    }),
  }),
})

export const { useGetUsersQuery, useDeleteUserMutation, useAddUserMutation, useEditUserMutation } = usersApi