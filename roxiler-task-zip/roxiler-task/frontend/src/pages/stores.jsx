import { useEffect, useState } from "react";
import api from "../api/axios";

function Stores() {
  const [stores, setStores] = useState([]);
  const [ratings, setRatings] = useState({}); // storeId → rating
  const [loading, setLoading] = useState(false);

  // Fetch all stores
  useEffect(() => {
    const fetchStores = async () => {
      try {
        const res = await api.get("/stores");
        setStores(res.data);
      } catch (err) {
        console.error("Error fetching stores:", err);
      }
    };
    fetchStores();
  }, []);

  // Handle rating input change
  const handleRatingChange = (storeId, value) => {
    setRatings({ ...ratings, [storeId]: value });
  };

  // Submit rating to backend
  const submitRating = async (storeId) => {
    const ratingValue = ratings[storeId];
    if (!ratingValue) return alert("Please enter a rating (1-5)");

    try {
      setLoading(true);
      await api.post("/ratings", { storeId, rating: ratingValue });
      alert("✅ Rating submitted successfully!");
    } catch (err) {
      console.error("Error submitting rating:", err);
      alert(err.response?.data?.message || "Failed to submit rating");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Stores</h2>

      <div className="grid gap-4">
        {stores.map((store) => (
          <div key={store.id} className="p-4 bg-white rounded-lg shadow">
            <h3 className="text-lg font-semibold">{store.name}</h3>
            <p>{store.address}</p>
            <p className="text-sm text-gray-500">{store.email}</p>

            {/* Rating input */}
            <div className="mt-3 flex items-center gap-2">
              <input
                type="number"
                min="1"
                max="5"
                value={ratings[store.id] || ""}
                onChange={(e) => handleRatingChange(store.id, e.target.value)}
                className="w-16 p-1 border rounded"
                placeholder="1-5"
              />
              <button
                onClick={() => submitRating(store.id)}
                disabled={loading}
                className="px-3 py-1 bg-blue-600 text-white rounded disabled:opacity-50"
              >
                {loading ? "Submitting..." : "Rate"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Stores;