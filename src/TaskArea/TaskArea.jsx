
import green from "../assets/green-circle.png";
import yellow from "../assets/yellow-circle.png";
import calender from "../assets/calendar.png";
import { toast } from "react-toastify";

const TaskArea = ({ setSelectTask ,data ,setData}) => {

 
  const taskSelected = (Customer) => {
    // alert("hello")
    // setSelectTask([...selectTask, Customer]);
    if(Customer.status === "Open"){
      const selectedUpdate = {...Customer, status:"In-Progress"}
      setData((task) => task.map((t) =>(t.id === Customer.id ? selectedUpdate : t)))
      setSelectTask((task) => [...task, selectedUpdate])
      toast(`${Customer.title} Task Added...`)
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-[#34485a] ml-4 md:ml-0">
        Coustomar Tickets
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5 mx-4 md:mx-0">
        {
          data.length > 0 ? (
            data.map((Customer) => (
          <div
            className="bg-white p-4 rounded-lg hover:shadow-lg"
            key={Customer.id}
            onClick={() => {
              taskSelected(Customer);
            }}
          >
            <div className="flex justify-between items-center ">
              <h3 className="text-lg md:text-md font-medium ">
                {Customer.title}
              </h3>
              <div
                className={`flex items-center gap-1 rounded-full px-3 py-1 ${
                  Customer.status === "Open" ? "bg-[#89F8CF]" : "bg-[#F8F3B9]"
                }`}
              >
                <img src={Customer.status === "Open" ? green : yellow} alt="" />
                <p>{Customer.status}</p>
              </div>
            </div>
            <p className="text-[#627382]">{Customer.description}</p>
            <div className="flex justify-between mt-1">
              <div className="flex gap-1">
                <p className="text-[#627382]">#{Customer.id}</p>
                <p
                  className={`${
                    Customer.priority === "HIGH-PRIORITY"
                      ? "text-red-700"
                      : Customer.priority === "MEDIUM-PRIORITY"
                      ? "text-[#d6c617]"
                      : "text-green-700"
                  }`}
                >
                  {Customer.priority}
                </p>
              </div>
              <div className="flex gap-1">
                <p className="text-[#627382]">{Customer.customer}</p>
                <div className="flex items-center gap-2">
                  <img src={calender} alt="" />
                  <p className=" ">{Customer.createdAt}</p>
                </div>
              </div>
            </div>
          </div>
        ))
          ) : (
            <div className="text-center">
              <p className="text-2xl font-bold">No Data Availabel</p>
            </div>
          )
        }
        
      </div>
    </div>
  );
};

export default TaskArea;
