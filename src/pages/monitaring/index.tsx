import { useState } from "react";
import { Form, Modal, Button, Table } from "react-bootstrap";
import SideNavBar from "../../components/Sidebar-left/sideBar";
import TopNav from "../../components/top-nav";
import Footer from "../../components/footer";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const Monitoring = () => {
  const [showFirst, setShowFirst] = useState(false);
  const [showSecond, setShowSecond] = useState(false);
  const handleOpenFirst = () => setShowFirst(true);
  const handleCloseFirst = () => setShowFirst(false);
  const handleOpenSecond = () => {
    setShowFirst(false);
    setShowSecond(true);
  };
  const handleCloseSecond = () => setShowSecond(false);

  const generateData = () =>
    Array.from({ length: 8 }, (_, i) => ({
      time: `${i}:00`,
      value: Math.floor(Math.random() * 100),
    }));

  const gpuData = generateData();
  const cpuData = generateData();
  const memoryData = generateData();

  const instances = [
    { name: "VM-Render01", gpu: "RTX 4090", status: "Running", uptime: "12h 21m" },
    { name: "VM-TrainA", gpu: "A100", status: "Running", uptime: "2d 4h" },
    { name: "VM-Test01", gpu: "V100", status: "Paused", uptime: "—" },
  ];

  const alerts = [
    { message: "High GPU Memory on VM-TrainA — 92% usage", type: "warning" },
    { message: "VM-Test01 stopped unexpectedly — resolved", type: "success" },
  ];

  const renderLineChart = (title: string, data: any[], color: string) => (
    <div className="chart mb-4">
      <h6 className="utility-title">{title}</h6>
      <ResponsiveContainer  height={200} >
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#444" />
          <XAxis dataKey="time" stroke="#aaa" />
          <YAxis stroke="#aaa" />
          <Tooltip
            contentStyle={{
              backgroundColor: "#2a2a40",
              border: "1px solid #555",
              color: "#fff",
            }}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );

  return (
    <>
      <TopNav />
      <div className="d-flex align-items-stretch">
        <SideNavBar />
        <div className="page-content pb-4">
          <div className="pageTitleWrap mb-4">
            <div className="pageTitle">
              <h5>Monitoring & Management</h5>
              <p>Track performance, resource usage, and instance health in real time</p>
            </div>
            <div className="managementWrap">
              <select className="filter-select">
                <option value="All">All</option>
                <option value="RTX 4090">RTX 4090</option>
                <option value="A100">A100</option>
                <option value="V100">V100</option>
              </select>

              <select className="filter-select">
                <option value="All">All</option>
                <option value="1hr">1hr</option>
                <option value="24hr">24hr</option>
                <option value="7d">7 days</option>
                <option value="30d">30 days</option>
              </select>

              <button className="create-btn">Export</button>
            </div>
          </div>

          <div className="live-metrics mb-5">
            {renderLineChart("GPU Utilization (%)", gpuData, "#4e79a7")}
            {renderLineChart("CPU Utilization (%)", cpuData, "#f28e2b")}
            {renderLineChart("Memory Usage (GB)", memoryData, "#59a14f")}
          </div>

          <div className="active-instances">
            <h5 className="instances-title mb-4">Active Instances</h5>
            <Table bordered hover responsive className="instances-table">
              <thead>
                <tr>
                  <th>VM Name</th>
                  <th>GPU Type</th>
                  <th>Status</th>
                  <th>Uptime</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {instances.map((vm) => (
                  <tr key={vm.name}>
                    <td>{vm.name}</td>
                    <td>{vm.gpu}</td>
                    <td>
                      {vm.status === "Running" ? (
                        <span className="text-success">Running</span>
                      ) : (
                        <span className="text-warning">Paused</span>
                      )}
                    </td>
                    <td>{vm.uptime}</td>
                    <td>
                      {vm.status === "Running" ? (
                        <div className="btn-Block">
                            <button className="btn btn-state playBtnActive">
                                <svg xmlns="http://www.w3.org/2000/svg" className=" mr-2" fill="none" viewBox="0 0 24 24" width="20" height="20" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z"></path>
                                </svg>
                                Restart
                            </button>
                            <button className="btn btn-state">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" width="20" height="20" className="mr-2">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5"></path>
                                </svg>
                                Stop
                            </button>
                    </div>
                      ) : (
                       <div className="btn-Block">
                            <button className="btn btn-state playBtnActive">
                                <svg xmlns="http://www.w3.org/2000/svg" className=" mr-2" fill="none" viewBox="0 0 24 24" width="20" height="20" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z"></path>
                                </svg>
                                Start
                            </button>
                            <button className="btn btn-state">
                              Delete
                            </button> 
                    </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>

          <div className="alerts-logs mb-5">
            <h5 className="alert-Title">Alerts & Logs</h5>
            <div className="alerts mb-3">
              {alerts.map((a, i) => (
                <div
                  key={i}
                  className={`alert-item ${
                    a.type === "warning" ? "alert-warning" : "alert-success"
                  }`}
                >
                  {a.type === "warning" } {a.message}
                </div>
              ))}
            </div>
            <Button variant="secondary">View Detailed Logs</Button>
          </div>

          <Footer />
        </div>
      </div>
    </>
  );
};

export default Monitoring;
