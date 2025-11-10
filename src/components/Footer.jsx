import React from 'react';

const Footer = () => {
  return (
    <footer className="mt-10 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-4 py-6 text-sm text-gray-600 dark:text-gray-300 flex flex-col md:flex-row items-center justify-between">
        <div className="mb-3 md:mb-0">© {new Date().getFullYear()} StockPredict. All rights reserved.</div>
        <div className="flex space-x-6">
          <a className="hover:text-blue-600" href="#">Privacy</a>
          <a className="hover:text-blue-600" href="#">Terms</a>
          <a className="hover:text-blue-600" href="#">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


