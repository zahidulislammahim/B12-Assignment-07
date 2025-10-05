import React from "react";

const ResolveStatus = ({resolveTask}) => {

     const resolvedTask = resolveTask.filter(
    (task, index, self) =>
      index === self.findIndex((t) => t.id === task.id)
  );

  return (
    <div className='mx-5 md:ml-0 max-w-screen'>
      <h2 className="text-2xl font-bold text-[#34485a] mb-2">Resolved Task</h2>
      <div>
        
        {
        resolvedTask && resolvedTask.length > 0 ? (
          resolvedTask.map((resolvedData) => (
            <div key={resolvedData.id} className="bg-[#e0e7ff] p-5 rounded-lg mb-2">
              <h3 className="text-lg md:text-xl font-medium">
                {resolvedData.title}
              </h3>
            </div>
          ))
        ) : (
          <p className="text-[#627382]">No Resolved Tasks yet.</p>
        )}
      </div>
    </div>
  );
};

export default ResolveStatus;
 