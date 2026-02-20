import React from 'react';

const Contact = () => {
    return (
        <footer className="bg-charcoal text-white pt-24 pb-12 relative overflow-hidden">
            <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent opacity-50"></div>

            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 mb-16 relative z-10">
                <div>
                    <h2 className="text-3xl font-serif text-dusty-rose mb-6">Begin Your Healing Journey</h2>
                    <p className="text-gray-400 mb-8 font-light max-w-md">
                        Ready to restore balance? Contact us to schedule your consultation or learn more about our treatments.
                    </p>

                    <div className="space-y-4 text-gray-300 font-light">
                        <p>123 Wellness Blvd, Healing City, HC 90210</p>
                        <p>hello@acupuncture-balance.com</p>
                        <p>(555) 123-4567</p>
                    </div>
                </div>

                <form className="space-y-4">
                    <input
                        type="text"
                        placeholder="Name"
                        className="w-full bg-white/5 border border-white/10 p-4 focus:outline-none focus:border-dusty-rose transition-colors text-white placeholder-gray-500 font-light"
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        className="w-full bg-white/5 border border-white/10 p-4 focus:outline-none focus:border-dusty-rose transition-colors text-white placeholder-gray-500 font-light"
                    />
                    <textarea
                        placeholder="Message"
                        rows="4"
                        className="w-full bg-white/5 border border-white/10 p-4 focus:outline-none focus:border-dusty-rose transition-colors text-white placeholder-gray-500 font-light"
                    ></textarea>
                    <button className="px-8 py-3 bg-dusty-rose text-charcoal font-serif hover:bg-white transition-colors duration-300 w-full md:w-auto">
                        Send Message
                    </button>
                </form>
            </div>

            <div className="container mx-auto px-6 pt-8 border-t border-white/10 text-center text-gray-500 text-sm font-light">
                &copy; {new Date().getFullYear()} Acupuncture Balance. All rights reserved.
            </div>
        </footer>
    );
};

export default Contact;
