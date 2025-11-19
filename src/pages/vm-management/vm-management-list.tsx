import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Form, Modal, Button, Table, Dropdown } from "react-bootstrap";
import SideNavBar from "../../components/Sidebar-left/sideBar";
import TopNav from "../../components/top-nav";
import Footer from "../../components/footer";
import Select from "react-select";
import DatePickerComponent from "../../components/datepicker";
import LineChart from "../../components/chart";
import CategoryChart from "../../components/chart/dashboard_category_chart";




const ExploreListVM = () => {


  const [showFirst, setShowFirst] = useState(false);
  const [showSecond, setShowSecond] = useState(false);

  const handleOpenFirst = () => setShowFirst(true);
  const handleCloseFirst = () => setShowFirst(false);

  const handleOpenSecond = () => {
    setShowFirst(false);  // Close first modal
    setShowSecond(true);  // Open second modal
  };

  const handleCloseSecond = () => setShowSecond(false);

   const Ram = [
    { value: '16GB', label: '16GB' },
    { value: '16GB', label: '16GB' },
    { value: '64GB', label: '64GB' }
  ];

  const OS = [
    { value: 'Ubuntu 22.04', label: 'Ubuntu 22.04' },
    { value: 'Windows 11', label: 'Windows 11' },
    { value: 'CentOS 8', label: 'CentOS 8' }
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
      {/* {pageLoader === 1 && (
        <div className="pageLoader">
          <span className="spinner"></span>
        </div>
      )} */}


      <div className="d-flex align-items-stretch">
        <SideNavBar />
        <div className="page-content pb-4">

          <div className="pageTitleWrap mb-4">
            <div className="pageTitle">
              <h5>VM Management</h5>
              <p>Lorem ipsum is placeholder text commonly used</p>
            </div>
            <div className="btnWrap">
              <Button variant="outline-primary custom-btn" onClick={handleOpenFirst} >Create New VM  <i className="icon-plus-sign"></i></Button>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-3 col-md-6">
              <div className="card card-border">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="totalVMBlock">
                      <span className="vmIcon">
                        <svg stroke="currentColor" fill="none" stroke-width="1.5" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"></path>
                        </svg>
                      </span>

                      <div className="cont">
                        <span>Total VMs</span>
                        <h3>52</h3>
                      </div>
                    </div>
                    <div className="totalVMTag">
                      <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 20 20" aria-hidden="true" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd" d="M3.293 9.707a1 1 0 010-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L4.707 9.707a1 1 0 01-1.414 0z" clip-rule="evenodd"></path>
                      </svg>
                      <span>17.2%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="card card-border">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="totalVMBlock">
                      <span className="vmIcon bg-blue">
                        <svg stroke="currentColor" fill="none" stroke-width="1.5" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"></path>
                        </svg>
                      </span>

                      <div className="cont">
                        <span>Running VMs</span>
                        <h3>12</h3>
                      </div>
                    </div>
                    <div className="totalVMTag">
                      <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 20 20" aria-hidden="true" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd" d="M3.293 9.707a1 1 0 010-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L4.707 9.707a1 1 0 01-1.414 0z" clip-rule="evenodd"></path>
                      </svg>
                      <span>17.2%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="card card-border">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="totalVMBlock">
                      <span className="vmIcon bg-green">
                        <svg stroke="currentColor" fill="none" stroke-width="1.5" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"></path>
                        </svg>
                      </span>

                      <div className="cont">
                        <span>Stopped VMs</span>
                        <h3>5</h3>
                      </div>
                    </div>
                    <div className="totalVMTag">
                      <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 20 20" aria-hidden="true" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd" d="M3.293 9.707a1 1 0 010-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L4.707 9.707a1 1 0 01-1.414 0z" clip-rule="evenodd"></path>
                      </svg>
                      <span>17.2%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="card card-border">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="totalVMBlock">
                      <span className="vmIcon bg-red">
                        <svg stroke="currentColor" fill="none" stroke-width="1.5" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"></path>
                        </svg>
                      </span>

                      <div className="cont">
                        <span>Errors</span>
                        <h3>5</h3>
                      </div>
                    </div>
                    <div className="totalVMTag bg-l-red">
                      <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 20 20" aria-hidden="true" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd" d="M3.293 9.707a1 1 0 010-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L4.707 9.707a1 1 0 01-1.414 0z" clip-rule="evenodd"></path>
                      </svg>
                      <span>17.2%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="card card-border">
            <div className="card-header">
              <div className="card-title">
                <h5>VM List</h5>
              </div>
              <div className="tableSearchFilterWrap">
                <div className="tableSearch">
                  <input type="text" placeholder="Search by client " value="" />
                  <button className="searchBtn">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" aria-hidden="true" className="w-6 h-6">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"></path>
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <div className="card-body p-0">
              <div className="table-responsive">
                <Table>
                  <thead>
                    <tr>
                      <th>VM Name</th>
                      <th>VM ID	</th>
                      <th>GPU Core	</th>
                      <th>Ram</th>
                      <th>Region</th>
                      <th>Created Date</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <div className="d-flex align-items-center gap-3">
                            <strong className="color-white">Clutural VM</strong>
                        </div>
                      </td>
                      <td>K1D4DF222452	</td>
                      <td>10</td>
                      <td>12GB	</td>
                      <td>North America</td>
                      <td>10/08/2022	</td>
                      <td><span className="dotTag green">Running</span>	</td>
                      <td>
                        <div className="table-action">
                          <Dropdown>
                            <Dropdown.Toggle variant="link" id="dropdown-basic"><i className="icon-dots-v"></i></Dropdown.Toggle>

                            <Dropdown.Menu>
                              <Dropdown.Item href="#/action-1">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" height="1em" width="1em">
                                  <path stroke-linecap="round" stroke-linejoin="round" d="M14.25 9v6m-4.5 0V9M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                                Pause
                              </Dropdown.Item>
                              <Dropdown.Item href="#/action-1">
                                <svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                                  <path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path>
                                </svg>
                                Edit
                              </Dropdown.Item>
                              <Dropdown.Item href="#/action-1">
                                <svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                                  <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                                </svg>
                                Delete
                              </Dropdown.Item>
                            </Dropdown.Menu>
                          </Dropdown>
                        </div>
                      </td>
                    </tr>

                    <tr>
                      <td>
                        <div className="d-flex align-items-center gap-3">
                            <strong className="color-white">Virtual VM</strong>
                        </div>
                      </td>
                      <td>K1D4DF222452	</td>
                      <td>10</td>
                      <td>12GB	</td>
                      <td>North America</td>
                      <td>10/08/2022	</td>
                      <td><span className="dotTag red">Stop</span>	</td>
                      <td>
                        <div className="table-action">
                          <Dropdown>
                            <Dropdown.Toggle variant="link" id="dropdown-basic"><i className="icon-dots-v"></i></Dropdown.Toggle>

                            <Dropdown.Menu>
                              <Dropdown.Item href="#/action-1">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" height="1em" width="1em">
                                  <path stroke-linecap="round" stroke-linejoin="round" d="M14.25 9v6m-4.5 0V9M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                                Pause
                              </Dropdown.Item>
                              <Dropdown.Item href="#/action-1">
                                <svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                                  <path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path>
                                </svg>
                                Edit
                              </Dropdown.Item>
                              <Dropdown.Item href="#/action-1">
                                <svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                                  <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                                </svg>
                                Delete
                              </Dropdown.Item>
                            </Dropdown.Menu>
                          </Dropdown>
                        </div>
                      </td>
                    </tr>

                    <tr>
                      <td>
                        <div className="d-flex align-items-center gap-3">
                            <strong className="color-white">RABC VM</strong>
                        </div>
                      </td>
                      <td>K1D4DF222452	</td>
                      <td>10</td>
                      <td>12GB	</td>
                      <td>North America</td>
                      <td>10/08/2022	</td>
                      <td><span className="dotTag green">Running</span>	</td>
                      <td>
                        <div className="table-action">
                          <Dropdown>
                            <Dropdown.Toggle variant="link" id="dropdown-basic"><i className="icon-dots-v"></i></Dropdown.Toggle>

                            <Dropdown.Menu>
                              <Dropdown.Item href="#/action-1">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" height="1em" width="1em">
                                  <path stroke-linecap="round" stroke-linejoin="round" d="M14.25 9v6m-4.5 0V9M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                                Pause
                              </Dropdown.Item>
                              <Dropdown.Item href="#/action-1">
                                <svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                                  <path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path>
                                </svg>
                                Edit
                              </Dropdown.Item>
                              <Dropdown.Item href="#/action-1">
                                <svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                                  <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                                </svg>
                                Delete
                              </Dropdown.Item>
                            </Dropdown.Menu>
                          </Dropdown>
                        </div>
                      </td>
                    </tr>

                    <tr>
                      <td>
                        <div className="d-flex align-items-center gap-3">
                            <strong className="color-white">Sported VM</strong>
                        </div>
                      </td>
                      <td>K1D4DF222452	</td>
                      <td>10</td>
                      <td>12GB	</td>
                      <td>North America</td>
                      <td>10/08/2022	</td>
                      <td><span className="dotTag green">Running</span>	</td>
                      <td>
                        <div className="table-action">
                          <Dropdown>
                            <Dropdown.Toggle variant="link" id="dropdown-basic"><i className="icon-dots-v"></i></Dropdown.Toggle>

                            <Dropdown.Menu>
                              <Dropdown.Item href="#/action-1">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" height="1em" width="1em">
                                  <path stroke-linecap="round" stroke-linejoin="round" d="M14.25 9v6m-4.5 0V9M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                                Pause
                              </Dropdown.Item>
                              <Dropdown.Item href="#/action-1">
                                <svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                                  <path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path>
                                </svg>
                                Edit
                              </Dropdown.Item>
                              <Dropdown.Item href="#/action-1">
                                <svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                                  <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                                </svg>
                                Delete
                              </Dropdown.Item>
                            </Dropdown.Menu>
                          </Dropdown>
                        </div>
                      </td>
                    </tr>

                    <tr>
                      <td>
                        <div className="d-flex align-items-center gap-3">
                            <strong className="color-white">HMT VM</strong>
                        </div>
                      </td>
                      <td>K1D4DF222452	</td>
                      <td>10</td>
                      <td>12GB	</td>
                      <td>North America</td>
                      <td>10/08/2022	</td>
                      <td><span className="dotTag red">Stop</span>	</td>
                      <td>
                        <div className="table-action">
                          <Dropdown>
                            <Dropdown.Toggle variant="link" id="dropdown-basic"><i className="icon-dots-v"></i></Dropdown.Toggle>

                            <Dropdown.Menu>
                              <Dropdown.Item href="#/action-1">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" height="1em" width="1em">
                                  <path stroke-linecap="round" stroke-linejoin="round" d="M14.25 9v6m-4.5 0V9M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                                Pause
                              </Dropdown.Item>
                              <Dropdown.Item href="#/action-1">
                                <svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                                  <path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path>
                                </svg>
                                Edit
                              </Dropdown.Item>
                              <Dropdown.Item href="#/action-1">
                                <svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                                  <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                                </svg>
                                Delete
                              </Dropdown.Item>
                            </Dropdown.Menu>
                          </Dropdown>
                        </div>
                      </td>
                    </tr>
                    

                    

                  </tbody>
                </Table>
              </div>
            </div>

          </div>

  




          <Footer />
        </div>
      </div>



      <Modal className="mw-800" show={showFirst} onHide={handleCloseFirst} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            <h4>Create New VM</h4>
            <p>Lorem ipsum is placeholder text commonly used</p>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="row">
            <div className="col-lg-6">
              <div className="form-group">
                <label>VM Name</label>
                <input type="text" name="vm-name" placeholder="Enter VM Name" />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="form-group">
                <label>VM Template ID</label>
                <input type="text" name="template-id" placeholder="Enter ID" />
              </div>
            </div>
          </div>

        <div className="row">
          <div className="col-lg-6">
            <div className="form-group">
              <label>User Name</label>
              <input type="text" name="username" placeholder="Enter User Name" />
            </div>
          </div>
          <div className="col-lg-6">
            <div className="form-group">
              <label>VM Password</label>
              <input type="text" name="password" placeholder="Enter VM Password" />
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-6">
            <div className="form-group">
              <label>CPU Cores</label>
              <input type="text" name="core" placeholder="Enter CPU Core" />
            </div>
          </div>
          <div className="col-lg-6">
            <div className="form-group">
              <label>CPU Socket</label>
              <input type="text" name="socket" placeholder="Enter CPU Socket" />
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-6">
            <div className="form-group">
              <label>RAM</label>
              <div className="custom-select-wrap">
                <Select className="selectpicker z-index-99" placeholder="Select RAM" options={Ram} />
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="form-group">
              <label>Disk Capacity (GB)</label>
              <input type="text" name="capacity" placeholder="Enter Disk Capacity" />
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-6">
            <div className="form-group">
              <label>Operating System</label>
              <div className="custom-select-wrap">
                <Select className="selectpicker z-index-99" placeholder="Select RAM" options={OS} />
              </div>
            </div>
          </div>
          <div className="col-lg-6">
              <div className="form-group">
              <label>Region</label>
              <div className="custom-select-wrap">
                <Select className="selectpicker z-index-99" placeholder="Select Region" options={Country} />
              </div>
            </div>
          </div>
        </div>

        </Modal.Body>
        <Modal.Footer>
          <div className="btnWrap">
            <Button variant="outline-primary" onClick={handleCloseFirst}>
              Reset
            </Button>
            <Button variant="dark" onClick={handleOpenSecond}>
              Create VM
            </Button>
          </div>
        </Modal.Footer>
      </Modal>



      <Modal className="mw-630" show={showSecond} onHide={handleCloseSecond} centered>
        {/* <Modal.Header closeButton>
          <Modal.Title>Second Modal</Modal.Title>
        </Modal.Header> */}
        <Modal.Body>
          <div className="successBlock">
            <div className="ico">
              <i className="icon-success"></i>
            </div>
            <div className="cont">
              <h4>Success!</h4>
              <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been </p>
            </div>
          </div>

          <div className="btnWrap mt-4 pt-2 mb-3">
            <Button variant="outline-primary" onClick={handleCloseSecond}>Close</Button>
            <Button variant="dark" onClick={handleCloseSecond}>Okay</Button>
          </div>
        </Modal.Body>

      </Modal>







    </>
  );
};

export default ExploreListVM;