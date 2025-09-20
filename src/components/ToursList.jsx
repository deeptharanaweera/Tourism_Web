"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, getDocs, query, orderBy, limit } from "firebase/firestore";

export default function ToursList() {
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const q = query(collection(db, "tours"), orderBy("createdAt", "desc"), limit(6));
        const snap = await getDocs(q);
        setTours(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      } catch (e) {
        setError(e?.message || "Failed to load tours");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) return <p>Loading tours...</p>;
  if (error) return <p className="text-red-600">{error}</p>;
  if (!tours.length) return <p>No tours available.</p>;

  return (
    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 w-full">
      {tours.map((tour) => (
        <div key={tour.id} className="border rounded p-4">
          <h3 className="font-semibold text-lg">{tour.name || "Untitled Tour"}</h3>
          {tour.location && <p className="text-sm text-gray-600">{tour.location}</p>}
          {tour.price && <p className="mt-2 font-medium">${tour.price}</p>}
        </div>
      ))}
    </div>
  );
} 