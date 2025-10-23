import React from 'react';

// Social Media Icons
const TelegramIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.85-1.79 8.35c-.14.65-.54.81-1.08.5l-2.67-1.97-1.29 1.24c-.14.14-.26.26-.53.26l.19-2.73 5.04-4.56c.21-.19-.05-.3-.33-.11l-6.23 3.9-2.61-.81c-.65-.21-.66-.67.14-1l10.8-4.2c.55-.21.98.14.81.85z"/></svg>
);

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.79.46 3.48 1.32 4.95L2 22l5.25-1.38c1.41.79 3.02 1.22 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zM9.53 7.89c.2-.23.46-.38.72-.42.27-.04.55-.04.81.01.27.05.5.15.69.3h.01c.15.12.29.28.39.47.1.19.16.38.19.59.03.21.02.43-.03.63-.05.2-.14.39-.28.57l-.01.02-1.7 2.92c-.22.38-.13.87.21 1.16.23.2.53.32.83.32.22 0 .43-.06.63-.18l.11-.07c.22-.14.43-.3.63-.48l.07-.07c.23-.23.53-.36.85-.36.32 0 .61.13.82.34l.42.42c.18.18.3.41.34.66.04.25.02.51-.07.75-.09.24-.24.45-.43.62l-.01.01c-.52.48-1.13.84-1.8 1.06-.67.22-1.38.3-2.1.22-.72-.08-1.41-.3-2.04-.65s-1.2-.82-1.69-1.38-0.9-1.18-1.2-1.84c-.3-.66-.48-1.36-.52-2.09-.04-.73.08-1.44.35-2.11.27-.67.68-1.28 1.2-1.78z"/></svg>
);

const FacebookIcon = ({ className }: { className?: string }) => (
 <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.128 22 16.991 22 12z"/></svg>
);

const XIcon = ({ className }: { className?: string }) => (
 <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
 <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.584.069-4.85c.149-3.225 1.664-4.771 4.919-4.919C8.416 2.175 8.796 2.163 12 2.163zm0 1.802c-3.116 0-3.483.011-4.69.068-2.618.12-3.636 1.15-3.753 3.753-.057 1.207-.068 1.574-.068 4.69s.011 3.483.068 4.69c.117 2.603 1.135 3.633 3.753 3.753 1.207.057 1.574.068 4.69.068s3.483-.011 4.69-.068c2.618-.12 3.636-1.15 3.753-3.753.057-1.207.068-1.574.068-4.69s-.011-3.483-.068-4.69c-.117-2.603-1.135-3.633-3.753-3.753C15.483 3.975 15.116 3.965 12 3.965z M12 6.837c-2.846 0-5.163 2.317-5.163 5.163s2.317 5.163 5.163 5.163 5.163-2.317 5.163-5.163-2.317-5.163-5.163-5.163zm0 8.529c-1.856 0-3.366-1.51-3.366-3.366s1.51-3.366 3.366-3.366 3.366 1.51 3.366 3.366-1.51 3.366-3.366 3.366zM16.949 6.305c-.777 0-1.408.631-1.408 1.408s.631 1.408 1.408 1.408 1.408-.631 1.408-1.408-.631-1.408-1.408-1.408z"/></svg>
);


const PhoneIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 6.75Z" />
  </svg>
);

const EnvelopeIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
  </svg>
);


export const ContactPage: React.FC = () => {
  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 animate-fade-in">
      <div className="max-w-4xl mx-auto">
        <div className="text-center">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl text-gray-900 dark:text-white">
                Contact Us
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-500 dark:text-gray-400">
                We're here to help. Reach out to us through any of the channels below.
            </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Details */}
            <div className="bg-white dark:bg-slate-800 p-8 rounded-lg shadow-lg">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Get in Touch</h2>
                <div className="space-y-6">
                    <div>
                        <div className="flex items-center gap-3">
                            <PhoneIcon className="w-6 h-6 text-primary-500"/>
                            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Phone</h3>
                        </div>
                        <div className="mt-2 ml-9 space-y-1 text-gray-600 dark:text-gray-400">
                            <p><a href="tel:+1-555-123-4567" className="hover:text-primary-500 transition-colors">+1 (555) 123-4567</a></p>
                            <p><a href="tel:+1-555-123-7654" className="hover:text-primary-500 transition-colors">+1 (555) 123-7654</a></p>
                        </div>
                    </div>
                     <div>
                        <div className="flex items-center gap-3">
                            <EnvelopeIcon className="w-6 h-6 text-primary-500"/>
                            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Email</h3>
                        </div>
                        <div className="mt-2 ml-9 space-y-1 text-gray-600 dark:text-gray-400">
                           <p><a href="mailto:info@clinicdir.com" className="hover:text-primary-500 transition-colors">info@clinicdir.com</a></p>
                           <p><a href="mailto:support@clinicdir.com" className="hover:text-primary-500 transition-colors">support@clinicdir.com</a></p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Social Media */}
            <div className="bg-white dark:bg-slate-800 p-8 rounded-lg shadow-lg flex flex-col justify-center">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">Follow Us</h2>
                 <div className="flex justify-center items-center gap-6 text-gray-500 dark:text-gray-400">
                    <a href="https://telegram.org/" target="_blank" rel="noopener noreferrer" aria-label="Telegram" className="hover:text-primary-500 transition-colors"><TelegramIcon className="w-8 h-8"/></a>
                    <a href="https://whatsapp.com/" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="hover:text-primary-500 transition-colors"><WhatsAppIcon className="w-8 h-8"/></a>
                    <a href="https://facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-primary-500 transition-colors"><FacebookIcon className="w-8 h-8"/></a>
                    <a href="https://x.com/" target="_blank" rel="noopener noreferrer" aria-label="X" className="hover:text-primary-500 transition-colors"><XIcon className="w-8 h-8"/></a>
                    <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-primary-500 transition-colors"><InstagramIcon className="w-8 h-8"/></a>
                </div>
            </div>
        </div>
      </div>
       <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};