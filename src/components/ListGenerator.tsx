import React from "react";
import AddNewItemForm, { type ListItem } from "./AddNewItemForm";

export default function ListGenerator() {
  const [list, setList] = React.useState<ListItem[]>([]);

  return (
    <div className="w-full max-w-5xl h-80 flex flex-col items-center justify-between bg-green-600 rounded-3xl border-2 border-slate-100">
      <div className="list-wrapper">
        {list.length > 0 && (
          <ol className="shopping-list">
            {list.map(({ id, content }) => (
              <li key={id}>{content}</li>
            ))}
          </ol>
        )}
      </div>

      <AddNewItemForm list={list} setList={setList} />
    </div>
  );
}
