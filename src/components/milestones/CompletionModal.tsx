import React, { useState } from 'react';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';

interface CompletionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (data: { issuesEncountered: string; solution: string }) => void;
  milestoneTitle: string;
}

export const CompletionModal: React.FC<CompletionModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  milestoneTitle,
}) => {
  const [issuesEncountered, setIssuesEncountered] = useState('');
  const [solution, setSolution] = useState('');

  const handleConfirm = () => {
    onConfirm({ issuesEncountered, solution });
    setIssuesEncountered('');
    setSolution('');
  };

  const inputClass =
    'w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none';
  const labelClass = 'block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1';

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Complete Milestone" size="md">
      <div className="p-6 space-y-4">
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4">
          <p className="text-sm text-blue-700 dark:text-blue-300">
            🎯 Completing: <strong>{milestoneTitle}</strong>
          </p>
        </div>

        <div>
          <label className={labelClass}>Issues Encountered (optional)</label>
          <textarea
            className={`${inputClass} h-24`}
            placeholder="What challenges did you face?"
            value={issuesEncountered}
            onChange={(e) => setIssuesEncountered(e.target.value)}
          />
        </div>

        <div>
          <label className={labelClass}>Solution / Notes (optional)</label>
          <textarea
            className={`${inputClass} h-24`}
            placeholder="How did you solve it? Any notes for future reference?"
            value={solution}
            onChange={(e) => setSolution(e.target.value)}
          />
        </div>

        <div className="flex gap-3">
          <Button variant="success" className="flex-1" onClick={handleConfirm}>
            ✓ Complete Milestone
          </Button>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </div>
    </Modal>
  );
};
