import { useState } from "react";
import { Table, Button } from "react-bootstrap";
import SideNavBar from "../../components/Sidebar-left/sideBar";
import TopNav from "../../components/top-nav";
import Footer from "../../components/footer";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";

const Billing = () => {
  const summary = {
    credit: 250.0,
    paymentMethod: "VISA •••• 4217",
    nextBilling: "10 Oct 2025",
  };

  const vmCosts = [
    { name: "VM-Render01", gpu: "RTX 4090", hours: 45, costHr: 2.0, total: 90.0 },
    { name: "VM-TrainA", gpu: "A100", hours: 60, costHr: 3.5, total: 210.0 },
    { name: "VM-Test01", gpu: "V100", hours: 30, costHr: 1.5, total: 45.0 },
  ];

  const invoices = [
    { id: "INV-1021", date: "Oct 1, 2025", amount: 345.0, status: "Paid" },
    { id: "INV-1020", date: "Sep 1, 2025", amount: 312.0, status: "Paid" },
    { id: "INV-1019", date: "Aug 1, 2025", amount: 298.0, status: "Paid" },
  ];

  const forecast = {
    monthlyCost: 375.0,
    gpuHours: 120,
    trendData: [
      { month: "Jun", cost: 290 },
      { month: "Jul", cost: 310 },
      { month: "Aug", cost: 320 },
      { month: "Sep", cost: 345 },
      { month: "Oct", cost: 375 },
    ],
  };

  return (
    <>
      <TopNav />
      <div className="d-flex align-items-stretch">
        <SideNavBar />
        <div className="page-content pb-4">
          <div className="pageTitleWrap mb-4">
            <div className="pageTitle">
              <h5>Billing & Usage</h5>
            </div>
          </div>


          <div className="billing-summary">
            <div className="summary-grid">
              <div className="card">
                <span>Credit Balance:</span>
                <strong>${summary.credit.toFixed(2)}</strong>
              </div>
              <div className="card">
                <span>Payment Method:</span>
                <strong>{summary.paymentMethod}</strong>
              </div>
              <div className="card">
                <span>Next Billing Date:</span>
                <strong>{summary.nextBilling}</strong>
              </div>
            </div>
          </div>

          <div className="cost-breakdown mb-5">
            <h5 className="cost-title">Cost Breakdown (per VM)</h5>
            <Table bordered hover responsive className="billing-table">
              <thead>
                <tr>
                  <th>VM Name</th>
                  <th>GPU Type</th>
                  <th>Hours Used</th>
                  <th>Cost/hr</th>
                  <th>Total Cost</th>
                </tr>
              </thead>
              <tbody>
                {vmCosts.map((vm) => (
                  <tr key={vm.name}>
                    <td>{vm.name}</td>
                    <td>{vm.gpu}</td>
                    <td>{vm.hours} hrs</td>
                    <td>${vm.costHr.toFixed(2)}</td>
                    <td>${vm.total.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </Table>

            <div className="chart-container">
                <h4 className="cost-title">Cost Breakdown per VM</h4>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={vmCosts}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                  <XAxis dataKey="name" stroke="#aaa" />
                  <YAxis stroke="#aaa" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "inherit",
                      border: "1px solid #555",
                      color: "#fff",
                    }}
                  />
                  <Bar dataKey="total" fill="#A9A9A9" barSize={40} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="invoice-history mb-5">
            <h5 className="cost-title">Invoice History</h5>
            <Table bordered hover responsive className="billing-table">
              <thead>
                <tr>
                  <th>Invoice #</th>
                  <th>Date Issued</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Download</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((inv) => (
                  <tr key={inv.id}>
                    <td>{inv.id}</td>
                    <td>{inv.date}</td>
                    <td>${inv.amount.toFixed(2)}</td>
                    <td className="text-success">{inv.status}</td>
                    <td>
                      <Button variant="outline-light" size="sm">
                        PDF ↓
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>

            <div className="cost-forecast mb-3">
            <h5 className="cost-title">Cost Forecast</h5>
            <div className="forecast-box">
                <div className="forecast-item">
                <span>Forecasted Monthly Cost:</span>
                <strong>$375.00</strong>
                </div>
                <div className="forecast-item">
                <span>Estimated GPU Hours:</span>
                <strong>120 hrs</strong>
                </div>
                <div className="forecast-item">
                <span>Trend:</span>
                <strong><span className="badge badge-success"><i className="icon-arrow-down-long arrowUp me-1"></i>Rising</span></strong>
                </div>
            </div>
            </div>


          <div className="billing-actions mb-5">
            <Button variant="primary" className="me-3">
              Manage Payment Methods
            </Button>
            <Button variant="secondary">
              Download Full Billing Report (PDF)
            </Button>
          </div>

          <Footer />
        </div>
      </div>
    </>
  );
};

export default Billing;
