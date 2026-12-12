import { Button } from "@/components/ui/button";
import { useUserStore } from "@/store/store";
import { useState } from "react";

const Zustand = () => {
  const data = useUserStore((state) => state.data);
  const deleteUser = useUserStore((state) => state.deleteUser);
  const addUser = useUserStore((state) => state.addUser);
  const [modalAdd, setModalAdd] = useState(false);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const editUser = useUserStore((state) => state.editUser);
  const [modalEdit, setModalEdit] = useState(false);
  const [editName, setEditName] = useState("");
  const [editAge, setEditAge] = useState("");
  const [editId, setEditId] = useState(0);

  const [search, setSearch] = useState("");

  return (
    <div className="max-w-[1200px] m-auto">
      <Button onClick={() => setModalAdd(true)} variant="default">
        Add New User
      </Button>
      <input
        className="ml-4 rounded-lg border border-gray-300 px-3 py-2"
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="grid grid-cols-3 gap-10 py-10">
        {data
          .filter((el) => el.name.toLowerCase().includes(search.toLowerCase()))
          .map((el) => {
            return (
              <div key={el.id} className="border-2 p-4">
                <h1 className="text-3xl">{el.name}</h1>
                <h1 className="font-bold">{el.age}</h1>
                <Button variant="destructive" onClick={() => deleteUser(el.id)}>
                  Delete
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => {
                    setEditId(el.id);
                    setEditName(el.name);
                    setEditAge(el.age);
                    setModalEdit(true);
                  }}
                >
                  Edit
                </Button>
              </div>
            );
          })}
      </div>

      {modalAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form
            className="w-full max-w-sm flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-xl"
            onSubmit={(e) => {
              e.preventDefault();
              addUser({ id: Date.now(), name: name, age: Number(age) });
              setName("");
              setAge("");
              setModalAdd(false);
            }}
          >
            <h2 className="text-2xl font-bold">Add New User</h2>

            <input
              className="rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              type="text"
              placeholder="Name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              className="rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              type="number"
              placeholder="Age"
              required
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />

            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setModalAdd(false)}
              >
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
              editUser({ id: editId, name: editName, age: Number(editAge) });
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
              <Button
                type="button"
                variant="outline"
                onClick={() => setModalEdit(false)}
              >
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

export default Zustand;
