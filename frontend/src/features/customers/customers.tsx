import { CustomerTable } from "./customer-table";
import { NewCustomer } from "./new-customer";

export function Customers() {
    return (
        <div className="p-8 space-y-6">
            <h1 className="text-2xl font-bold text-primary-600">Customers</h1>

            <div className="grid grid-cols-2 gap-6">

                <section className="bg-white rounded-lg border border-secondary-200 p-6">
                    <CustomerTable />
                </section>
                <section className="bg-white rounded-lg border border-secondary-200 p-6">
                    <p className="p-8 text-secondary-500">Add Customer</p>
                    <NewCustomer />
                </section>
            </div>

        
        </div>
    );
}
