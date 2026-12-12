import { Button } from "@/components/ui/button";
import type { RootState } from "@/store/storeRedux";
import { addUser, deleteUser, editUser } from "@/store/userSlice";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const Redux = () => {
  const data = useSelector((state: RootState) => state.users.data);
  const dispatch = useDispatch();

  const [search, setSearch] = useState("");

  const [modalAdd, setModalAdd] = useState(false);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  const [modalEdit, setModalEdit] = useState(false);
  const [editId, setEditId] = useState(0);
  const [editName, setEditName] = useState("");
  const [editAge, setEditAge] = useState("");

  return (
    <div className="max-w-[1200px] m-auto py-6">
      <div className="flex gap-4">
        <Button onClick={() => setModalAdd(true)}>Add New User</Button>
        <input
          className="rounded-lg border border-gray-300 px-3 py-2"
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-3 gap-10 py-10">
        {data
          .filter((el) => el.name.toLowerCase().includes(search.toLowerCase()))
          .map((el) => (
            <div key={el.id} className="border-2 rounded-xl p-4">
              <h1 className="text-3xl">{el.name}</h1>
              <h1 className="font-bold">{el.age}</h1>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => {
                    setEditId(el.id);
                    setEditName(el.name);
                    setEditAge(String(el.age));
                    setModalEdit(true);
                  }}
                >
                  Edit
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => dispatch(deleteUser(el.id))}
                >
                  Delete
                </Button>
              </div>
            </div>
          ))}
      </div>

      {modalAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form
            className="w-full max-w-sm flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-xl"
            onSubmit={(e) => {
              e.preventDefault();
              dispatch(addUser({ id: Date.now(), name: name, age: Number(age) }));
              setName("");
              setAge("");
              setModalAdd(false);
            }}
          >
            <h2 className="text-2xl font-bold">Add New User</h2>
            <input
              className="rounded-lg border border-gray-300 px-3 py-2"
              type="text"
              placeholder="Name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              className="rounded-lg border border-gray-300 px-3 py-2"
              type="number"
              placeholder="Age"
              required
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setModalAdd(false)}>
                Cancel
              </Button>
              <Button type="submit">Save</Button>
            </div>
          </form>
        </div>
      )}

      {modalEdit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form
            className="w-full max-w-sm flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-xl"
            onSubmit={(e) => {
              e.preventDefault();
              dispatch(editUser({ id: editId, name: editName, age: Number(editAge) }));
              setModalEdit(false);
            }}
          >
            <h2 className="text-2xl font-bold">Edit User</h2>
            <input
              className="rounded-lg border border-gray-300 px-3 py-2"
              type="text"
              required
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
            />
            <input
              className="rounded-lg border border-gray-300 px-3 py-2"
              type="number"
              required
              value={editAge}
              onChange={(e) => setEditAge(e.target.value)}
            />
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setModalEdit(false)}>
                Cancel
              </Button>
              <Button type="submit">Save</Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Redux;