// components/InteractiveMap.js
import { useRouter } from "next/router";

export default function InteractiveMap({ onClose }) {
  const router = useRouter();

  // demo click handler: navigate to /states/<stateKey>
  function goToState(stateKey) {
    router.push(`/states/${stateKey}`);
    if (onClose) onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full p-6 relative">
        <button onClick={onClose} className="absolute right-4 top-4 text-gray-600">Close</button>
        <h3 className="text-2xl font-semibold mb-4">Select a State (demo)</h3>

        <div className="grid grid-cols-3 gap-4">
          {/* simplified demo tiles - replace with proper SVG map */}
          <div onClick={() => goToState("rajasthan")} className="cursor-pointer p-6 border rounded hover:shadow">
            <div className="font-bold">Rajasthan</div>
            <div className="text-sm text-gray-600">Desert culture, puppetry, forts</div>
          </div>

          <div onClick={() => goToState("karnataka")} className="cursor-pointer p-6 border rounded hover:shadow">
            <div className="font-bold">Karnataka</div>
            <div className="text-sm text-gray-600">Hampi, music, crafts</div>
          </div>

          <div onClick={() => goToState("west-bengal")} className="cursor-pointer p-6 border rounded hover:shadow">
            <div className="font-bold">West Bengal</div>
            <div className="text-sm text-gray-600">Terracotta, festivals</div>
          </div>

          <div onClick={() => goToState("kerala")} className="cursor-pointer p-6 border rounded hover:shadow">
            <div className="font-bold">Kerala</div>
            <div className="text-sm text-gray-600">Dance, backwaters, crafts</div>
          </div>

          <div onClick={() => goToState("assam")} className="cursor-pointer p-6 border rounded hover:shadow">
            <div className="font-bold">Assam</div>
            <div className="text-sm text-gray-600">Tea, textiles, folk arts</div>
          </div>

          <div onClick={() => goToState("uttar-pradesh")} className="cursor-pointer p-6 border rounded hover:shadow">
            <div className="font-bold">Uttar Pradesh</div>
            <div className="text-sm text-gray-600">Temples, craft clusters</div>
          </div>
        </div>
      </div>
    </div>
  );
}
