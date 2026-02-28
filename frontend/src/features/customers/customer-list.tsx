import { useEffect, useState } from "react";
import { getCustomers } from "../../shared/api/customer-api";
import type { Customer, CustomerStage } from "../../shared/types/customer";

const STAGE_STYLES: Record<CustomerStage, string> = {
    Lead: "bg-stage-lead text-stage-lead-text",
    Active: "bg-stage-active text-stage-active-text",
    Closed: "bg-stage-closed text-stage-closed-text",
};

export default function CustomerList() {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        getCustomers()
            .then(setCustomers)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <p className="p-8 text-secondary-500">Loading...</p>;
    if (error) return <p className="p-8 text-danger-500">Error: {error}</p>;

    return (
        <div>
            <div className="h-1 bg-primary-500" />
            <div className="p-8">
            <h1 className="text-2xl font-bold mb-6 text-primary-600">Customers</h1>
            {customers.length === 0 ? (
                <p className="text-secondary-500">No customers yet.</p>
            ) : (
                <table className="w-full border-collapse">
                    <thead>
                        <tr className="border-b border-secondary-200 text-left text-secondary-500 text-sm">
                            <th className="py-2 px-4 font-medium">Name</th>
                            <th className="py-2 px-4 font-medium">Email</th>
                            <th className="py-2 px-4 font-medium">Company</th>
                            <th className="py-2 px-4 font-medium">Stage</th>
                        </tr>
                    </thead>
                    <tbody>
                        {customers.map((customer) => (
                            <tr key={customer.id} className="border-b border-secondary-100 hover:bg-secondary-50 text-secondary-700">
                                <td className="py-3 px-4 font-medium text-secondary-900">{customer.name}</td>
                                <td className="py-3 px-4">{customer.email ?? "—"}</td>
                                <td className="py-3 px-4">{customer.company ?? "—"}</td>
                                <td className="py-3 px-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${STAGE_STYLES[customer.stage]}`}>
                                        {customer.stage}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
            </div>
        </div>
    );
}
