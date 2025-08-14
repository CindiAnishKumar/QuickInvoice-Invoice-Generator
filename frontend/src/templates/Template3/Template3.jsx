import './Template3.css';

const Template3 = ({ data }) => {
  return (
    <div className="template3 border rounded mx-auto my-4 px-sm-4 py-3 w-100 w-800 bg-white">
      {/* Header */}
      <div className="row mb-4">
        <div className="col-md-6 mb-3 mb-md-0">
          <h3 className="invoice-title">Invoice</h3>
          <p className="mb-1"><strong>Invoice No:</strong> {data.invoiceNumber}</p>
          <p className="mb-1"><strong>Invoice Date:</strong> {data.invoiceDate}</p>
          <p className="mb-1"><strong>Due Date:</strong> {data.paymentDate}</p>
        </div>
        <div className="col-md-6 text-start text-md-end">
          {data.companyLogo && (
            <div className="mb-2">
              <img src={data.companyLogo} alt="Company Logo" width={98} />
            </div>
          )}
          <h2 className="mb-1 company-title">{data.companyName}</h2>
          <p className="mb-1">{data.companyAddress}</p>
          <p className="mb-0">{data.companyPhone}</p>
        </div>
      </div>

      {/* Billing Sections */}
      <div className="row g-3 mb-4">
        {data.shippingName && data.shippingPhone && data.shippingAddress && (
          <div className="col-md-6">
            <div className="p-3 rounded h-100 light-purple-box">
              <h5 className="billing-title">Shipped To</h5>
              <p className="mb-1"><strong>{data.shippingName}</strong></p>
              <p className="mb-1">{data.shippingAddress}</p>
              <p className="mb-0">{data.shippingPhone}</p>
            </div>
          </div>
        )}
        <div className="col-md-6">
          <div className="p-3 rounded h-100 light-purple-box">
            <h5 className="billing-title">Billed To</h5>
            <p className="mb-1"><strong>{data.billingName}</strong></p>
            <p className="mb-1">{data.billingAddress}</p>
            <p className="mb-0">{data.billingPhone}</p>
          </div>
        </div>
      </div>

      {/* Items Table */}
      <div className="mb-4">
        <div className="table-responsive">
          <table className="table table-bordered">
            <thead>
              <tr>
                <th className="p-2 table-header">Item # / Description</th>
                <th className="p-2 text-center table-header">Qty.</th>
                <th className="p-2 text-end table-header">Rate</th>
                <th className="p-2 text-end table-header">Amount</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((item, index) => (
                <tr key={index}>
                  <td className="p-2">
                    <div>{index + 1}. {item.name}</div>
                    {item.description && (
                      <small className="text-muted">{item.description}</small>
                    )}
                  </td>
                  <td className="p-2 text-center">{item.qty}</td>
                  <td className="p-2 text-end">
                    {data.currencySymbol}{Number(item.amount).toFixed(2)}
                  </td>
                  <td className="p-2 text-end">
                    {data.currencySymbol}{(Number(item.qty) * Number(item.amount)).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Totals */}
      <div className="mb-4">
        <div className="d-flex justify-content-end">
          <div className="totals-box" style={{ maxWidth: "300px", width: "100%" }}>
            <div className="d-flex justify-content-between mb-2">
              <span>Sub Total:</span>
              <span>{data.currencySymbol}{data.subtotal.toFixed(2)}</span>
            </div>
            {data.tax > 0 && (
              <div className="d-flex justify-content-between mb-2">
                <span>Tax ({data.tax}%):</span>
                <span>{data.currencySymbol}{data.taxAmount.toFixed(2)}</span>
              </div>
            )}
            <div className="d-flex justify-content-between total-highlight">
              <span>Total:</span>
              <span>{data.currencySymbol}{data.total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bank Account Section */}
      {(data.accountName || data.accountNumber || data.accountIfscCode) && (
        <div className="mt-4">
          <h5 className="bank-title">Bank Account Details</h5>
          {data.accountName && <p className="mb-1"><strong>Account Holder:</strong> {data.accountName}</p>}
          {data.accountNumber && <p className="mb-1"><strong>Account Number:</strong> {data.accountNumber}</p>}
          {data.accountIfscCode && <p className="mb-0"><strong>IFSC / Branch Code:</strong> {data.accountIfscCode}</p>}
        </div>
      )}

      {/* Notes */}
      {data.notes && (
        <div className="mt-4">
          <h5 className="note-title">Note</h5>
          <p>{data.notes}</p>
        </div>
      )}
    </div>
  );
};

export default Template3;
