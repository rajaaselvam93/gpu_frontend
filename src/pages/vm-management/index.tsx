import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Form, Modal, Button, Table } from "react-bootstrap";
import SideNavBar from "../../components/Sidebar-left/sideBar";
import TopNav from "../../components/top-nav";
import Footer from "../../components/footer";
import Select from "react-select";
import DatePickerComponent from "../../components/datepicker";
// import LineChart from "../../components/chart";
import CategoryChart from "../../components/chart/dashboard_category_chart";
import {
  LineChart,
  Line,
  ResponsiveContainer,
  Tooltip
} from "recharts";
import Pagination from "react-bootstrap/Pagination";

const dataSample = [
  { time: "00h", value: 30 },
  { time: "04h", value: 45 },
  { time: "08h", value: 60 },
  { time: "12h", value: 50 },
  { time: "16h", value: 70 },
  { time: "20h", value: 65 },
  { time: "24h", value: 80 },
];

const ExploreVM = () => {
    const [showFirst, setShowFirst] = useState(false);
    const [showSecond, setShowSecond] = useState(false);
  
    const handleOpenFirst = () => setShowFirst(true);
    const handleCloseFirst = () => setShowFirst(false);
  
    const handleOpenSecond = () => {
      setShowFirst(false);  // Close first modal
      setShowSecond(true);  // Open second modal
    };
  
    const handleCloseSecond = () => setShowSecond(false);
  
  const Type = [
    { value: 'Wellbeing', label: 'Wellbeing' },
    { value: 'Activity', label: 'Activity' },
    { value: 'Sleep Quality', label: 'Sleep Quality' },
    { value: 'Steps', label: 'Steps' },
    { value: 'Active Hours', label: 'Active Hours' }
  ];

  const Country = [
    { value: 'Afghanistan', label: 'Afghanistan' },
    { value: 'Åland Islands', label: 'Åland Islands' },
    { value: 'Albania', label: 'Albania' },
    { value: 'Algeria', label: 'Algeria' },
    { value: 'Andorra', label: 'Andorra' }
  ];

  
  
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  

  return (
    <>
      <TopNav />   
          <div className="d-flex align-items-stretch">
            <SideNavBar />
            <div className="page-content pb-4">

              <div className="pageTitleWrap mb-4">
                  <div className="pageTitle">
                    <h5>VM Management</h5>
                    <p>Manage your active GPU instances, control state, and monitor usage</p>
                  </div>
                  <div className="managementWrap">
                    <div className="search-filter-bar">
                      <input
                        type="text"
                        placeholder='Search VM by name...'
                        className="search-input"
                      />
                    </div>

                    <select className="filter-select">
                      <option value="All"> All</option>
                      <option value="Running">Running</option>
                      <option value="Stopped">Stopped</option>
                    </select>

                    <select className="filter-select">
                      <option value="All">All</option>
                      <option value=" RTX 4090 "> RTX 4090 </option>
                      <option value="A100">A100</option>
                      <option value="V100">V100</option>
                    </select>

                    <button className="create-btn">Create VM</button>
                  </div>
              </div>

              <div className="row vm-grid-view">
                <div className="vm-grid">
                      <div className="vm-card">
                        <h4>VM-Render01</h4>
                        <p><strong>GPU:</strong> RTX 4090</p>
                        <p><strong>vCPU:</strong> 12 | <strong>RAM:</strong> 48 GB</p>
                        <p><strong>Cost/hr:</strong> $2.50</p>
                        <p><strong>Status:</strong> <span className="status running">Running</span></p>

                        {/* <div className="vm-actions">
                          <button>Start</button>
                          <button>Stop</button>
                          <button>Pause</button>
                          <button className="delete">Delete</button>
                        </div> */}
                        <div className="btn-Block">
                            <button className="btn btn-state playBtnActive">
                                <svg xmlns="http://www.w3.org/2000/svg" className=" mr-2" fill="none" viewBox="0 0 24 24" width="20" height="20" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z"></path>
                                </svg>
                                Start
                            </button>
                            <button className="btn btn-state">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" width="20" height="20" className="mr-2">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5"></path>
                                </svg>
                                Pause
                            </button>
                            <button className="btn btn-state">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" width="20" height="20" className="mr-2">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M5.25 7.5A2.25 2.25 0 017.5 5.25h9a2.25 2.25 0 012.25 2.25v9a2.25 2.25 0 01-2.25 2.25h-9a2.25 2.25 0 01-2.25-2.25v-9z"></path>
                                </svg>
                                Stop
                            </button>
                            <button className="btn btn-state">
                              Delete
                            </button> 
                    </div>

                        <div className="usage-chart">
                          <div className="chart-label">GPU Utilization (last 24h)</div>
                          <ResponsiveContainer height={50}>
                            <LineChart data={dataSample}>
                              <Tooltip cursor={false}  />
                              <Line
                                type="monotone"
                                dataKey="value"
                                stroke="#007bff"
                                strokeWidth={2} 
                              />
                            </LineChart>
                          </ResponsiveContainer>
                        </div>
                      </div>

                      <div className="vm-card">
                        <h4>VM-Render01</h4>
                        <p><strong>GPU:</strong> RTX 4090</p>
                        <p><strong>vCPU:</strong> 12 | <strong>RAM:</strong> 48 GB</p>
                        <p><strong>Cost/hr:</strong> $2.50</p>
                        <p><strong>Status:</strong> <span className="status running">Running</span></p>

                        {/* <div className="vm-actions">
                          <button>Start</button>
                          <button>Stop</button>
                          <button>Pause</button>
                          <button className="delete">Delete</button>
                        </div> */}
                        <div className="btn-Block">
                            <button className="btn btn-state playBtnActive">
                                <svg xmlns="http://www.w3.org/2000/svg" className=" mr-2" fill="none" viewBox="0 0 24 24" width="20" height="20" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z"></path>
                                </svg>
                                Start
                            </button>
                            <button className="btn btn-state">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" width="20" height="20" className="mr-2">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5"></path>
                                </svg>
                                Pause
                            </button>
                            <button className="btn btn-state">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" width="20" height="20" className="mr-2">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M5.25 7.5A2.25 2.25 0 017.5 5.25h9a2.25 2.25 0 012.25 2.25v9a2.25 2.25 0 01-2.25 2.25h-9a2.25 2.25 0 01-2.25-2.25v-9z"></path>
                                </svg>
                                Stop
                            </button>
                            <button className="btn btn-state">
                              Delete
                            </button> 
                    </div>

                        <div className="usage-chart">
                          <div className="chart-label">GPU Utilization (last 24h)</div>
                          <ResponsiveContainer height={50}>
                            <LineChart data={dataSample}>
                              <Tooltip cursor={false} />
                              <Line
                                type="monotone"
                                dataKey="value"
                                stroke="#007bff"
                                strokeWidth={2}
                              />
                            </LineChart>
                          </ResponsiveContainer>
                        </div>
                      </div>

                      <div className="vm-card">
                        <h4>VM-Render01</h4>
                        <p><strong>GPU:</strong> RTX 4090</p>
                        <p><strong>vCPU:</strong> 12 | <strong>RAM:</strong> 48 GB</p>
                        <p><strong>Cost/hr:</strong> $2.50</p>
                        <p><strong>Status:</strong> <span className="status running">Running</span></p>

                        {/* <div className="vm-actions">
                          <button>Start</button>
                          <button>Stop</button>
                          <button>Pause</button>
                          <button className="delete">Delete</button>
                        </div> */}
                          <div className="btn-Block">
                            <button className="btn btn-state playBtnActive">
                                <svg xmlns="http://www.w3.org/2000/svg" className=" mr-2" fill="none" viewBox="0 0 24 24" width="20" height="20" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z"></path>
                                </svg>
                                Start
                            </button>
                            <button className="btn btn-state">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" width="20" height="20" className="mr-2">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5"></path>
                                </svg>
                                Pause
                            </button>
                            <button className="btn btn-state">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" width="20" height="20" className="mr-2">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M5.25 7.5A2.25 2.25 0 017.5 5.25h9a2.25 2.25 0 012.25 2.25v9a2.25 2.25 0 01-2.25 2.25h-9a2.25 2.25 0 01-2.25-2.25v-9z"></path>
                                </svg>
                                Stop
                            </button>
                            <button className="btn btn-state">
                              Delete
                            </button> 
                    </div>

                        <div className="usage-chart">
                          <div className="chart-label">GPU Utilization (last 24h)</div>
                          <ResponsiveContainer height={50}>
                            <LineChart data={dataSample}>
                              <Tooltip cursor={false}  />
                              <Line
                                type="monotone"
                                dataKey="value"
                                stroke="#007bff"
                                strokeWidth={2}
                              />
                            </LineChart>
                          </ResponsiveContainer>
                        </div>
                      </div>

                      <div className="vm-card">
                        <h4>VM-Render01</h4>
                        <p><strong>GPU:</strong> RTX 4090</p>
                        <p><strong>vCPU:</strong> 12 | <strong>RAM:</strong> 48 GB</p>
                        <p><strong>Cost/hr:</strong> $2.50</p>
                        <p><strong>Status:</strong> <span className="status running">Running</span></p>

                        {/* <div className="vm-actions">
                          <button>Start</button>
                          <button>Stop</button>
                          <button>Pause</button>
                          <button className="delete">Delete</button>
                        </div> */}
                        <div className="btn-Block">
                            <button className="btn btn-state playBtnActive">
                                <svg xmlns="http://www.w3.org/2000/svg" className=" mr-2" fill="none" viewBox="0 0 24 24" width="20" height="20" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z"></path>
                                </svg>
                                Start
                            </button>
                            <button className="btn btn-state">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" width="20" height="20" className="mr-2">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5"></path>
                                </svg>
                                Pause
                            </button>
                            <button className="btn btn-state">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" width="20" height="20" className="mr-2">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M5.25 7.5A2.25 2.25 0 017.5 5.25h9a2.25 2.25 0 012.25 2.25v9a2.25 2.25 0 01-2.25 2.25h-9a2.25 2.25 0 01-2.25-2.25v-9z"></path>
                                </svg>
                                Stop
                            </button>
                            <button className="btn btn-state">
                              Delete
                            </button> 
                    </div>

                        <div className="usage-chart">
                          <div className="chart-label">GPU Utilization (last 24h)</div>
                          <ResponsiveContainer height={50}>
                            <LineChart data={dataSample}>
                              <Tooltip cursor={false}/>
                              <Line
                                type="monotone"
                                dataKey="value"
                                stroke="#007bff"
                                strokeWidth={2}
                              />
                            </LineChart>
                          </ResponsiveContainer>
                        </div>
                      </div>

                    
                    </div>
                    <div className="pagination-container">
                      <Pagination className="custom-pagination">
                        <Pagination.Prev />
                        <Pagination.Item active>{1}</Pagination.Item>
                        <Pagination.Item>{2}</Pagination.Item>
                        <Pagination.Item>{3}</Pagination.Item>
                        <Pagination.Next />
                      </Pagination>
                    </div>
                    </div>
              
              
              <Footer />
            </div>
          </div>
      
    </>
  );
};

export default ExploreVM;