import React from "react";
import "./Template4.css";

export default function Template4({ data }) {
  return (
    <div className="invoice-template4 container my-5 p-4 border rounded">
      <header className="text-center mb-4">
        {data.companyLogo && (
          <img src={data.companyLogo} alt="Company Logo" className="logo mb-2" />
        )}
        <h1 className="invoice-title">{data.title || "Invoice"}</h1>
      </header>

      <div className="row mb-4">
        <div className="col-md-6">
          <h5 className="section-title">Shipped To:</h5>
          <p>
            <strong>{data.shippingName}</strong><br />
            {data.shippingAddress}<br />
            {data.shippingPhone}
          </p>
        </div>
        <div className="col-md-6 text-end">
          <h5 className="section-title">Invoice Details:</h5>
          <p>
            Invoice #: {data.invoiceNumber}<br />
            Date: {data.invoiceDate}<br />
            Due: {data.paymentDate}
          </p>
        </div>
      </div>

      <table className="table table-bordered mb-4">
        <thead>
          <tr>
            <th>Item</th>
            <th>Qty</th>
            <th>Rate</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {data.items.map((item, i) => (
            <tr key={i}>
              <td>{item.name}</td>
              <td>{item.qty}</td>
              <td>{data.currencySymbol}{item.amount}</td>
              <td>{data.currencySymbol}{item.qty * item.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="row mb-4">
        <div className="col-md-6">
          <h5 className="section-title">Bank Details:</h5>
          <p>
            {data.accountName}<br />
            Acc No: {data.accountNumber}<br />
            IFSC: {data.accountIfscCode}
          </p>
        </div>
        <div className="col-md-6 text-end">
          <p>Subtotal: {data.currencySymbol}{data.subtotal}</p>
          <p>Tax ({data.tax}%): {data.currencySymbol}{data.taxAmount}</p>
          <h5>Total: {data.currencySymbol}{data.total}</h5>
        </div>
      </div>

      {data.notes && (
        <div className="notes">
          <h5 className="section-title">Notes:</h5>
          <p>{data.notes}</p>
        </div>
      )}
    </div>
  );
}
