import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
    return (
        <div className="min-h-screen bg-linear-to-br from-blue-100 to-purple-200 flex items-center justify-center px-4">

            <div className="bg-white shadow-2xl rounded-2xl p-10 max-w-md w-full text-center">

              
                <h1 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">
                    📝 NOTE APP
                </h1>

                <p className="text-gray-600 mb-8">
                    Organize your thoughts, tasks, and ideas easily.
                    Create, archive, and manage your notes in one place.
                </p>

               
                <div className="flex flex-col gap-4">
                    <Link to="/login">
                        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg shadow-md transition duration-300">
                            Get Started
                        </button>
                    </Link>

                    <Link to="/note">
                        <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg shadow-md transition duration-300">
                            Create Note
                        </button>
                    </Link>
                </div>

            </div>

        </div>
    );
};

export default Home;