import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import SideNavBar from "../../components/Sidebar-left/sideBar";
import TopNav from "../../components/top-nav";
import Footer from "../../components/footer";
import Select from "react-select";
import { Modal, Button } from "react-bootstrap";

interface User {
  name: string;
  email: string;
  role: "Admin" | "Developer" | "Viewer";
  status: "Active" | "Inactive";
}

interface RoleOption {
  value: "Admin" | "Developer" | "Viewer";
  label: string;
}

const roleOptions: RoleOption[] = [
  { value: "Admin", label: "Admin" },
  { value: "Developer", label: "Developer" },
  { value: "Viewer", label: "Viewer" },
];

const UserManagement: React.FC = () => {
  const navigate = useNavigate();

  const [users, setUsers] = useState<User[]>([
    { name: "John Tan", email: "john@domain.com", role: "Admin", status: "Active" },
    { name: "Priya Rao", email: "priya@domain.com", role: "Developer", status: "Active" },
    { name: "Alex Wong", email: "alex@domain.com", role: "Viewer", status: "Inactive" },
  ]);

  const [showInviteModal, setShowInviteModal] = useState(false);
  const [newUserEmail, setNewUserEmail] = useState("");
  const [newUserRole, setNewUserRole] = useState<RoleOption>(roleOptions[0]);
  const [permissions, setPermissions] = useState({
    startStopVM: true,
    manageBilling: true,
    viewOnly: false,
  });

  const handleCloseInvite = () => setShowInviteModal(false);
  const handleShowInvite = () => setShowInviteModal(true);

  const handleInvite = () => {
    if (!newUserEmail) return;
    const newUser: User = {
      name: newUserEmail.split("@")[0],
      email: newUserEmail,
      role: newUserRole.value,
      status: "Active",
    };
    setUsers([...users, newUser]);
    handleCloseInvite();
    setNewUserEmail("");
  };

  return (
    <>
      <TopNav />
      <div className="d-flex align-items-stretch">
        <SideNavBar />
        <div className="page-content pb-4">
          {/* --- PAGE HEADER --- */}
          <div className="pageTitleWrap mb-4">
            <div className="row user-actions">
              <div className="actions">
                <button className="action-btn" onClick={handleShowInvite}>
                  <i className="icon-plus-sign"></i> Create User
                </button>
                <button className="action-btn">Sync with Directory</button>
                <button className="action-btn">Settings</button>
              </div>
            </div>
          </div>

          <div className="userWrap">
            <h5 className="sec-Title">User List</h5>
            <table className="user-table table table-bordered">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user, idx) => (
                  <tr key={idx}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.role}</td>
                    <td>
                      {user.status === "Active" ? (
                        <span className="text-success">● Active</span>
                      ) : (
                        <span className="">○ Inactive</span>
                      )}
                    </td>
                    <td>
                      <button className="btn btn-sm btn-outline-primary">Edit</button>{" "}
                      <button className="btn btn-sm btn-outline-warning">Reset Password</button>{" "}
                      <button className="btn btn-sm btn-outline-danger">Remove</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

<Modal className="mw-800" show={showInviteModal} onHide={handleCloseInvite} centered>
  <Modal.Header closeButton>
    <Modal.Title>
      <h4>Invite New User</h4>
      <p>Assign roles and permissions for the new team member</p>
    </Modal.Title>
  </Modal.Header>

  <Modal.Body>
    <div className="row">
        <div className="form-group mb-3">
          <label>Email Address</label>
          <input
            type="email"
            value={newUserEmail}
            onChange={(e) => setNewUserEmail(e.target.value)}
            placeholder="user@domain.com"
            className="form-control"
          />
        </div>

        <div className="form-group mb-3">
          <label>Role</label>
          <div className="custom-select-wrap">
            <Select
              value={newUserRole}
              options={roleOptions}
              onChange={(option) => option && setNewUserRole(option)}
              styles={{
                control: (base) => ({
                  ...base,
                  backgroundColor: "#f8f9fa", 
                  borderColor: "#ced4da",
                  borderRadius: "0.375rem",
                  minHeight: "38px",
                  boxShadow: "none",
                  "&:hover": { borderColor: "#86b7fe" },
                }),
                option: (base, { isFocused }) => ({
                  ...base,
                  backgroundColor: isFocused ? "#e9ecef" : "white",
                  color: "#212529",
                }),
                singleValue: (base) => ({
                  ...base,
                  color: "#212529",
                }),
              }}
            />
          </div>
        </div>
      </div>

    <div className="row mt-3">
      <div className="col-lg-12 form-group">
        <label>Permissions</label>
        <div className="permissions-wrap d-flex flex-wrap gap-4 mt-2">
          {[
            { key: "startStopVM", label: "Start/Stop VM" },
            { key: "manageBilling", label: "Manage Billing" },
            { key: "viewOnly", label: "View Only" },
          ].map(({ key, label }) => (
            <label key={key} className="custom-checkbox">
              <input
                type="checkbox"
                checked={(permissions as any)[key]}
                onChange={() =>
                  setPermissions({
                    ...permissions,
                    [key]: !(permissions as any)[key],
                  })
                }
              />
              <span className="checkmark"></span>
              {label}
            </label>
          ))}
        </div>
      </div>
    </div>
  </Modal.Body>

  <Modal.Footer>
    <div className="btnWrap">
      <Button variant="outline-primary" onClick={handleCloseInvite}>
        Cancel
      </Button>
      <Button variant="dark" onClick={handleInvite}>
        Send Invite
      </Button>
    </div>
  </Modal.Footer>
</Modal>

          <Footer />
        </div>
      </div>
    </>
  );
};

export default UserManagement;
