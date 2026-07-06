import React, { useState } from "react";

function InvoiceList({ invoices }) {
    const [searchTerm, setSearchTerm] = useState("");
    const [filtered, setFiltered] = useState(invoices);

    const handleSearch = (e) => {
        const value = e.target.value;
        setSearchTerm(value);
        const result = invoices.filter((inv) =>
            inv.clientName.toLowerCase().includes(value.toLowerCase())
        );
        setFiltered(result);
    };

    return (
        <div>
            <input
                type="text"
                placeholder="Search by client..."
                value={searchTerm}
                onChange={handleSearch}
            />
            <ul>
                {filtered.map((inv) => (
                    <li key={inv.id}>{inv.clientName} — ${inv.total}</li>
                ))}
            </ul>
        </div>
    );
}
export default InvoiceList;