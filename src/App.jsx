import { useState } from "react";

function App() {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')

  const [task, setTask] = useState([ ])

  const submitHandler = (e) => {
    e.preventDefault()

    const copyTask = [...task]
    copyTask.push({title, details})
    setTask(copyTask)

    setTitle('')
    setDetails('')
  }

  const deleteNote = (idx) => {
    const copyTask = [...task]

    copyTask.splice(idx, 1)

    setTask(copyTask)
  }

  return (
  <div className="h-screen lg:flex bg-gray-900 text-white">
    <form onSubmit={(e) => {
        submitHandler(e)
      }}
    className="flex gap-4 lg:w-1/2 flex-col items-star p-10">

      <h1 className="text-4xl font-bold">Add Notes</h1>

      {/* 1st input for heading */}
      <input 
      type="text" 
      placeholder="Enter Notes Heading" 
      className="px-5 w-full py-2 font-medium outline-none border-2 rounded"
      value={title}
      onChange={(e) => {
      setTitle(e.target.value)
      }}
      />

      {/* detailed input */}
      <textarea 
      type="text" 
      className="px-5 w-full h-32 py-2 font-medium outline-none flex flex-row items-start border-2 rounded"
      placeholder="Write Details here"
      value={details}
      onChange={(e) => {
      setDetails(e.target.value)
      }}
      />

      <button className="bg-white active:scale-95 w-full font-medium outline-none text-black px-5 py-2 border-2 rounded">Add Notes</button>

      <img className=" rotate-y-180 h-52" src="https://th.bing.com/th/id/OIP.vTvczb_rYBjizS1fldoPkAHaHa?w=164&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" alt="" />

    </form>

    <div className="lg:w-1/2 lg:border-l-2 p-10">
      <h1 className="text-4xl font-bold">Recent Notes</h1>
      <div className="flex flex-wrap items-start justify-start gap-5 mt-5 h-[90%] overflow-auto">
        {task.map(function(ele, idx) {
          return <div key={idx} className="flex flex-col items-start justify-between relative h-52 w-40 bg-cover rounded-xl pt-9 pb-4 px-4 text-black bg-[url('https://static.vecteezy.com/system/resources/previews/013/869/651/original/blank-sticky-note-reminder-paper-png.png')]">
            <div>
              <h3 className="leading-tight text-lg font-bold">{ele.title}</h3>
              <p className="mt-4 leading-tight text-xs text-gray-500 font-semibol">{ele.details}</p>
            </div>
            <button onClick={() => {
              deleteNote(idx)
            }} className="w-full cursor-pointer active:scale-95 bg-red-500 text-white text-xs rounded font-bold py-1">Delete</button>
        </div>
        })}
      </div>
    </div>
  </div>
  )
}

export default App; 