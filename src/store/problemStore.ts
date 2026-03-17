import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Problem, Milestone, ProblemStatus, ActivityLog } from '../types';
import { v4 as uuidv4 } from 'uuid';

interface ProblemStore {
  problems: Problem[];
  activity: ActivityLog[];
  addProblem: (problem: Omit<Problem, 'id' | 'createdAt' | 'milestones' | 'subProblemIds'>) => string;
  updateProblem: (id: string, updates: Partial<Problem>) => void;
  deleteProblem: (id: string) => void;
  setProblemStatus: (id: string, status: ProblemStatus) => void;
  addMilestone: (problemId: string, milestone: Omit<Milestone, 'id' | 'problemId' | 'createdAt'>) => string;
  updateMilestone: (problemId: string, milestoneId: string, updates: Partial<Milestone>) => void;
  deleteMilestone: (problemId: string, milestoneId: string) => void;
  completeMilestone: (problemId: string, milestoneId: string, completionData: { issuesEncountered?: string; solution?: string }) => void;
  addActivity: (entry: Omit<ActivityLog, 'id' | 'timestamp'>) => void;
  getProblemById: (id: string) => Problem | undefined;
  importProblems: (problems: Problem[]) => void;
}

export const useProblemStore = create<ProblemStore>()(
  persist(
    (set, get) => ({
      problems: [],
      activity: [],

      addProblem: (problemData) => {
        const id = uuidv4();
        const problem: Problem = {
          ...problemData,
          id,
          createdAt: new Date().toISOString(),
          milestones: [],
          subProblemIds: [],
          tags: problemData.tags || [],
        };
        set((state) => ({ problems: [...state.problems, problem] }));
        get().addActivity({
          type: 'problem_created',
          description: `Created problem: ${problem.title}`,
          problemId: id,
        });
        return id;
      },

      updateProblem: (id, updates) => {
        set((state) => ({
          problems: state.problems.map((p) =>
            p.id === id ? { ...p, ...updates } : p
          ),
        }));
      },

      deleteProblem: (id) => {
        set((state) => ({
          problems: state.problems.filter((p) => p.id !== id && p.parentId !== id),
        }));
      },

      setProblemStatus: (id, status) => {
        const problem = get().getProblemById(id);
        if (!problem) return;
        set((state) => ({
          problems: state.problems.map((p) =>
            p.id === id ? { ...p, status } : p
          ),
        }));
        if (status === 'resolved') {
          get().addActivity({
            type: 'problem_resolved',
            description: `Resolved problem: ${problem.title}`,
            problemId: id,
          });
        } else if (status === 'paused') {
          get().addActivity({
            type: 'problem_paused',
            description: `Paused problem: ${problem.title}`,
            problemId: id,
          });
        } else if (status === 'in_progress') {
          get().addActivity({
            type: 'problem_resumed',
            description: `Resumed problem: ${problem.title}`,
            problemId: id,
          });
        }
      },

      addMilestone: (problemId, milestoneData) => {
        const id = uuidv4();
        const milestone: Milestone = {
          ...milestoneData,
          id,
          problemId,
          createdAt: new Date().toISOString(),
          status: 'pending',
        };
        set((state) => ({
          problems: state.problems.map((p) =>
            p.id === problemId
              ? { ...p, milestones: [...p.milestones, milestone] }
              : p
          ),
        }));
        return id;
      },

      updateMilestone: (problemId, milestoneId, updates) => {
        set((state) => ({
          problems: state.problems.map((p) =>
            p.id === problemId
              ? {
                  ...p,
                  milestones: p.milestones.map((m) =>
                    m.id === milestoneId ? { ...m, ...updates } : m
                  ),
                }
              : p
          ),
        }));
      },

      deleteMilestone: (problemId, milestoneId) => {
        set((state) => ({
          problems: state.problems.map((p) =>
            p.id === problemId
              ? { ...p, milestones: p.milestones.filter((m) => m.id !== milestoneId) }
              : p
          ),
        }));
      },

      completeMilestone: (problemId, milestoneId, completionData) => {
        const problem = get().getProblemById(problemId);
        const milestone = problem?.milestones.find((m) => m.id === milestoneId);
        if (!milestone) return;
        const completedAt = new Date().toISOString();
        set((state) => ({
          problems: state.problems.map((p) =>
            p.id === problemId
              ? {
                  ...p,
                  milestones: p.milestones.map((m) =>
                    m.id === milestoneId
                      ? {
                          ...m,
                          status: 'completed' as const,
                          completedAt,
                          ...completionData,
                        }
                      : m
                  ),
                }
              : p
          ),
        }));
        get().addActivity({
          type: 'milestone_completed',
          description: `Completed milestone: ${milestone.title}`,
          problemId,
          milestoneId,
        });
      },

      addActivity: (entry) => {
        const log: ActivityLog = {
          ...entry,
          id: uuidv4(),
          timestamp: new Date().toISOString(),
        };
        set((state) => ({
          activity: [log, ...state.activity].slice(0, 100),
        }));
      },

      getProblemById: (id) => {
        return get().problems.find((p) => p.id === id);
      },

      importProblems: (problems) => {
        set({ problems });
      },
    }),
    {
      name: 'ptg-problems',
    }
  )
);
