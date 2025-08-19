import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { App } from '../../types';
import AppCard from './AppCard';

interface AppGridProps {
  apps: App[];
  onDownload: (appId: string, apkUrl: string) => void;
}

const AppGrid: React.FC<AppGridProps> = ({ apps, onDownload }) => {
  if (apps.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-16"
      >
        <div className="max-w-md mx-auto">
          <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
            <span className="text-4xl">📱</span>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            No apps found
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Try adjusting your search or filter criteria
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      <AnimatePresence mode="popLayout">
        {apps.map((app) => (
          <AppCard
            key={app.id}
            app={app}
            onDownload={onDownload}
          />
        ))}
      </AnimatePresence>
    </motion.div>
  );
};

export default AppGrid;