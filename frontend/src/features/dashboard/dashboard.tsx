import { CustomerTable } from "../customers/customer-table";
import AgentSuggestions from "../agent/agent_suggestions";

export function Dashboard() {
    return (
        <div className="p-8 space-y-8">
            <h1 className="text-2xl font-bold text-primary-600">Dashboard</h1>

            <div className="grid grid-cols-3 gap-6">
                <section className="col-span-2 bg-white rounded-lg border border-secondary-200 p-6">
                    <h2 className="text-lg font-semibold mb-3 text-secondary-900">Customer Overview</h2>
                    <CustomerTable onSelectCustomer={(id) => {
                        // Handle customer selection
                    }}/>
                </section>

                <section className="bg-white rounded-lg border border-secondary-200 p-6">
                    <h2 className="text-lg font-semibold mb-3 text-secondary-900">Minty Suggestions</h2>
                    <AgentSuggestions />
                </section>
            </div>
        </div>
    );
}
