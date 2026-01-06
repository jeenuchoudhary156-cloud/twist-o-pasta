export default function Footer() {
  return (
   <footer id="contact" className="bg-black text-white/70 px-6 md:px-20 py-20 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">

        {/* BRAND */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-4">
            Twist-O-Pasta
          </h3>
          <p className="text-white/60">
            Desi mood, Italian food.<br />
            Serving fresh pasta with love in Kota.
          </p>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">
            Contact
          </h4>
          <p>📍 Kota, Rajasthan</p>
          <p>📞 +91 6377314402</p>
          <p>💬 WhatsApp Orders Available</p>
        </div>

        {/* LEGAL */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">
            Legal
          </h4>
          <p>© {new Date().getFullYear()} Twist-O-Pasta</p>
          <p>All rights reserved.</p>
          <p>Images & videos are for demo use.</p>
        </div>

      </div>

      <div className="text-center text-white/40 text-sm mt-16">
        Designed & developed with ❤️ for Twist-O-Pasta
      </div>
    </footer>
  );
}
