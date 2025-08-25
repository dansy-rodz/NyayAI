export default function Emergency() {
  const emergencyContacts = [
    {
      name: "Police Helpline",
      type: "General Emergency",
      phone: "100",
      distance: "0 km",
      rating: "⭐ 5.0",
      address: "Nearest Police Station",
    },
    {
      name: "Women Helpline",
      type: "Women's Safety",
      phone: "1091",
      distance: "0 km",
      rating: "⭐ 4.8",
      address: "Available Nationwide",
    },
    {
      name: "Legal Aid Helpline",
      type: "Free Legal Help",
      phone: "15100",
      distance: "0 km",
      rating: "⭐ 4.6",
      address: "Legal Services Authority",
    },
    {
      name: "Ambulance",
      type: "Medical Emergency",
      phone: "108",
      distance: "0 km",
      rating: "⭐ 4.9",
      address: "Nearest Hospital",
    },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-red-600">🚨 Emergency Help</h1>
      <p className="mt-2 text-gray-600">
        Find nearby emergency contacts and services:
      </p>

      <div className="mt-6 space-y-4">
        {emergencyContacts.map((contact, index) => (
          <div
            key={index}
            className="border rounded-2xl p-4 shadow-sm hover:shadow-md transition bg-white"
          >
            <h2 className="text-lg font-semibold">{contact.name}</h2>
            <p className="text-green-600">{contact.type}</p>
            <div className="flex items-center text-sm text-gray-600 mt-1">
              <span className="mr-4">📍 {contact.distance}</span>
              <span>{contact.rating}</span>
            </div>
            <p className="text-sm text-gray-500">{contact.address}</p>

            <div className="flex gap-3 mt-4">
              <a
                href={`tel:${contact.phone}`}
                className="flex-1 bg-green-600 text-white py-2 rounded-lg text-center font-medium"
              >
                📞 Call
              </a>
              <button className="flex-1 bg-blue-50 text-blue-600 py-2 rounded-lg font-medium">
                ➡️ Directions
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
