import { useState } from "react";
import type { CustomerCreate } from "../../shared/types/customer";
import { createCustomer } from "../../shared/api/customer-api";


const INITIAL_FORM: CustomerCreate = {
    name: "",
    email: "",
    phone: "",
    company: "",
    stage: "Lead",
};

interface NewCustomerProps {
    onCustomerCreated?: () => void; // Optional callback to refresh customer list after creation
}

export function NewCustomer({ onCustomerCreated }: NewCustomerProps) {

    const [form, setForm] = useState<CustomerCreate>(INITIAL_FORM);

    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setForm({...form, [e.target.name]: e.target.value});
    };

    const submitCustomer = () => {
        setSubmitting(true);
        setError(null);

        createCustomer(form)
            .then(() => {
                setForm(INITIAL_FORM);
                if (onCustomerCreated) {
                    onCustomerCreated();
                }
            })
            .catch((err) => setError(err.message))
            .finally(() => setSubmitting(false));
            
    };

    return(
        <form onSubmit={(e) => { e.preventDefault(); submitCustomer(); }} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-secondary-700 mb-1">Name *</label>
                <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full border border-secondary-300 rounded-md p-2 focus:ring-primary-500 focus:border-primary-500"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-secondary-700 mb-1">Email</label>
                <input
                    name="email"
                    value={form.email ?? ""}
                    onChange={handleChange}
                    className="w-full border border-secondary-300 rounded-md p-2 focus:ring-primary-500 focus:border-primary-500"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-secondary-700 mb-1">Phone</label>
                <input
                    name="phone"
                    value={form.phone ?? ""}
                    onChange={handleChange}
                    className="w-full border border-secondary-300 rounded-md p-2 focus:ring-primary-500 focus:border-primary-500"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-secondary-700 mb-1">Company</label>
                <input
                    name="company"
                    value={form.company ?? ""}
                    onChange={handleChange}
                    className="w-full border border-secondary-300 rounded-md p-2 focus:ring-primary-500 focus:border-primary-500"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-secondary-700 mb-1">Stage</label>
                <select
                    name="stage"
                    value={form.stage ?? "Lead"}
                    onChange={handleChange}
                    className="w-full border border-secondary-300 rounded-md p-2 focus:ring-primary-500 focus:border-primary-500"
                >
                    <option value="Lead">Lead</option>
                    <option value="Active">Active</option>
                    <option value="Closed">Closed</option>
                </select>
            </div>

            {error && <p className="text-danger-500 text-sm">{error}</p>}

            <button
                type="submit"
                disabled={submitting}
                className="bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 disabled:opacity-50"
            >
                {submitting ? "Creating..." : "Create Customer"}
            </button>

        </form>
    );
}