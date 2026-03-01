import { useState } from "react";
import { CustomerTable } from "./customer-table";
import { NewCustomer } from "./new-customer";
import { CustomerDetail } from "./customer-detail";
import { Plus, X } from "lucide-react";


export function Customers() {

    const [selectedCustomerId, setSelectedCustomerId] = useState<number | null>(null);
    const [mode, setMode] = useState<"detail" | "add">("detail");
    const [refreshKey, setRefreshKey] = useState(0); // State to trigger refresh

    return (
        <div className="p-8 space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-primary-600">Customers</h1>
                <button onClick={() => setMode(mode === "add" ? "detail" : "add")} className="flex items-center gap-1 text-primary-500 hover:text-primary-600 text-sm">
                    {mode === "add" ? <>Cancel <X size={20} /></> : <>Add Customer <Plus size={20} /></>}
                </button>
            </div>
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
