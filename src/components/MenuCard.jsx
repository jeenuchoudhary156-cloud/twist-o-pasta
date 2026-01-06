import { motion } from "framer-motion";

export default function MenuCard({ item }) {
  return (
    <motion.div
      whileHover={{
        y: -12,
        rotateX: 6,
        rotateY: -6,
        scale: 1.05,
      }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
      className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl overflow-hidden cursor-pointer"
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* IMAGE */}
      <div className="h-48 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* CONTENT */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-800">
          {item.name}
        </h3>
        <p className="text-orange-600 font-semibold mt-2">
          {item.price}
        </p>

        <button className="mt-4 w-full bg-orange-600 text-white py-2 rounded-lg hover:bg-orange-700 transition">
          Order on WhatsApp
        </button>
      </div>
    </motion.div>
  );
}
