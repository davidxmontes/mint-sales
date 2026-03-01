import { useState } from "react";
import { CustomerTable } from "./customer-table";
import { NewCustomer } from "./new-customer";
import { CustomerDetail } from "./customer-detail";


export function Customers() {

    const [selectedCustomerId, setSelectedCustomerId] = useState<number | null>(null);
    const [mode, setMode] = useState<"detail" | "add">("detail");
    const [refreshKey, setRefreshKey] = useState(0); // State to trigger refresh
    
    return (
        <div className="p-8 space-y-6">
            <h1 className="text-2xl font-bold text-primary-600">Customers</h1>
            <button onClick={() => setMode("add")} className="px-4 py-2 bg-primary-500 text-white rounded-md hover:bg-primary-600">Add Customer</button>
            <div className="grid grid-cols-2 gap-6">

                <section className="bg-white rounded-lg border border-secondary-200 p-6">
                    <CustomerTable onSelectCustomer={(id) => {
                        setSelectedCustomerId(id);
                        setMode("detail");
                    }} refreshKey={refreshKey}/>
                </section>

                <section className="col-span-1 bg-white rounded-lg border border-secondary-200 p-6">
                    {mode === "add" ? (
                        <NewCustomer onCustomerCreated={() => setRefreshKey((prev) => prev + 1)} />
                    ) : selectedCustomerId ? (
                        <CustomerDetail id={selectedCustomerId} />
                    ) : (
                        <p className="p-8 text-secondary-500">Select a customer to view details or add a new customer.</p>
                    )}
                </section>
            </div>
        
        </div>
    );
}
