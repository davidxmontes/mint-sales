import { useEffect, useState } from "react";
import { getInteractions, createInteraction, deleteInteraction} from "../../shared/api/interaction-api";
import type { Interaction, InteractionType } from "../../shared/types/interaction";
import { Plus, Trash2, X } from "lucide-react";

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
        setForm({ ...form, [e.target.name]: e.target.name === "type" ? e.target.value as InteractionType : e.target.value });
    }
    
    function handleSubmit() {
        createInteraction(customerId, form)
            .then((newInteraction) => {
                setInteractions([...interactions, newInteraction]);  // add to existing list
                setForm({ type: "Call" as const, outcome: "", notes: "", occurred_at: new Date().toISOString() });                 // clear the form
                setShowForm(false);             // hide the form
            });
    }

    function handleDelete(interactionId: number) {
        deleteInteraction(customerId, interactionId)
            .then(() => {
                getInteractions(customerId).then(setInteractions); // refresh interactions after deletion
            })
            .catch((err) => setError(err.message));
    }

    if (loading) return <p className="p-4 text-secondary-500">Loading interactions...</p>;
    if (error) return <p className="p-4 text-danger-500">Error: {error}</p>;

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-primary-600">Interactions</h2>
                <button onClick={() => setShowForm(!showForm)} className="text-primary-500 hover:text-primary-600">
                    {showForm ? <X size={20} /> : <Plus size={20} />}
                </button>
            </div>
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
                                Cancel <X size={16} />
                            </button>
                        </div>
                    </div>
                )}
                {interactions.length === 0
                    ? <p className="text-sm text-secondary-500">No interactions yet.</p>
                    : interactions.map((interaction) => (
                        <div key={interaction.id} className="border border-secondary-200 rounded-md p-3 bg-secondary-50">
                            <div className="flex justify-between items-center">
                                <span className="text-sm font-medium text-secondary-700">{interaction.type}</span>
                                <div className="flex items-center gap-2 shrink-0">
                                    <span className="text-xs text-secondary-500">{new Date(interaction.occurred_at).toLocaleString()}</span>
                                    <button onClick={() => handleDelete(interaction.id)} className="text-danger-500 hover:text-danger-700">
                                        <Trash2 size={16} />
                                    </button>
                                </div>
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