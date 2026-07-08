import { useEffect } from "react";
import { embedDashboard } from "@superset-ui/embedded-sdk";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user } = useAuth();

  useEffect(() => {
    async function loadDashboard() {
      try {
        const response = await fetch(
          "http://127.0.0.1:8000/superset/guest-token"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch guest token");
        }

        const { token } = await response.json();

        const container = document.getElementById("superset-container");

        container.innerHTML = "";

        await embedDashboard({
          id: "2cd0038d-126b-4684-b0cf-53f1a2e5bb86",

          supersetDomain: "http://127.0.0.1:8088",

          mountPoint: container,

          fetchGuestToken: () => Promise.resolve(token),

          dashboardUiConfig: {
            hideTitle: false,
            hideChartControls: true,
            hideTab: false,
            filters: {
              expanded: true,
            },
          },

          iframeSandboxExtras: [
            "allow-same-origin",
            "allow-scripts",
            "allow-popups",
            "allow-forms",
          ],
        });

        // Increase iframe size after it loads
        setTimeout(() => {
          const iframe = container.querySelector("iframe");

          if (iframe) {
            iframe.style.width = "100%";
            iframe.style.height = "1400px";
            iframe.style.border = "none";
          }
        }, 1000);
      } catch (err) {
        console.error("Superset Error:", err);
      }
    }

    loadDashboard();
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-6">
          {/* Welcome Card */}
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
            <h2 className="text-3xl font-bold text-blue-600">
              Welcome, {user?.full_name}
            </h2>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <p className="text-gray-500">Email</p>
                <p className="font-semibold">{user?.email}</p>
              </div>

              <div>
                <p className="text-gray-500">Department</p>
                <p className="font-semibold">{user?.department}</p>
              </div>

              <div>
                <p className="text-gray-500">Joining Date</p>
                <p className="font-semibold">{user?.joining_date}</p>
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <div className="bg-white rounded-xl shadow p-5">
              <h3 className="text-gray-600">Total Employees</h3>
              <p className="text-3xl font-bold text-blue-600 mt-2">120</p>
            </div>

            <div className="bg-white rounded-xl shadow p-5">
              <h3 className="text-gray-600">Active Projects</h3>
              <p className="text-3xl font-bold text-green-600 mt-2">18</p>
            </div>

            <div className="bg-white rounded-xl shadow p-5">
              <h3 className="text-gray-600">Attendance</h3>
              <p className="text-3xl font-bold text-orange-600 mt-2">95%</p>
            </div>

            <div className="bg-white rounded-xl shadow p-5">
              <h3 className="text-gray-600">Tasks Completed</h3>
              <p className="text-3xl font-bold text-purple-600 mt-2">42</p>
            </div>
          </div>

          {/* Superset Dashboard */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-3xl font-bold mb-6 text-gray-700">
              Sales Analytics Dashboard
            </h2>

            <div
              id="superset-container"
              style={{
                width: "100%",
                minHeight: "1400px",
                height: "1400px",
                overflow: "hidden",
              }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;