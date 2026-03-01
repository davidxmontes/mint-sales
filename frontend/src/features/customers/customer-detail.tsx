import { useEffect, useState } from "react";
import { getCustomer, updateCustomer } from "../../shared/api/customer-api";
import type { Customer, CustomerUpdate } from "../../shared/types/customer";
import { NotesList } from "./notes-list";
import { InteractionsList } from "./interactions-list";

export function CustomerDetail({ id }: { id: number }) {
    const [customer, setCustomer] = useState<Customer | null>(null);
    const [isEditing, setIsEditing] = useState(false);
    const [form, setForm] = useState<CustomerUpdate>({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    
    const startEditing = () => {
        setForm({
            name: customer!.name,
            email: customer!.email ?? "",
            phone: customer!.phone ?? "",
            company: customer!.company ?? "",
            stage: customer!.stage,
        });
        setIsEditing(true);
    };
    
    const handleSubmit = () => {
        updateCustomer(id, form)
            .then((updated) => {
                setCustomer(updated);
                setIsEditing(false);
            })
            .catch((err: Error) => setError(err.message));
    };
      
    useEffect(() => {
        getCustomer(id)
            .then(setCustomer)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, [id]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setForm({...form, [e.target.name]: e.target.value});
    };

    
    if (loading) return <p className="p-8 text-secondary-500">Loading...</p>;
    if (error) return <p className="p-8 text-danger-500">Error: {error}</p>;
    if (!customer) return <p className="p-8 text-secondary-500">Customer not found.</p>;

    return (
        <div>
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-primary-600">{customer.name}</h1>
                <button onClick={() => isEditing ? setIsEditing(false) : startEditing()} className="px-4 py-2 bg-primary-500 text-white rounded-md hover:bg-primary-600">
                    {isEditing ? "Cancel" : "Edit"}
                </button>
            </div>
            <div className="my-4 border-t border-secondary-200"></div>
            
            {isEditing ? (
                <div className="space-y-4">
                    <input className="w-full border border-secondary-300 rounded-md p-2 focus:ring-primary-500 focus:border-primary-500" placeholder="Name" name="name" value={form.name ?? ""} onChange={handleChange} />
                    <input className="w-full border border-secondary-300 rounded-md p-2 focus:ring-primary-500 focus:border-primary-500" placeholder="Email" name="email" value={form.email ?? ""} onChange={handleChange} />
                    <input className="w-full border border-secondary-300 rounded-md p-2 focus:ring-primary-500 focus:border-primary-500" placeholder="Phone" name="phone" value={form.phone ?? ""} onChange={handleChange} />
                    <input className="w-full border border-secondary-300 rounded-md p-2 focus:ring-primary-500 focus:border-primary-500" placeholder="Company" name="company" value={form.company ?? ""} onChange={handleChange} />
                    <select className="w-full border border-secondary-300 rounded-md p-2 focus:ring-primary-500 focus:border-primary-500" name="stage" value={form.stage ?? "Lead"} onChange={handleChange}>
                        <option value="Lead">Lead</option>
                        <option value="Active">Active</option>
                        <option value="Closed">Closed</option>
                    </select>

                    <div className="flex gap-2">
                        <button onClick={() => handleSubmit()} className="px-4 py-2 bg-primary-500 text-white rounded-md hover:bg-primary-600">Save</button>
                        <button onClick={() => setIsEditing(false)} className="px-4 py-2 bg-secondary-500 text-white rounded-md hover:bg-secondary-600">Cancel</button>
                    </div>
                </div>
                ) : (
            <div className="space-y-4">
                <p><strong>Email:</strong> {customer.email ?? "—"}</p>
                <p><strong>Phone:</strong> {customer.phone ?? "—"}</p>
                <p><strong>Company:</strong> {customer.company ?? "—"}</p>
                <p><strong>Stage:</strong> {customer.stage}</p>
            </div>
            )
        }

            <div className="my-6 border-t border-secondary-200"></div>            
            <div>
                <h2 className="text-xl font-semibold text-primary-600 mb-4">Notes</h2>
                <NotesList customerId={customer.id} />
            </div>
            <div className="my-6 border-t border-secondary-200"></div>
            <div>
                <h2 className="text-xl font-semibold text-primary-600 mb-4">Interactions</h2>
                <InteractionsList customerId={customer.id} />
            </div>
        </div>
    );
}

