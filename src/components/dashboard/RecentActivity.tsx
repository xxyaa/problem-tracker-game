import React from 'react';
import { motion } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';
import { ActivityLog } from '../../types';
import { CheckCircle, PlusCircle, Trophy, Pause, Play, AlertCircle } from 'lucide-react';

interface RecentActivityProps {
  activity: ActivityLog[];
}

function getActivityIcon(type: ActivityLog['type']) {
  switch (type) {
    case 'milestone_completed': return <CheckCircle size={16} className="text-green-500" />;
    case 'problem_created': return <PlusCircle size={16} className="text-blue-500" />;
    case 'problem_resolved': return <CheckCircle size={16} className="text-purple-500" />;
    case 'achievement_unlocked': return <Trophy size={16} className="text-yellow-500" />;
    case 'problem_paused': return <Pause size={16} className="text-orange-500" />;
    case 'problem_resumed': return <Play size={16} className="text-teal-500" />;
    default: return <AlertCircle size={16} className="text-gray-500" />;
  }
}

export const RecentActivity: React.FC<RecentActivityProps> = ({ activity }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-200 dark:border-gray-700">
      <h3 className="font-bold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
      {activity.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400 text-sm text-center py-6">No activity yet. Start by creating a problem!</p>
      ) : (
        <div className="space-y-3 max-h-72 overflow-y-auto">
          {activity.slice(0, 15).map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-start gap-3"
            >
              <div className="mt-0.5 flex-shrink-0">{getActivityIcon(item.type)}</div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-700 dark:text-gray-300 truncate">{item.description}</p>
                <p className="text-xs text-gray-400 dark:text-gray-500">
                  {formatDistanceToNow(new Date(item.timestamp), { addSuffix: true })}
                </p>
              </div>
              {item.points && (
                <span className="text-xs font-bold text-yellow-500 flex-shrink-0">+{item.points}</span>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};
