import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Button, Modal } from "react-bootstrap";
import SideNavBar from "../../components/Sidebar-left/sideBar";
import TopNav from "../../components/top-nav";
import Footer from "../../components/footer";

const Support: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const [showTicketModal, setShowTicketModal] = useState(false);

  const [ticket, setTicket] = useState({
    subject: "",
    category: "Billing",
    severity: "Low",
    description: "",
    file: null as File | null,
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setTicket({ ...ticket, file: e.target.files[0] });
    }
  };

  const handleSubmitTicket = () => {
    console.log("Submitted Ticket:", ticket);
    alert("Support ticket submitted successfully!");
    setShowTicketModal(false);
    handleReset();
  };

  const handleReset = () => {
    setTicket({
      subject: "",
      category: "Billing",
      severity: "Low",
      description: "",
      file: null,
    });
  };

  return (
    <>
      <TopNav />
      <div className="d-flex align-items-stretch">
        <SideNavBar />
        <div className="page-content pb-4">
          <div className="pageTitleWrap mb-4">
            <div className="pageTitle">
              <h5>Support & Documentation</h5>
              <p>Find help articles, FAQs, and reach our support team</p>
            </div>
            <div className="managementWrap">
              <div className="search-filter-bar">
                <input
                  type="text"
                  placeholder="Search Documentation..."
                  className="search-input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="row quick-actions">
                <div className="actions">
                  <button className="action-btn">Create VM</button>
                  <button className="action-btn">Billing SetUp</button>
                </div>
              </div>
            </div>
          </div>

          <div className="documentation-categories">
            <div className="doc-category mb-4">
              <h6 className="sec-Title">Getting Started</h6>
              <ul>
                <li>How to create your first VM</li>
                <li>Connecting via SSH</li>
                <li>Understanding GPU templates</li>
              </ul>
            </div>

            <div className="doc-category mb-4">
              <h6 className="sec-Title">Usage & Optimization</h6>
              <ul>
                <li>Monitoring GPU performance</li>
                <li>Best practices for scaling workloads</li>
                <li>Cost optimization guide</li>
              </ul>
            </div>

            <div className="doc-category mb-4">
              <h6 className="sec-Title">Billing & Account</h6>
              <ul>
                <li>Viewing invoices</li>
                <li>Managing credits & payments</li>
                <li>Understanding billing metrics</li>
              </ul>
            </div>
          </div>

          <div className="contact-support border-top pt-4 mb-4">
            <h6 className="sec-Title">Need more help?</h6>
            <div className="d-flex flex-wrap gap-3 mt-2">
              <Button variant="outline-dark">Chat with Support</Button>
              <Button variant="outline-dark">Email Support</Button>
              <Button variant="dark" onClick={() => setShowTicketModal(true)}>
                Open Ticket
              </Button>
            </div>
          </div>

          <Footer />
        </div>
      </div>

      <Modal
        className="mw-800"
        show={showTicketModal}
        onHide={() => setShowTicketModal(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            <h4>Raise a Support Ticket</h4>
            <p>Please describe your issue and our support team will reach out.</p>
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <div className="row">
            <div className="col-lg-6">
              <div className="form-group">
                <label>Subject</label>
                <input
                  type="text"
                  placeholder="Enter subject"
                  value={ticket.subject}
                  onChange={(e) =>
                    setTicket({ ...ticket, subject: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="col-lg-6">
              <div className="form-group">
                <label>Category</label>
                <select
                  className="form-select"
                  value={ticket.category}
                  onChange={(e) =>
                    setTicket({ ...ticket, category: e.target.value })
                  }
                >
                  <option>Billing</option>
                  <option>Deployment</option>
                  <option>Performance</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-6">
              <div className="form-group">
                <label>Severity</label>
                <div className="d-flex gap-3 mt-2">
                  {["Low", "Medium", "High"].map((level) => (
                    <label key={level} className="d-flex align-items-center gap-1">
                      <input
                        type="radio"
                        name="severity"
                        value={level}
                        checked={ticket.severity === level}
                        onChange={(e) =>
                          setTicket({ ...ticket, severity: e.target.value })
                        }
                      />{" "}
                      {level}
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="form-group support-file">
                <label>Attach Screenshot</label>
                <input type="file" onChange={handleFileChange} />
              </div>
            </div>
          </div>

          <div className="row mt-3">
            <div className="col-12">
              <div className="form-group">
                <label>Description</label>
                <textarea
                  rows={3}
                  placeholder="Describe your issue..."
                  value={ticket.description}
                  onChange={(e) =>
                    setTicket({ ...ticket, description: e.target.value })
                  }
                ></textarea>
              </div>
            </div>
          </div>
        </Modal.Body>

        <Modal.Footer>
          <div className="btnWrap">
            <Button variant="outline-primary" onClick={handleReset}>
              Reset
            </Button>
            <Button variant="dark" onClick={handleSubmitTicket}>
              Submit Ticket
            </Button>
          </div>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default Support;
