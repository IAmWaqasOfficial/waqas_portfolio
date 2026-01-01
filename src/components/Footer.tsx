const Footer = () => {
    return (
        <footer className="bg-white dark:bg-neutral-950 border-t border-gray-200 dark:border-white/10 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <p className="text-gray-600 dark:text-gray-400 font-medium text-lg">
                    &copy; {new Date().getFullYear()} Waqas Irshad. All rights reserved.
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-500 mt-4 flex items-center justify-center gap-2">
                    Built with <span className="text-blue-500">Next.js</span> & <span className="text-purple-500">Flutter Love</span>
                </p>
            </div>
        </footer>
    );
};

export default Footer;
