export interface ITodo {
  id: number
  name: string
  description: string
  isCompleted: boolean
  priority: string
  dueDate: string | null
  createdAt: string
  updatedAt: string
  userId: number
  owner: { id: number; name: string }
  images: { id: number; url: string }[]
}

export interface IData {
  data: ITodo[]
  page: number
  pageSize: number
  totalCount: number
  totalPages: number
}