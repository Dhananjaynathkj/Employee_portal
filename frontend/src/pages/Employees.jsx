import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { getEmployees } from "../services/authService";

function Employees() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await getEmployees();
      setEmployees(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">
        <Navbar />

        <div className="p-6">

          <h1 className="text-3xl font-bold text-blue-600 mb-6">
            Employee List
          </h1>

          <div className="bg-white rounded-xl shadow overflow-x-auto">

            <table className="w-full">

              <thead className="bg-blue-600 text-white">

                <tr>
                  <th className="p-3">Employee ID</th>
                  <th className="p-3">Full Name</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Department</th>
                  <th className="p-3">Phone</th>
                  <th className="p-3">Role</th>
                </tr>

              </thead>

              <tbody>

                {employees.map((emp) => (

                  <tr
                    key={emp.id}
                    className="border-b text-center hover:bg-gray-100"
                  >
                    <td className="p-3">{emp.employee_id}</td>
                    <td className="p-3">{emp.full_name}</td>
                    <td className="p-3">{emp.email}</td>
                    <td className="p-3">{emp.department}</td>
                    <td className="p-3">{emp.phone_number}</td>
                    <td className="p-3">{emp.role}</td>
                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Employees;