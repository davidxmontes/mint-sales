import { useEffect, useState } from "react";
import { getInteractions, createInteraction} from "../../shared/api/interaction-api";
import type { Interaction } from "../../shared/types/interaction";

export function InteractionsList({ customerId }: { customerId: number }) {
    const [interactions, setInteractions] = useState<Interaction[]>([]);
    const [form, setForm] = useState({ type: "Call" as const, outcome: "", notes: "", occurred_at: new Date().toISOString() });
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        getInteractions(customerId)
            .then(setInteractions)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, [customerId]);

    function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }
    
    function handleSubmit() {
        createInteraction(customerId, form)
            .then((newInteraction) => {
                setInteractions([...interactions, newInteraction]);  // add to existing list
                setForm({ type: "Call" as const, outcome: "", notes: "", occurred_at: new Date().toISOString() });                 // clear the form
                setShowForm(false);             // hide the form
            });
    }


    if (loading) return <p className="p-4 text-secondary-500">Loading interactions...</p>;
    if (error) return <p className="p-4 text-danger-500">Error: {error}</p>;
    // if (interactions.length === 0) return <p className="p-4 text-secondary-500">No interactions for this customer.</p>;

    return (
        <div className="space-y-4">
            {!showForm && (<button onClick={() => setShowForm(true)} className="px-3 py-1 bg-primary-500 text-white rounded-md hover:bg-primary-600 text-sm">Add Interaction</button>)}
            <div className="space-y-3">
                {showForm && (
                    <div className="space-y-2">
                        <p className="mb-2 text-sm text-secondary-500">Enter interaction data and submit:</p>
                        <select name="type" value={form.type} onChange={handleChange} className="w-full p-2 border border-secondary-200 rounded-md">
                            <option value="Call">Call</option>
                            <option value="Email">Email</option>
                            <option value="Meeting">Meeting</option>
                        </select>
                        <input
                            name="outcome"
                            value={form.outcome}
                            onChange={handleChange}
                            placeholder="Outcome (optional)"
                            className="w-full p-2 border border-secondary-200 rounded-md"
                        />

                        <textarea
                            name="notes"
                            value={form.notes}
                            onChange={handleChange}
                            placeholder="Notes (optional)"
                            className="w-full p-2 border border-secondary-200 rounded-md"
                        />

                        <input name="occurred_at" type="datetime-local" value={form.occurred_at.slice(0,16)} onChange={(e) => setForm({ ...form, occurred_at: new Date(e.target.value).toISOString() })} className="w-full p-2 border border-secondary-200 rounded-md" />

                        <div className="flex gap-2">
                            <button
                                onClick={handleSubmit}
                                className="px-3 py-1 bg-primary-500 text-white rounded-md hover:bg-primary-600 text-sm"
                            >
                                Submit
                            </button>
                            <button
                                onClick={() => setShowForm(false)}
                                className="px-3 py-1 bg-secondary-500 text-white rounded-md hover:bg-secondary-600 text-sm"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                )}
                {interactions.length === 0
                    ? <p className="text-sm text-secondary-500">No interactions yet.</p>
                    : interactions.map((interaction) => (
                        <div key={interaction.id} className="border border-secondary-200 rounded-md p-3 bg-secondary-50">
                            <div className="flex justify-between">
                                <span className="text-sm font-medium text-secondary-700">{interaction.type}</span>
                                <span className="text-xs text-secondary-500">{new Date(interaction.occurred_at).toLocaleString()}</span>
                            </div>
                            {interaction.outcome && <p className="text-sm text-secondary-600 mt-1">Outcome: {interaction.outcome}</p>}
                            {interaction.notes && <p className="text-sm text-secondary-600 mt-1">{interaction.notes}</p>}
                        </div>
                    ))
                }

            </div>
        </div>
    );
}