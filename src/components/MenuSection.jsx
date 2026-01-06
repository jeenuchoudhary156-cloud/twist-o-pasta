import MenuItem3D from "./MenuItem3D";
import { menuItems } from "../data/menu";

export default function MenuSection() {
  return (
   <section id="menu" className="relative min-h-screen overflow-hidden">

      {/* BACKGROUND VIDEO */}
      <video
        src="/videos/menu-bg.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* LIGHT OVERLAY */}
      <div className="absolute inset-0 bg-black/35"></div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-40 space-y-56">

        <h2 className="text-5xl md:text-6xl font-bold text-center">
          Our <span className="text-orange-500">Menu</span>
        </h2>

        {menuItems.map((item, index) => (
          <MenuItem3D
            key={item.id}
            item={item}
            reverse={index % 2 !== 0}
          />
        ))}

      </div>
    </section>
  );
}
