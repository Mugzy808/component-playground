import React from "react";

export interface ListItem {
  id: number;
  content: string;
}

interface AddNewItemFormProps {
  list: ListItem[];
  setList: React.Dispatch<React.SetStateAction<ListItem[]>>;
}

export default function AddNewItemForm({ list, setList }: AddNewItemFormProps) {
  const [textBox, setTextBox] = React.useState<string>("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newList: ListItem[] = [
      ...list,
      {
        id: Math.random(), // fine for demo
        content: textBox,
      },
    ];

    setList(newList);
    setTextBox("");
  }

  return (
    <div className="flex items-center m-4">
      <form onSubmit={handleSubmit}>
        <label htmlFor="new-list-form-input">New item:</label>

        <div className="row">
          <input
            className="bg-slate-500 text-slate-50 "
            required
            id="new-list-form-input"
            type="text"
            value={textBox}
            onChange={(event) => {
              setTextBox(event.target.value);
            }}
          />
          <button
            className="bg-blue-500 px-4 py-2 rounded-lg m-4"
            type="submit"
          >
            Add
          </button>
        </div>
      </form>
    </div>
  );
}
