import React from 'react';
import { ExternalLink, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import { App } from '../../types';
import toast from 'react-hot-toast';

interface AppCardProps {
  app: App;
  onDownload: (appId: string, apkUrl: string) => void;
}

const AppCard: React.FC<AppCardProps> = ({ app, onDownload }) => {
  const handleDownload = () => {
    onDownload(app.id, app.apkUrl);
    toast.success(`Downloading ${app.name}...`);
  };

  const handleWebsiteClick = () => {
    window.open(app.websiteUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -5 }}
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 dark:border-gray-700 overflow-hidden group"
    >
      <div className="p-6">
        <div className="flex items-start space-x-4 mb-4">
          <div className="flex-shrink-0">
            <img
              src={app.logoUrl}
              alt={`${app.name} logo`}
              className="w-16 h-16 rounded-2xl object-cover shadow-md"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&fit=crop';
              }}
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              {app.name}
            </h3>
            <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${
              app.category === 'trending' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' :
              app.category === 'popular' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
              'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
            }`}>
              {app.category}
            </span>
          </div>
        </div>

        <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 line-clamp-3">
          {app.description}
        </p>

        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-6">
          <span className="flex items-center">
            <Download className="w-4 h-4 mr-1" />
            {app.downloadCount.toLocaleString()} downloads
          </span>
        </div>

        <div className="flex space-x-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleWebsiteClick}
            className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-xl transition-all duration-200 font-medium"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Website</span>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleDownload}
            className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-xl transition-all duration-200 font-medium shadow-md"
          >
            <Download className="w-4 h-4" />
            <span>Download</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default AppCard;