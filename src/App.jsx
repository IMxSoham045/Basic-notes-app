import React, { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    const newTask = [...task];
    newTask.push({ title, details });
    setTask(newTask);
    // console.log(task);

    setTitle("");
    setDetails("");
  };

  const deleteNote = (index) => {
    // console.log("Note Deleted");
    const deleteTask = [...task]
    deleteTask.splice(index, 1)
    // console.log(index);
    setTask(deleteTask)
  }

  return (
    <div className="h-screen bg-black text-white lg:flex">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex lg:w-1/2 gap-5 flex-col items-start p-10"
      >
        <h1 className="text-4xl font-bold">Add Notes</h1>
        <input
          className="px-5 py-2 border-2 rounded w-full outline-none font-medium"
          type="text"
          placeholder="Enter Notes Heading"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />
        <textarea
          className="px-5 py-2 h-32 border-2 rounded w-full outline-none font-medium"
          type="text"
          placeholder="Write Details"
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
        />
        <button className="bg-white text-black px-5 py-3 rounded w-full outline-none font-medium">
          Add Note
        </button>
      </form>

      <div className="lg:w-1/2 lg:border-l-2 p-10">
        <h1 className="text-4xl font-bold">Recent Notes</h1>
        <div className="flex flex-wrap items-start gap-5 mt-5 overflow-auto h-[90%]">
          {task.map((elem, index) => {
            return (
              <div
                key={index}
                 className="relative flex justify-between flex-col items-start h-52 w-40 rounded-2xl text-black pt-9 pb-5 px-4 bg-cover bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]" >
                <div>
                  <h3 className="text-lg leading-tight font-bold">{elem.title}</h3>
                  <p className="mt-4 text-xs leading-tight font-semibold text-gray-600">{elem.details}</p>
                </div>
                <button 
                onClick={()=> {
                    deleteNote(index)
                }}
                className="w-full bg-red-600 py-1 text-xs text-white rounded font-bold cursor-pointer">Delete</button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
