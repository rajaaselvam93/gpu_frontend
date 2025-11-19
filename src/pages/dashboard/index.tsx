import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Form, Modal, Button, Table } from "react-bootstrap";
import SideNavBar from "../../components/Sidebar-left/sideBar";
import TopNav from "../../components/top-nav";
import Footer from "../../components/footer";
import Select from "react-select";
import DatePickerComponent from "../../components/datepicker";
import LineChart from "../../components/chart";
import CategoryChart from "../../components/chart/dashboard_category_chart";


const options = [
  { value: "Dashboard", label: "Dashboard" },
  { value: "Monitoring & Alerts", label: "Monitoring & Alerts" },
  { value: "Health Data", label: "Health Data" },
];

const Dashboard = () => {
  
  return (
    <>
      <TopNav />    
          <div className="d-flex align-items-stretch">
            <SideNavBar />
            <div className="page-content pb-4">
              <div className="pageTitleWrap">
                  <div className="pageTitle">
                    <h5>Dashboard Overview</h5>
                    <p>Your GPU resources, usage, and billing at a glance</p>
                  </div>
              </div>

              <div className="row">
                <div className="col-lg-4">
                  <div className="card mt-4">
                    <div className="card-body">
                      <div className="revenueTitle">Total GPUs in Use </div>
                      <div className="revenueContBlock">
                        <div className="revenueCont">
                          <h4>24 GPUs </h4>
                          <p>vs. last week</p>
                        </div>
                        <span className="badge badge-success"><i className="icon-arrow-down-long arrowUp me-1"></i>4</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4">
                  <div className="card mt-4">
                    <div className="card-body">
                      <div className="revenueTitle">Active VMs </div>
                      <div className="revenueContBlock">
                        <div className="revenueCont">
                          <h4>10 VMs</h4>
                          <p>vs. yesterday</p>
                        </div>
                        <span className="badge badge-danger"><i className="icon-arrow-down-long arrowdown me-1"></i>1</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-lg-4">
                  <div className="card mt-2">
                    <div className="card-body">
                      <div className="BillingTitle">Monthly Billing </div>
                        <div className="BillingCont">
                          <h5>$1,420 this month </h5>
                          <div className="btn-Wrap">
                          <button className="">View Details <span className="icon-arrow-down-long arrowRightUp"></span></button>
                        </div>
                        </div>
                    </div>
                  </div>
                </div>

                <div className="col-lg-4">
                  <div className="card mt-2">
                    <div className="card-body">
                      <div className="BillingTitle">Pending Invoices</div>
                        <div className="BillingCont">
                          <h5>2 invoices pending</h5>
                          <div className="btn-Wrap">
                          <button className="">Review Invoices <span className="icon-arrow-down-long arrowRightUp"></span></button>
                        </div>
                        </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="row quick-actions">
                <h3>QUICK ACTIONS</h3>
                <div className="actions">
                  <button className="action-btn">Create VM</button>
                  <button className="action-btn">View Usage</button>
                  <button className="action-btn">Manage Billing</button>
                </div>
              </div>
            
              <div className="row utilization-charts">
                <h3>GPU Utilization Charts</h3>
                <div className="chart-item">
                    <span >GPU Usage:</span>
                    <div className="bar">
                      <div className="fill gpu"></div>
                    </div>
                  </div>

                  <div className="chart-item">
                    <span >CPU Usage:</span>
                    <div className="bar">
                      <div className="fill cpu"></div>
                    </div>
                  </div>

                  <div className="chart-item">
                    <span className="label">Memory:</span>
                    <div className="bar">
                      <div className="fill memory"></div>
                    </div>
                  </div>
                </div>

              <Footer />
            </div>
          </div>

    </>
  );
};

export default Dashboard;