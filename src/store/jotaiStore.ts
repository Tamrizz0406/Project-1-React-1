import { atom } from "jotai";

interface User {
  id: number;
  name: string;
  age: number;
}

export const usersAtom = atom<User[]>([{ id: 1, name: "Ali", age: 20 }]);

export const deleteUserAtom = atom(null, (get, set, id: number) => {
  set(usersAtom, get(usersAtom).filter((el) => el.id !== id));
});

export const addUserAtom = atom(null, (get, set, user: User) => {
  set(usersAtom, [...get(usersAtom), user]);
});

export const editUserAtom = atom(null, (get, set, user: User) => {
  set(usersAtom, get(usersAtom).map((el) => (el.id === user.id ? user : el)));
});