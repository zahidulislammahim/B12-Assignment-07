import React, { useEffect, useState } from "react";
import Navbar from "./Navbar/Navbar";
import "./index.css";
import CountSection from "./CountSection/CountSection";
import TaskArea from "./TaskArea/TaskArea";
import TaskStatus from "./TaskStatus/TaskStatus";
import Footer from "./Footer/Footer";
import ResolveStatus from "./ResolveStatus/ResolveStatus";
import { ToastContainer } from "react-toastify";

function App() {
  const [data, setData] = useState(null);
  const [selectTask, setSelectTask] = useState([]);
  const [resolveTask, setResolveTask] = useState([]);

  useEffect(() => {
    const fetchCustomerData = async () => {
      const res = await fetch("/Customer.json");
      const customerData = await res.json();
      setData(customerData);

      const initTask = customerData.filter((e) => e.status === "In-Progress");
      setSelectTask(initTask);
    };
    fetchCustomerData();
  }, []);

  if (!data) {
    return (
      <div className="flex justify-center items-center h-screen w-full">
        <span className="loading loading-bars loading-xl"></span>
      </div>
    );
  }

  return (
    <>
      <ToastContainer></ToastContainer>
      <Navbar />
      <CountSection
        progressCount={selectTask.length}
        resolvedCount={resolveTask.length}
      />
      <div className="flex flex-col md:flex-row gap-5 max-w-7xl mx-auto">
        <TaskArea
          data={data}
          setData={setData}
          selectTask={selectTask}
          setSelectTask={setSelectTask}
        />
        <div>
          <TaskStatus
            selectTask={selectTask}
            setSelectTask={setSelectTask}
            setData={setData}
            setResolveTask={setResolveTask}
          />
          <ResolveStatus resolveTask={resolveTask} />
        </div>
      </div>
      <Footer />
    </>
  );
}

export default App;