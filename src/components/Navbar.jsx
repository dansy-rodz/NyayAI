import { UserButton } from "@clerk/clerk-react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold text-indigo-600">NyayAI ⚖️</h1>
      
      <div className="flex space-x-6">
        <Link to="/" className="text-gray-700 hover:text-indigo-600">Home</Link>
        <Link to="/chat" className="text-gray-700 hover:text-indigo-600">Chat</Link>
        <Link to="/Templates" className="text-gray-700 hover:text-indigo-600">Documents</Link>
        <Link to="/emergency" className="text-gray-700 hover:text-indigo-600">Emergency</Link>
      </div>

      <div className="flex items-center space-x-3">
        <select className="border rounded px-2 py-1">
          <option value="en">English</option>
        <option value="hi">हिन्दी</option>
        <option value="mr">मराठी</option>
        <option value="te">తెలుగు</option>
        <option value="ta">தமிழ்</option>
        <option value="gu">ગુજરાતી</option>
        <option value="bn">বাংলা</option>
        <option value="ur">اردو</option>
        </select>
        <UserButton afterSignOutUrl="/login" />
      </div>
    </nav>
  );
}
