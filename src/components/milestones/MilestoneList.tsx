import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Problem, Milestone } from '../../types';
import { MilestoneCard } from './MilestoneCard';
import { MilestoneForm } from './MilestoneForm';
import { CompletionModal } from './CompletionModal';
import { CelebrationAnimation } from '../common/CelebrationAnimation';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { useProblemStore } from '../../store/problemStore';
import { useGameStore } from '../../store/gameStore';
import { calculatePoints } from '../../utils/pointsCalculator';
import { checkAchievements } from '../../utils/achievementChecker';
import { Plus } from 'lucide-react';

interface MilestoneListProps {
  problem: Problem;
}

export const MilestoneList: React.FC<MilestoneListProps> = ({ problem }) => {
  const { addMilestone, updateMilestone, deleteMilestone, completeMilestone } = useProblemStore();
  const { gameState, addPoints, updateStreak, unlockAchievement, incrementCompletedMilestones } = useGameStore();
  const { problems } = useProblemStore();

  const [isAdding, setIsAdding] = useState(false);
  const [editingMilestone, setEditingMilestone] = useState<Milestone | null>(null);
  const [completingMilestone, setCompletingMilestone] = useState<Milestone | null>(null);
  const [celebration, setCelebration] = useState<{ show: boolean; points: number }>({ show: false, points: 0 });

  const handleAdd = (data: { title: string; description: string; priority: import('../../types').Priority; weight: number; targetDate?: string }) => {
    addMilestone(problem.id, { ...data, status: 'pending' });
    setIsAdding(false);
  };

  const handleEdit = (data: { title: string; description: string; priority: import('../../types').Priority; weight: number; targetDate?: string }) => {
    if (!editingMilestone) return;
    updateMilestone(problem.id, editingMilestone.id, data);
    setEditingMilestone(null);
  };

  const handleDelete = (milestoneId: string) => {
    if (confirm('Delete this milestone?')) {
      deleteMilestone(problem.id, milestoneId);
    }
  };

  const handleCompleteConfirm = (data: { issuesEncountered: string; solution: string }) => {
    if (!completingMilestone) return;

    completeMilestone(problem.id, completingMilestone.id, data);
    incrementCompletedMilestones();
    updateStreak();

    const updatedMilestone: Milestone = {
      ...completingMilestone,
      completedAt: new Date().toISOString(),
    };
    const pointsResult = calculatePoints(updatedMilestone, gameState.currentStreak);
    addPoints(pointsResult.total);

    const completedEarly =
      !!completingMilestone.targetDate &&
      new Date() < new Date(completingMilestone.targetDate);

    const newAchievements = checkAchievements(
      {
        ...gameState,
        completedMilestones: gameState.completedMilestones + 1,
      },
      problems,
      {
        justCompletedMilestone: true,
        milestoneWeight: completingMilestone.weight,
        milestoneCompletedEarly: completedEarly,
      }
    );

    let bonusPoints = 0;
    newAchievements.forEach((id) => {
      const pts = unlockAchievement(id);
      bonusPoints += pts;
    });

    setCelebration({ show: true, points: pointsResult.total + bonusPoints });
    setCompletingMilestone(null);
  };

  const pending = problem.milestones.filter((m) => m.status === 'pending');
  const completed = problem.milestones.filter((m) => m.status === 'completed');

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {completed.length}/{problem.milestones.length} completed
        </p>
        <Button variant="primary" size="sm" icon={<Plus size={14} />} onClick={() => setIsAdding(true)}>
          Add Milestone
        </Button>
      </div>

      {problem.milestones.length === 0 ? (
        <div className="text-center py-8 border border-dashed border-gray-300 dark:border-gray-700 rounded-xl">
          <p className="text-gray-400 dark:text-gray-500 text-sm">No milestones yet</p>
          <p className="text-xs text-gray-400 dark:text-gray-600 mt-1">Add milestones to track progress</p>
        </div>
      ) : (
        <div className="space-y-3">
          {pending.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                Pending ({pending.length})
              </h4>
              <AnimatePresence>
                {pending.map((m) => (
                  <MilestoneCard
                    key={m.id}
                    milestone={m}
                    onComplete={() => setCompletingMilestone(m)}
                    onEdit={() => setEditingMilestone(m)}
                    onDelete={() => handleDelete(m.id)}
                  />
                ))}
              </AnimatePresence>
            </div>
          )}

          {completed.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                Completed ({completed.length})
              </h4>
              <AnimatePresence>
                {completed.map((m) => (
                  <MilestoneCard
                    key={m.id}
                    milestone={m}
                    onComplete={() => {}}
                    onEdit={() => {}}
                    onDelete={() => handleDelete(m.id)}
                  />
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      )}

      <Modal isOpen={isAdding} onClose={() => setIsAdding(false)} title="Add Milestone" size="md">
        <MilestoneForm onSubmit={handleAdd} onCancel={() => setIsAdding(false)} />
      </Modal>

      <Modal
        isOpen={!!editingMilestone}
        onClose={() => setEditingMilestone(null)}
        title="Edit Milestone"
        size="md"
      >
        {editingMilestone && (
          <MilestoneForm
            onSubmit={handleEdit}
            onCancel={() => setEditingMilestone(null)}
            initialValues={editingMilestone}
          />
        )}
      </Modal>

      <CompletionModal
        isOpen={!!completingMilestone}
        onClose={() => setCompletingMilestone(null)}
        onConfirm={handleCompleteConfirm}
        milestoneTitle={completingMilestone?.title || ''}
      />

      <CelebrationAnimation
        show={celebration.show}
        points={celebration.points}
        onComplete={() => setCelebration({ show: false, points: 0 })}
      />
    </div>
  );
};
