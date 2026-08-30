import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { useEffect, useRef, useState } from "react";

import Navbar from "../component/Navbar";
import Footer from "../component/Footer";

const API_URL = "/api/password";

const emptyForm = {
    website: "",
    username: "",
    password: "",
};

function App() {
    const [text, setText] = useState(emptyForm);
    const [list, setList] = useState([]);
    const [editId, setEditId] = useState(null);
    const [loading, setLoading] = useState(false);

    const passRef = useRef(null);

    // Get passwords
    useEffect(() => {
        const getPasswords = async () => {
            try {
                const response = await fetch(API_URL);

                if (!response.ok) {
                    throw new Error("Failed to fetch passwords");
                }

                const data = await response.json();
                setList(data);
            } catch (error) {
                console.error(error);
                toast.error("Failed to load passwords");
            }
        };

        getPasswords();
    }, []);

    // Input change
    const handleChange = (e) => {
        const { name, value } = e.target;

        setText((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Show / hide password
    const showPassword = () => {
        if (!passRef.current) return;

        passRef.current.type =
            passRef.current.type === "password"
                ? "text"
                : "password";
    };

    // Reset form
    const resetForm = () => {
        setText(emptyForm);
        setEditId(null);

        if (passRef.current) {
            passRef.current.type = "password";
        }
    };

    // Save / Update
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (
            !text.website.trim() ||
            !text.username.trim() ||
            !text.password.trim()
        ) {
            toast.error("Please fill all fields");
            return;
        }

        setLoading(true);

        try {
            // UPDATE
            if (editId) {
                const response = await fetch(
                    `${API_URL}/${editId}`,
                    {
                        method: "PUT",
                        headers: {
                            "Content-Type": "application/json",
                        },
                        body: JSON.stringify(text),
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || "Update failed"
                    );
                }

                setList((prevList) =>
                    prevList.map((item) =>
                        item._id === editId
                            ? data.password
                            : item
                    )
                );

                toast.success("Password updated!");
                resetForm();

                return;
            }

            // CREATE
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(text),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Save failed"
                );
            }

            const getResponse = await fetch(API_URL);
            const passwords = await getResponse.json();

            setList(passwords);

            toast.success("Password saved!");
            resetForm();
        } catch (error) {
            console.error(error);
            toast.error(error.message || "Server error");
        } finally {
            setLoading(false);
        }
    };

    // Edit
    const handleEdit = (item) => {
        setText({
            website: item.website,
            username: item.username,
            password: item.password,
        });

        setEditId(item._id);

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    // Delete
    const handleDelete = async (item) => {
        const confirmDelete = window.confirm(
            `Delete password for ${item.website}?`
        );

        if (!confirmDelete) return;

        try {
            const response = await fetch(
                `${API_URL}/${item._id}`,
                {
                    method: "DELETE",
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Delete failed"
                );
            }

            setList((prevList) =>
                prevList.filter(
                    (password) =>
                        password._id !== item._id
                )
            );

            if (editId === item._id) {
                resetForm();
            }

            toast.success("Password deleted!");
        } catch (error) {
            console.error(error);
            toast.error(error.message || "Server error");
        }
    };

    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={2000}
                newestOnTop
            />

            <div className="min-h-screen flex flex-col">

                {/* Background */}
                <div className="fixed inset-0 -z-10 overflow-hidden bg-green-50 bg-[linear-gradient(to_right,#22c55e15_1px,transparent_1px),linear-gradient(to_bottom,#22c55e15_1px,transparent_1px)] bg-[size:14px_24px]">
                    <div className="absolute left-1/2 top-0 h-[220px] w-[220px] -translate-x-1/2 rounded-full bg-green-300 opacity-30 blur-[90px] sm:h-[310px] sm:w-[310px]" />
                </div>

                <Navbar />

                <main className="flex-1 px-4 pb-10 pt-24 sm:px-6">

                    {/* Logo */}
                    <div className="mx-auto flex w-full max-w-3xl flex-col items-center text-center">
                        <div className="flex items-center text-2xl font-semibold sm:text-3xl">
                            <span className="font-bold text-green-600">
                                &lt;
                            </span>

                            <span className="text-black">
                                Pass
                            </span>

                            <span className="text-green-600">
                                OP
                            </span>

                            <span className="font-bold text-green-600">
                                /&gt;
                            </span>
                        </div>

                        <p className="mt-1 text-sm text-gray-700 sm:text-base">
                            Your Own Password Manager
                        </p>
                    </div>

                    {/* FORM */}
                    <form
                        onSubmit={handleSubmit}
                        className="mx-auto mt-8 w-full max-w-3xl"
                    >
                        {/* Website */}
                        <input
                            type="text"
                            name="website"
                            value={text.website}
                            onChange={handleChange}
                            placeholder="🌐 Website URL"
                            className="mb-4 w-full rounded-2xl border-2 border-green-300 bg-white px-4 py-3 text-sm outline-none transition-all focus:border-green-500 focus:ring-4 focus:ring-green-200 sm:px-5 sm:text-base"
                        />

                        {/* Username + Password */}
                        <div className="flex flex-col gap-4 md:flex-row">
                            <input
                                type="text"
                                name="username"
                                value={text.username}
                                onChange={handleChange}
                                placeholder="👤 Username"
                                className="w-full min-w-0 flex-1 rounded-2xl border-2 border-green-300 bg-white px-4 py-3 text-sm outline-none transition-all focus:border-green-500 focus:ring-4 focus:ring-green-200 sm:px-5 sm:text-base"
                            />

                            <div className="relative w-full min-w-0 flex-1">
                                <input
                                    ref={passRef}
                                    type="password"
                                    name="password"
                                    value={text.password}
                                    onChange={handleChange}
                                    placeholder="🔒 Password"
                                    className="w-full rounded-2xl border-2 border-green-300 bg-white px-4 py-3 pr-14 text-sm outline-none transition-all focus:border-green-500 focus:ring-4 focus:ring-green-200 sm:px-5 sm:text-base"
                                />

                                <button
                                    type="button"
                                    onClick={showPassword}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 sm:right-4"
                                >
                                    <lord-icon
                                        src="https://cdn.lordicon.com/izqdfqdl.json"
                                        trigger="click"
                                        colors="primary:#16a34a"
                                        style={{
                                            width: "27px",
                                            height: "27px",
                                        }}
                                    />
                                </button>
                            </div>
                        </div>

                        {/* Buttons */}
                        <div className="mt-6 flex flex-col justify-center gap-3 xs:flex-row sm:flex-row">
                            {editId && (
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="rounded-full border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 sm:text-base"
                                >
                                    Cancel
                                </button>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="rounded-full border border-green-400/50 bg-green-600 px-7 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-green-700 hover:shadow-green-500/30 disabled:cursor-not-allowed disabled:opacity-60 sm:text-base"
                            >
                                {loading
                                    ? "Saving..."
                                    : editId
                                    ? "Update"
                                    : "Save"}
                            </button>
                        </div>
                    </form>

                    {/* PASSWORD LIST */}
                    <section className="mx-auto mt-10 w-full max-w-5xl">

                        {/* Desktop Header */}
                        <div className="hidden rounded-2xl border-2 border-green-300 bg-green-600 px-5 py-3 text-sm font-semibold text-white sm:flex md:text-base">
                            <div className="w-1/3 truncate">
                                Website
                            </div>

                            <div className="w-1/4 truncate text-center">
                                Username
                            </div>

                            <div className="w-1/4 truncate text-center">
                                Password
                            </div>

                            <div className="w-1/4 truncate text-center">
                                Action
                            </div>
                        </div>

                        {/* Empty */}
                        {list.length === 0 && (
                            <div className="mt-4 rounded-2xl border-2 border-green-200 bg-white/80 px-4 py-8 text-center text-sm text-gray-500 sm:text-base">
                                No passwords saved yet.
                            </div>
                        )}

                        {/* Password Cards */}
                        <div className="mt-4 space-y-4">
                            {list.map((item) => (
                                <div
                                    key={item._id}
                                    className="rounded-2xl border-2 border-green-300 bg-green-100 p-4 shadow-sm transition hover:shadow-md sm:px-5 sm:py-4"
                                >
                                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">

                                        {/* Website */}
                                        <div className="w-full min-w-0 sm:w-1/3">
                                            <p className="mb-1 text-xs font-semibold text-gray-500 sm:hidden">
                                                Website
                                            </p>

                                            <a
                                                href={
                                                    item.website.startsWith(
                                                        "https://"
                                                    )
                                                        ? item.website
                                                        : `https://${item.website}`
                                                }
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="block truncate text-sm text-red-500 hover:underline sm:text-base"
                                            >
                                                {item.website}
                                            </a>
                                        </div>

                                        {/* Username */}
                                        <div className="w-full min-w-0 sm:w-1/4 sm:text-center">
                                            <p className="mb-1 text-xs font-semibold text-gray-500 sm:hidden">
                                                Username
                                            </p>

                                            <p className="truncate text-sm sm:text-base">
                                                {item.username}
                                            </p>
                                        </div>

                                        {/* Password */}
                                        <div className="w-full min-w-0 sm:w-1/4 sm:text-center">
                                            <p className="mb-1 text-xs font-semibold text-gray-500 sm:hidden">
                                                Password
                                            </p>

                                            <p className="truncate text-sm tracking-widest sm:text-base">
                                                {"•".repeat(
                                                    Math.min(
                                                        item.password.length,
                                                        12
                                                    )
                                                )}
                                            </p>
                                        </div>

                                        {/* Actions */}
                                        <div className="flex w-full items-center justify-start gap-5 border-t border-green-200 pt-3 sm:w-1/4 sm:justify-center sm:border-0 sm:pt-0">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleEdit(item)
                                                }
                                                title="Edit"
                                                className="rounded-lg p-1 transition hover:bg-green-200"
                                            >
                                                <img
                                                    className="h-6 w-6 sm:h-7 sm:w-7"
                                                    src="https://www.svgrepo.com/show/442649/edit.svg"
                                                    alt="Edit"
                                                />
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleDelete(item)
                                                }
                                                title="Delete"
                                                className="rounded-lg p-1 transition hover:bg-green-200"
                                            >
                                                <lord-icon
                                                    src="https://cdn.lordicon.com/vgpkjbvw.json"
                                                    trigger="hover"
                                                    style={{
                                                        width: "27px",
                                                        height: "27px",
                                                        cursor: "pointer",
                                                    }}
                                                />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </main>

                <Footer />
            </div>
        </>
    );
}

export default App;