import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import SideNavBar from "../../components/Sidebar-left/sideBar";
import TopNav from "../../components/top-nav";
import Footer from "../../components/footer";
import Select from "react-select";
import { Modal, Button } from "react-bootstrap";

const AdminPanel: React.FC = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([
    { id: "001", name: "Alex Johnson", role: "Admin", status: "Active" },
    { id: "002", name: "Maya Singh", role: "User", status: "Inactive" },
  ]);

  const [gpuNodes, setGpuNodes] = useState([
    { id: "N01", gpuType: "A100", total: 20, used: 15, status: "Healthy" },
    { id: "N02", gpuType: "RTX 4090", total: 10, used: 9, status: "Warning" },
  ]);

  const [newUser, setNewUser] = useState({ name: "", role: "User" });
  const [newGpu, setNewGpu] = useState({ id: "", gpuType: "", total: 0 });

  const [autoBilling, setAutoBilling] = useState(true);
  const [defaultTemplate, setDefaultTemplate] = useState({
    value: "basic",
    label: "Basic Template",
  });
  const [defaultRegion, setDefaultRegion] = useState({
    value: "us-east",
    label: "US East",
  });

  const templates = [
    { value: "basic", label: "Basic Template" },
    { value: "gpu", label: "GPU Optimized" },
  ];

  const regions = [
    { value: "us-east", label: "US East" },
    { value: "eu-west", label: "EU West" },
    { value: "ap-south", label: "AP South" },
  ];

  return (
    <>
      <TopNav />
      <div className="d-flex align-items-stretch">
        <SideNavBar />

        <div className="page-content pb-4">
          <div className="pageTitleWrap mb-4">
            <div className="pageTitle">
              <h5>Admin Panel</h5>
              <p>Manage users, GPU pools, and system configurations</p>
            </div>
          </div>

          <div className="userWrap mb-5">
            <div className="user-actions">
            <h5 className="sec-Title">User Management</h5>
              <div className="actions">
                <button className="action-btn">
                  <i className="icon-plus-sign"></i> Add User
                </button>
              </div>
            </div>

            
            <table className="table table-bordered align-middle user-table">
              <thead className="table-light">
                <tr>
                  <th>User ID</th>
                  <th>Name</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.role}</td>
                    <td>
                      {user.status === "Active" ? (
                        <span className="text-success">● Active</span>
                      ) : (
                        <span className="text-secondary">○ Inactive</span>
                      )}
                    </td>
                    <td>
                      <button className="btn btn-sm btn-outline-primary me-2">Edit</button>
                      <button
                        className={`btn btn-sm ${
                          user.status === "Active" ? "btn-outline-warning" : "btn-outline-success"
                        }`}
                      >
                        {user.status === "Active" ? "Disable" : "Enable"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="">
            <div className="user-actions">
                <h5 className="sec-Title">GPU Pool Management</h5>
              <div className="actions">
                <button className="action-btn" >
                  <i className="icon-plus-sign"></i> Add GPU Node
                </button>
                <button className="action-btn">Sync Resources </button>
              </div>
            </div>

            
            <table className="table table-bordered align-middle user-table">
              <thead className="table-light">
                <tr>
                  <th>Node ID</th>
                  <th>GPU Type</th>
                  <th>Total Units</th>
                  <th>In Use</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {gpuNodes.map((gpu) => (
                  <tr key={gpu.id}>
                    <td>{gpu.id}</td>
                    <td>{gpu.gpuType}</td>
                    <td>{gpu.total}</td>
                    <td>{gpu.used}</td>
                    <td>
                      {gpu.status === "Healthy" ? (
                        <span className="text-success">● Healthy</span>
                      ) : (
                        <span className="text-warning">Warning</span>
                      )}
                    </td>
                    <td>
                      <button className="btn btn-sm btn-outline-secondary">Details</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="settingsWrap mb-3">
            <h5 className="sec-Title">System Settings</h5>
            <div className="row mt-3">
              <div className="col-lg-4 mb-3">
                <label>Billing</label>
                <div className="form-check form-switch">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    id="autoBilling"
                    checked={autoBilling}
                    onChange={() => setAutoBilling(!autoBilling)}
                  />
                  <label className="form-check-label" htmlFor="autoBilling">
                    Enable Auto Billing
                  </label>
                </div>
              </div>

              <div className="col-lg-4 mb-3">
                <label>Default VM Template</label>
                <div className="custom-select-wrap">
                  <Select
                    value={defaultTemplate}
                    options={templates}
                    onChange={(opt) => opt && setDefaultTemplate(opt)}
                  />
                </div>
              </div>

              <div className="col-lg-4 mb-3">
                <label>Default Region</label>
                <div className="custom-select-wrap">
                  <Select
                    value={defaultRegion}
                    options={regions}
                    onChange={(opt) => opt && setDefaultRegion(opt)}
                  />
                </div>
              </div>
            </div>

            <div className="btnWrap mt-3">
              <Button variant="dark">Save Configuration</Button>
              <Button >Close</Button>

            </div>
          </div>

          <Footer />
        </div>
      </div>

    </>
  );
};

export default AdminPanel;
