import { useNavigate } from "react-router-dom";

const TrashPage = () => {

    const navigate = useNavigate();
    const notes = JSON.parse(localStorage.getItem("Notes")) || [];
    const trashed = notes.filter(n => n.trashed);

    const restore = (id) => {
        const updated = notes.map(n =>
            n.id === id ? { ...n, trashed: false } : n
        );
        localStorage.setItem("Notes", JSON.stringify(updated));
        navigate("/");
    };

    const deletePermanent = (id) => {
        const updated = notes.filter(n => n.id !== id);
        localStorage.setItem("Notes", JSON.stringify(updated));
        navigate("/trash");
    };

    const emptyTrash = () => {
        const updated = notes.filter(n => !n.trashed);
        localStorage.setItem("Notes", JSON.stringify(updated));
        navigate("/");
    };

    return (
        <div>

            <h2 className="text-xl font-bold mb-4">🗑 Trash</h2>

            <button
                onClick={emptyTrash}
                className="bg-red-700 text-white px-4 py-2 rounded mb-4">
                Empty Trash
            </button>

            {trashed.map(note => (
                <div key={note.id} className="bg-white p-4 rounded shadow mb-3">
                    <h3 className="font-bold">{note.title}</h3>
                    <p>{note.description}</p>

                    <div className="flex gap-3 mt-3">
                        <button
                            onClick={() => restore(note.id)}
                            className="bg-green-600 text-white px-3 py-1 rounded">
                            Restore
                        </button>

                        <button
                            onClick={() => deletePermanent(note.id)}
                            className="bg-red-600 text-white px-3 py-1 rounded">
                            Delete Permanently
                        </button>
                    </div>
                </div>
            ))}

        </div>
    );
};

export default TrashPage;