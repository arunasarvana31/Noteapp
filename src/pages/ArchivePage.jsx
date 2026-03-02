import { useNavigate } from "react-router-dom";

const ArchivePage = () => {

    const navigate = useNavigate();

    const notes = JSON.parse(localStorage.getItem("Notes")) || [];
    const archived = notes.filter(n => n.archived && !n.trashed);

    const restore = (id) => {
        const updated = notes.map(n =>
            n.id === id ? { ...n, archived: false } : n
        );

        localStorage.setItem("Notes", JSON.stringify(updated));
        navigate("/");
    };

    const deletePermanent = (id) => {
        const updated = notes.filter(n => n.id !== id);

        localStorage.setItem("Notes", JSON.stringify(updated));
        navigate("/archive");
    };

    return (
        <div>
            <h2 className="text-xl font-bold mb-4">📦 Archive</h2>

            {archived.length === 0 && (
                <p>No archived notes</p>
            )}

            {archived.map(note => (
                <div key={note.id} className="bg-white p-4 rounded shadow mb-3">
                    <h3 className="font-bold">{note.title}</h3>
                    <p>{note.description}</p>

                    <div className="flex gap-3 mt-3">

                        {/* Restore Button */}
                        <button
                            onClick={() => restore(note.id)}
                            className="bg-green-600 text-white px-3 py-1 rounded">
                            Restore
                        </button>

                        {/* Delete Permanently Button */}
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

export default ArchivePage;