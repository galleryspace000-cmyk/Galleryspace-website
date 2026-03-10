import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#e0e0e0] bg-white">

      <div className="py-24 px-[8%] flex flex-col md:flex-row justify-between gap-12 md:gap-8">

        {/* Column 1 */}
        <div className="flex-1 space-y-8">
          <div className="font-serif font-bold text-4xl text-[#1A1A1A]">
            Gallery Space
          </div>

          <div className="space-y-4">
            <h4 className="font-serif text-xl italic">Contact Us</h4>
            <div className="text-gray-500 text-sm space-y-2">
              <p>259/C, Road No. 12, MLA Colony Banjara Hills Hyderabad, Telangana - 500034 India</p>
              <p>+91 98765 43210</p>
              <p>galleryspace02@gmail.com</p>
            </div>
          </div>
        </div>

        {/* Column 2 */}
        <div className="flex-1 space-y-8">
          <h4 className="font-serif text-xl italic">Opening Hours</h4>
          <p className="text-sm text-gray-500">Mon–Sat: 10AM–7PM</p>
          <p className="text-sm text-gray-500">Sun: 11AM–5PM</p>
        </div>

        {/* Column 3 */}
        <div className="flex-1 flex justify-start md:justify-end">
          <div className="w-full max-h-[200px] aspect-square border">
            <iframe
              title="Map"
              className="w-full h-full"
              loading="lazy"
              src="https://www.google.com/maps/embed?pb=..."
            />
          </div>
        </div>

      </div>

      {/* Copyright bar */}
      <div className="py-8 text-center text-[10px] uppercase tracking-widest text-gray-400 border-t border-gray-200">
        © 2025 Gallery Space Hyderabad. All Rights Reserved.
      </div>

    </footer>
  );
};

export default Footer;
