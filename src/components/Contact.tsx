"use client";

import { MessageSquare, MapPin, Clock, Phone, Mail } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#FCFCFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">Get In Touch</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-light tracking-wide text-neutral-900">
            Connect With <span className="italic font-normal text-[#D4AF37]">Bella Snatched</span>
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 font-light">
            We are here to help you size, select, and finalize your shapewear purchases. Reach out directly on WhatsApp or drop by our showroom.
          </p>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Contact Cards */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="bg-[#F5F5F3] p-8 rounded-2xl border border-neutral-100 space-y-6">
              <h3 className="font-serif text-xl font-bold text-neutral-950">Store Details</h3>
              <div className="space-y-4">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-white text-[#D4AF37] rounded-xl shadow-sm border border-neutral-200">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500">Corporate Address</h4>
                    <p className="text-sm text-neutral-800 font-medium mt-1">
                      H-II-22, Tigri J.J Colony, <br />
                      New Delhi - 110080, India
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-white text-[#D4AF37] rounded-xl shadow-sm border border-neutral-200">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500">Business Hours</h4>
                    <p className="text-sm text-neutral-800 font-medium mt-1">
                      Monday &ndash; Sunday <br />
                      9:00 AM &ndash; 9:00 PM IST
                    </p>
                  </div>
                </div>

                {/* Call Support */}
                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-white text-[#D4AF37] rounded-xl shadow-sm border border-neutral-200">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500">WhatsApp Hotline</h4>
                    <p className="text-sm text-neutral-800 font-medium mt-1">
                      +91 9310345873
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-white text-[#D4AF37] rounded-xl shadow-sm border border-neutral-200">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500">Email Address</h4>
                    <p className="text-sm text-neutral-800 font-medium mt-1">
                      support@bellasnatched.in
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick WhatsApp Action Card */}
            <div className="bg-black text-white p-8 rounded-2xl space-y-4">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold">Fast Assistance</span>
                <h3 className="font-serif text-lg font-semibold mt-1">Chat live with our sizing experts</h3>
                <p className="text-xs text-neutral-400 mt-2 font-light">
                  Get personalized recommendations on which bodysuit or waist trainer fits your clothes best.
                </p>
              </div>
              <a
                href="https://wa.me/919310345873"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 bg-[#25D366] hover:bg-[#20ba5a] text-white text-center text-xs font-bold uppercase tracking-widest rounded-full flex items-center justify-center gap-2 transition duration-300 shadow-md cursor-pointer"
              >
                <MessageSquare className="h-4 w-4" />
                <span>Start WhatsApp Chat</span>
              </a>
            </div>
          </div>

          {/* Google Maps placeholder */}
          <div className="lg:col-span-7 rounded-2xl overflow-hidden shadow-sm border border-neutral-200 relative min-h-[350px] bg-neutral-100 flex items-center justify-center p-6">
            {/* Styled Google Maps iframe representation/mockup for professional look */}
            <div className="absolute inset-0 z-0">
              <iframe
                title="Bella Snatched Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.5186835234153!2d77.24891117621415!3d28.524128575725206!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce114f7b49463%3A0xc07bd85bb7bf9bd4!2sTigri%20J.J%20Colony!5e0!3m2!1sen!2sin!4v1785514000000!5m2!1sen!2sin"
                className="w-full h-full border-0 grayscale opacity-80"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            {/* Map Cover floating detail */}
            <div className="relative z-10 bg-white/95 backdrop-blur-md border border-neutral-100 py-3.5 px-5 rounded-2xl shadow-lg max-w-sm flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center text-black">
                <MapPin className="h-5 w-5 text-[#D4AF37]" />
              </div>
              <div>
                <span className="font-serif text-sm font-bold text-neutral-900 block">Bella Snatched HQ</span>
                <span className="text-[10px] text-neutral-500 font-medium">Tigri J.J Colony, New Delhi</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
