import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 md:pt-40 px-4 md:px-8 pb-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 max-w-6xl mx-auto">

        {/* Info */}
        <div className="order-2 md:order-1">
          <h1 className="text-3xl md:text-4xl font-serif tracking-wide mb-8 md:mb-12">CONTACT US</h1>

          <div className="space-y-8 md:space-y-10">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">Visit</h3>
              <p className="text-base md:text-lg leading-relaxed">
                Gallery Space<br />
                259/C, Road No. 12, MLA Colony<br />
                Banjara Hills<br />
                Hyderabad, Telangana - 500034 India
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">Connect</h3>
              <p className="text-base md:text-lg">galleryspace02@gmail.com</p>
              <p className="text-base md:text-lg">+91 40 2355 1234</p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">Hours</h3>
              <p className="text-base md:text-lg">Tuesday — Sunday</p>
              <p className="text-base md:text-lg">11:00 AM — 7:00 PM</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="order-1 md:order-2 bg-white p-6 md:p-12 shadow-sm border border-gray-100">
          <form id="contact-form" className="space-y-6 md:space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest mb-2">Name</label>
              <input type="text" id="name" name="name" className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black transition-colors" />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest mb-2">Email</label>
              <input type="email" id="email" name="email" className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black transition-colors" />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest mb-2">Message</label>
              <textarea id="message" name="message" rows={4} className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black transition-colors resize-none"></textarea>
            </div>
            <button type="submit" className="bg-[#1A1A1A] text-white px-10 py-4 text-xs font-bold uppercase tracking-[0.2em] hover:opacity-90 transition-opacity w-full md:w-auto">
              Send Message
            </button>
          </form>
        </div>

      </div>

    </div>
  );
};

export default Contact;