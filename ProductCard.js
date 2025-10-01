// components/ProductCard.js
export default function ProductCard({ p }) {
  return (
    <div className="border rounded-lg p-3 bg-white">
      <div className="h-40 bg-gray-100 rounded flex items-center justify-center text-gray-400">Image</div>
      <div className="mt-3">
        <div className="font-semibold">{p.title}</div>
        <div className="text-sm text-gray-600">{p.region} • {p.category}</div>
        <div className="mt-2 flex items-center justify-between">
          <div className="font-bold">₹{p.price}</div>
          <button className="text-sm px-2 py-1 bg-indigo-600 text-white rounded">Buy</button>
        </div>
      </div>
    </div>
  );
}
