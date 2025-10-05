import React from 'react';
import { toast } from 'react-toastify';

const TaskStatus = ({ setResolveTask, selectTask, setData, setSelectTask}) => {
    const taskResolve = (removeData) => {
        const remove = selectTask.find((r) => r.id === removeData)
        if(!remove) return 
        setSelectTask((prev) => prev.filter((r) => r.id !== removeData))
        setResolveTask((prev) => [...prev, remove])
        setData((pervData) => pervData.filter((r) => r.id !== removeData))
        toast(`${remove.title} Task Remove...`)
    }

//       const selectedTask = selectTask.filter(
//     (task, index, self) =>
//       index === self.findIndex((t) => t.id === task.id)
//   );
    return (
        <div className='mx-5 md:ml-0 max-w-screen'>
            <h2 className="text-2xl font-bold text-[#34485a] mb-4">Task Status</h2>
            <div>
                {
                     selectTask.length > 0 ? (
                        selectTask.map((selectData) => (
                            <div key={selectData.id} className='bg-white p-5 rounded-lg mb-2'>
                                <h3 className="text-lg md:text-xl font-medium">{selectData.title}</h3>
                                <button className='w-full bg-green-600 text-white font-bold text-lg rounded-sm mt-2 py-2' onClick={() => taskResolve(selectData.id)}>
                                    Complete
                                </button>
                            </div>
                        ))
                    ) : (
                        <p className='text-[#627382]'>Select a ticket to add to Task Status.</p>
                    )
                }
            </div>
        </div>
    );
};

export default TaskStatus;