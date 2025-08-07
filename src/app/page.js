'use client';

import React, { useState } from 'react';

const Page = () => {
  const [task, setTask] = useState("");
  const [desc, setDesc] = useState("");
  const [maintask, setmaintask] = useState([]);

  const submithandler = (e) => {
    e.preventDefault();
    if (task.trim() === "" || desc.trim() === "") return;
    setmaintask([...maintask, { task, desc }]);
    setTask("");
    setDesc("");
  };

  const deletehandler = (i) => {
    let copytask = [...maintask];
    copytask.splice(i, 1);
    setmaintask(copytask);
  };

  return (
    <div className='min-h-screen bg-gray-100 px-4 py-6'>
      <h1 className='bg-zinc-900 text-white font-bold text-center p-6 text-3xl rounded-lg shadow-md'>
        📝 My Todo List
      </h1>

      <form
        onSubmit={submithandler}
        className='bg-white rounded-lg shadow-md p-6 max-w-3xl mx-auto mt-6 flex flex-col md:flex-row gap-4'
      >
        <input
          type='text'
          placeholder='Enter your task'
          className='border border-zinc-300 p-3 rounded-md flex-1'
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <input
          type='text'
          placeholder='Enter your description'
          className='border border-zinc-300 p-3 rounded-md flex-1'
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />
        <button
          type='submit'
          className='bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-2 rounded-md'
        >
          Add
        </button>
      </form>

      <div className='mt-8 max-w-3xl mx-auto'>
        {maintask.length === 0 ? (
          <p className='text-center text-gray-500 text-lg'>No tasks available.</p>
        ) : (
          <div className='space-y-4'>
            {maintask.map((t, i) => (
              <div
                key={i}
                className='bg-white rounded-lg shadow-sm p-4 border-l-4 border-blue-500 flex justify-between items-center'
              >
                <div>
                  <h3 className='text-xl font-bold text-zinc-800'>{t.task}</h3>
                  <p className='text-gray-600'>{t.desc}</p>
                </div>
                <button
                  onClick={() => deletehandler(i)}
                  className='text-red-600 hover:text-red-800 font-medium'
                >
                  ❌ Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Page;

