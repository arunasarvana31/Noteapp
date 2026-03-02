import React, { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import { Link } from "react-router";

const NoteApp = () => {
    
    const [notes, setNotes] = useState(() => {
        const saved = localStorage.getItem("notes");
        return saved ? JSON.parse(saved) : [];
    });
    const [archiveNotes, setArchiveNotes] = useState(() => {
        const saved = localStorage.getItem("archiveNotes");
        return saved ? JSON.parse(saved) : [];
    });
    const [trashNotes, setTrashNotes] = useState(() => {
        const saved = localStorage.getItem("trashNotes");
        return saved ? JSON.parse(saved) : [];
    });

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [tag, setTag] = useState("process");

    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");

    const [modalNote, setModalNote] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [page, setPage] = useState("notes");

    // Save to localStorage whenever notes change
    useEffect(() => {
        localStorage.setItem("notes", JSON.stringify(notes));
    }, [notes]);

    useEffect(() => {
        localStorage.setItem("archiveNotes", JSON.stringify(archiveNotes));
    }, [archiveNotes]);

    useEffect(() => {
        localStorage.setItem("trashNotes", JSON.stringify(trashNotes));
    }, [trashNotes]);

    // Add new note at top
    const addNote = () => {
        if (!title) return;
        const newNote = { id: uuidv4(), title, content, tag, pinned: false };
        setNotes([newNote, ...notes]);
        setTitle("");
        setContent("");
        setTag("process");
    };

    const togglePinAndClose = (note, fromPage) => {
        const update = (arr) =>
            arr.map((n) => (n.id === note.id ? { ...n, pinned: !n.pinned } : n));

        if (fromPage === "notes") setNotes(update(notes));
        else if (fromPage === "archive") setArchiveNotes(update(archiveNotes));
        else if (fromPage === "trash") setTrashNotes(update(trashNotes));

        setModalNote(null);
    };

    const archiveNote = (note) => {
        setNotes(notes.filter((n) => n.id !== note.id));
        setArchiveNotes([note, ...archiveNotes]);
        setModalNote(null);
    };

    const trashNote = (note, fromPage) => {
        if (fromPage === "notes") setNotes(notes.filter((n) => n.id !== note.id));
        else if (fromPage === "archive")
            setArchiveNotes(archiveNotes.filter((n) => n.id !== note.id));
        setTrashNotes([note, ...trashNotes]);
        setModalNote(null);
    };

    const restoreNote = (note, fromPage) => {
        if (fromPage === "archive") {
            setArchiveNotes(archiveNotes.filter((n) => n.id !== note.id));
            setNotes([note, ...notes]);
        } else if (fromPage === "trash") {
            setTrashNotes(trashNotes.filter((n) => n.id !== note.id));
            setNotes([note, ...notes]);
        }
    };

    const deleteNotePermanently = (note, fromPage) => {
        if (fromPage === "trash")
            setTrashNotes(trashNotes.filter((n) => n.id !== note.id));
        else if (fromPage === "archive")
            setArchiveNotes(archiveNotes.filter((n) => n.id !== note.id));
    };

    const updateNote = (noteId, newTitle, newContent, newTag) => {
        setNotes(
            notes.map((n) =>
                n.id === noteId
                    ? { ...n, title: newTitle, content: newContent, tag: newTag }
                    : n
            )
        );
        setIsEditing(false);
        setModalNote(null);
    };

    const filteredNotes = notes
        .filter((note) => {
            const matchesSearch =
                note.title.toLowerCase().includes(search.toLowerCase()) ||
                note.content.toLowerCase().includes(search.toLowerCase());
            const matchesFilter = filter === "all" ? true : note.tag === filter;
            return matchesSearch && matchesFilter;
        })
        .sort((a, b) => b.pinned - a.pinned);

    let currentNotes = [];
    if (page === "notes")
        currentNotes = [...notes].sort((a, b) => b.pinned - a.pinned);
    else if (page === "archive")
        currentNotes = [...archiveNotes].sort((a, b) => b.pinned - a.pinned);
    else if (page === "trash")
        currentNotes = [...trashNotes].sort((a, b) => b.pinned - a.pinned);
    else if (page === "all") currentNotes = filteredNotes;

    return (
        <div className="flex h-screen bg-white">
            
            <div className="w-48 bg-gray-200 shadow-lg p-4 flex flex-col gap-4">
                {["all", "notes", "archive", "trash"].map((tab) => (
                    <button
                        key={tab}
                        className={`px-4 py-2 rounded-lg text-left font-semibold transform transition-all duration-200 hover:scale-105 shadow-md ${page === tab
                                ? "bg-blue-500 text-white shadow-lg"
                                : "bg-gray-100 text-gray-700"
                            }`}
                        onClick={() => setPage(tab)}
                    >
                        {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                ))}
            </div>

            
            <div className="flex-1 p-6 overflow-y-auto">
                <h1 className="text-3xl font-bold mb-6 text-blue-500"> 📝Notes App</h1>

                {page === "notes" && (
                    <div className="bg-teal-100 shadow-md p-6 rounded-lg mb-6 hover:shadow-xl transition-shadow">
                        <input
                            className="border p-2 w-full mb-3 rounded-md shadow-sm focus:ring-2 focus:ring-blue-300"
                            placeholder="Title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                        <textarea
                            className="border p-2 w-full mb-3 rounded-md shadow-sm focus:ring-2 focus:ring-blue-300"
                            placeholder="Content"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                        />
                        <select
                            className="border p-2 w-full mb-3 rounded-md shadow-sm focus:ring-2 focus:ring-blue-300"
                            value={tag}
                            onChange={(e) => setTag(e.target.value)}
                        >
                            <option value="complete">Complete</option>
                            <option value="incomplete">Incomplete</option>
                            <option value="process">Process</option>
                        </select>
                        <button
                            onClick={addNote}
                            className="bg-blue-500 text-white px-5 py-2 rounded-lg shadow-md hover:shadow-xl transition-shadow font-semibold"
                        >
                            Add Note
                        </button>
                    </div>
                )}

                {page === "all" && (
                    <div className="flex gap-4 mb-6">
                        <input
                            type="text"
                            placeholder="Search notes..."
                            className="border p-2 flex-1 rounded-md shadow-sm focus:ring-2 focus:ring-blue-300"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <select
                            className="border p-2 rounded-md shadow-sm focus:ring-2 focus:ring-blue-300"
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                        >
                            <option value="all">All</option>
                            <option value="complete">Complete</option>
                            <option value="incomplete">Incomplete</option>
                            <option value="process">Process</option>
                        </select>
                    </div>
                )}

                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {currentNotes.map((note) => (
                        <div
                            key={note.id}
                            className={`p-5 rounded-lg shadow-lg cursor-pointer bg-teal-100 transform transition-transform duration-200 hover:-translate-y-1 hover:shadow-2xl`}
                            onClick={() => {
                                setModalNote(note);
                                setIsEditing(false);
                            }}
                        >
                            <h2 className="font-bold text-lg mb-2">{note.title}</h2>
                            <p className="text-gray-700 mb-2">{note.content}</p>
                            <p className="text-sm text-gray-500">Tag: {note.tag}</p>
                            {note.pinned && (
                                <p className="text-xs text-orange-500 font-semibold">Pinned</p>
                            )}
                        </div>
                    ))}
                </div>

                
                {modalNote && (
                    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                        <div className="bg-teal-50 p-6 rounded-xl w-96 shadow-2xl relative">
                            <button
                                className="absolute top-2 right-2 text-gray-500 font-bold hover:text-gray-800"
                                onClick={() => setModalNote(null)}
                            >
                                X
                            </button>

                            {isEditing ? (
                                <div className="flex flex-col gap-3">
                                    <input
                                        className="border p-2 rounded-md shadow-sm focus:ring-2 focus:ring-blue-300"
                                        value={modalNote.title}
                                        onChange={(e) =>
                                            setModalNote({ ...modalNote, title: e.target.value })
                                        }
                                    />
                                    <textarea
                                        className="border p-2 rounded-md shadow-sm focus:ring-2 focus:ring-blue-300"
                                        value={modalNote.content}
                                        onChange={(e) =>
                                            setModalNote({ ...modalNote, content: e.target.value })
                                        }
                                    />
                                    <select
                                        className="border p-2 rounded-md shadow-sm focus:ring-2 focus:ring-blue-300"
                                        value={modalNote.tag}
                                        onChange={(e) =>
                                            setModalNote({ ...modalNote, tag: e.target.value })
                                        }
                                    >
                                        <option value="complete">Complete</option>
                                        <option value="incomplete">Incomplete</option>
                                        <option value="process">Process</option>
                                    </select>
                                    <button
                                        className="bg-rose-400 text-white px-4 py-2 rounded-lg shadow-md hover:shadow-xl transition-shadow"
                                        onClick={() =>
                                            updateNote(
                                                modalNote.id,
                                                modalNote.title,
                                                modalNote.content,
                                                modalNote.tag
                                            )
                                        }
                                    >
                                        Save
                                    </button>
                                </div>
                            ) : (
                                <div>
                                    <h2 className="text-xl font-bold mb-2">{modalNote.title}</h2>
                                    <p className="mb-2 text-gray-700">{modalNote.content}</p>
                                    <p className="text-sm mb-2 text-gray-500">Tag: {modalNote.tag}</p>
                                    {(page === "all" ||
                                        (page === "notes" &&
                                            notes.find((n) => n.id === modalNote.id))) && (
                                            <button
                                                onClick={() => setIsEditing(true)}
                                                className="bg-blue-500 text-white px-4 py-1 rounded-lg shadow hover:shadow-md transition-shadow mr-2 font-semibold"
                                            >
                                                Edit
                                            </button>
                                        )}
                                </div>
                            )}

                            
                            <div className="flex gap-2 mt-4 flex-wrap">
                                {(page === "notes" ||
                                    (page === "all" &&
                                        notes.find((n) => n.id === modalNote.id))) && (
                                        <>
                                            <button
                                                onClick={() => togglePinAndClose(modalNote, "notes")}
                                                className="px-3 py-1 bg-yellow-300 rounded-lg shadow hover:shadow-md transition-shadow"
                                            >
                                                {modalNote.pinned ? "Unpin" : "Pin"}
                                            </button>
                                            <button
                                                onClick={() => archiveNote(modalNote)}
                                                className="px-3 py-1 bg-blue-300 rounded-lg shadow hover:shadow-md transition-shadow"
                                            >
                                                Archive
                                            </button>
                                            <button
                                                onClick={() => trashNote(modalNote, "notes")}
                                                className="px-3 py-1 bg-red-300 rounded-lg shadow hover:shadow-md transition-shadow"
                                            >
                                                Trash
                                            </button>
                                        </>
                                    )}
                                {(page === "archive" ||
                                    (page === "all" &&
                                        archiveNotes.find((n) => n.id === modalNote.id))) && (
                                        <>
                                            <button
                                                onClick={() => togglePinAndClose(modalNote, "archive")}
                                                className="px-3 py-1 bg-yellow-300 rounded-lg shadow hover:shadow-md transition-shadow"
                                            >
                                                {modalNote.pinned ? "Unpin" : "Pin"}
                                            </button>
                                            <button
                                                onClick={() => trashNote(modalNote, "archive")}
                                                className="px-3 py-1 bg-red-300 rounded-lg shadow hover:shadow-md transition-shadow"
                                            >
                                                Trash
                                            </button>
                                            <button
                                                onClick={() => restoreNote(modalNote, "archive")}
                                                className="px-3 py-1 bg-green-300 rounded-lg shadow hover:shadow-md transition-shadow"
                                            >
                                                Restore
                                            </button>
                                        </>
                                    )}
                                {(page === "trash" ||
                                    (page === "all" &&
                                        trashNotes.find((n) => n.id === modalNote.id))) && (
                                        <>
                                            <button
                                                onClick={() => restoreNote(modalNote, "trash")}
                                                className="px-3 py-1 bg-green-300 rounded-lg shadow hover:shadow-md transition-shadow"
                                            >
                                                Restore
                                            </button>
                                            <button
                                                onClick={() => deleteNotePermanently(modalNote, "trash")}
                                                className="px-3 py-1 bg-red-500 text-white rounded-lg shadow hover:shadow-md transition-shadow"
                                            >
                                                Delete
                                            </button>
                                        </>
                                    )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default NoteApp;