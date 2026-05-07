import React from "react";
import { Link } from "react-router-dom";

function Dashboard() {
    return (    
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
                <h2 className="text-xl font-bold mb-4 text-center">Dashboard</h2>
                <p className="text-gray-600 text-center mb-4">Inventory Management System</p>
                <div className="flex flex-col gap-4">
                  
                    <Link to="/stockin" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                        Go to Stock In
                    </Link>
                    <Link to="/stockout" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                        Go to Stock Out
                    </Link>
                    <Link to="/sparepart" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                        Go to Spare Parts
                    </Link>
                    <Link to="/report" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                        Go to Reports
                    </Link>
                        <Link to="/" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">      
                        Logout
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;