import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { useProblemStore } from '../../store/problemStore';
import { Milestone, Problem } from '../../types';

interface TimelineItem {
  id: string;
  label: string;
  date: Date;
  type: 'created' | 'completed' | 'target';
  problem: Problem;
  milestone?: Milestone;
  status: string;
}

export const Timeline: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { problems } = useProblemStore();

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    const items: TimelineItem[] = [];

    problems.forEach((problem) => {
      items.push({
        id: `p-created-${problem.id}`,
        label: `📋 ${problem.title}`,
        date: new Date(problem.createdAt),
        type: 'created',
        problem,
        status: problem.status,
      });

      problem.milestones.forEach((m) => {
        if (m.completedAt) {
          items.push({
            id: `m-completed-${m.id}`,
            label: `✅ ${m.title}`,
            date: new Date(m.completedAt),
            type: 'completed',
            problem,
            milestone: m,
            status: 'completed',
          });
        }
        if (m.targetDate) {
          items.push({
            id: `m-target-${m.id}`,
            label: `🎯 ${m.title}`,
            date: new Date(m.targetDate),
            type: 'target',
            problem,
            milestone: m,
            status: m.status,
          });
        }
      });
    });

    if (items.length === 0) return;

    items.sort((a, b) => a.date.getTime() - b.date.getTime());

    const containerWidth = containerRef.current.clientWidth;
    const margin = { top: 60, right: 60, bottom: 40, left: 60 };
    const width = Math.max(containerWidth - margin.left - margin.right, items.length * 120);
    const height = 300 - margin.top - margin.bottom;

    d3.select(svgRef.current).selectAll('*').remove();

    const svg = d3.select(svgRef.current)
      .attr('width', width + margin.left + margin.right)
      .attr('height', height + margin.top + margin.bottom);

    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);

    const xScale = d3.scaleTime()
      .domain(d3.extent(items, (d) => d.date) as [Date, Date])
      .range([0, width])
      .nice();

    // Axis
    const xAxis = d3.axisBottom(xScale).tickFormat(d3.timeFormat('%b %d') as any).ticks(Math.min(items.length, 8));
    g.append('g')
      .attr('transform', `translate(0,${height / 2})`)
      .call(xAxis)
      .call((axis) => {
        axis.select('.domain').attr('stroke', '#6b7280').attr('stroke-width', 2);
        axis.selectAll('.tick line').attr('stroke', '#6b7280');
        axis.selectAll('.tick text').attr('fill', '#9ca3af').attr('font-size', '11px');
      });

    // Timeline line
    g.append('line')
      .attr('x1', 0)
      .attr('y1', height / 2)
      .attr('x2', width)
      .attr('y2', height / 2)
      .attr('stroke', '#e5e7eb')
      .attr('stroke-width', 2);

    // Tooltip
    const tooltip = d3.select(containerRef.current)
      .append('div')
      .style('position', 'absolute')
      .style('background', 'rgba(17,24,39,0.9)')
      .style('color', '#fff')
      .style('padding', '8px 12px')
      .style('border-radius', '8px')
      .style('font-size', '12px')
      .style('pointer-events', 'none')
      .style('opacity', '0')
      .style('z-index', '100')
      .style('max-width', '200px');

    const colorMap: Record<string, string> = {
      created: '#3b82f6',
      completed: '#22c55e',
      target: '#f59e0b',
    };

    items.forEach((item, i) => {
      const x = xScale(item.date);
      const above = i % 2 === 0;
      const yBase = height / 2;
      const yOffset = above ? -70 : 70;

      // Connector line
      g.append('line')
        .attr('x1', x)
        .attr('y1', yBase)
        .attr('x2', x)
        .attr('y2', yBase + yOffset * 0.7)
        .attr('stroke', colorMap[item.type])
        .attr('stroke-width', 1.5)
        .attr('stroke-dasharray', '3,3');

      // Dot
      g.append('circle')
        .attr('cx', x)
        .attr('cy', yBase)
        .attr('r', 6)
        .attr('fill', colorMap[item.type])
        .attr('stroke', 'white')
        .attr('stroke-width', 2)
        .style('cursor', 'pointer')
        .on('mouseover', (event) => {
          tooltip
            .style('opacity', '1')
            .html(`<strong>${item.label}</strong><br/>${item.date.toLocaleDateString()}<br/>Problem: ${item.problem.title}`)
            .style('left', `${event.offsetX + 10}px`)
            .style('top', `${event.offsetY - 30}px`);
        })
        .on('mouseout', () => tooltip.style('opacity', '0'));

      // Label
      g.append('text')
        .attr('x', x)
        .attr('y', yBase + yOffset)
        .attr('text-anchor', 'middle')
        .attr('font-size', '10px')
        .attr('fill', '#6b7280')
        .text(item.label.length > 18 ? item.label.slice(0, 18) + '…' : item.label);
    });

    return () => {
      tooltip.remove();
    };
  }, [problems]);

  const allMilestones = problems.flatMap((p) => p.milestones);
  const completed = allMilestones.filter((m) => m.status === 'completed').length;
  const hasData = problems.length > 0;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Timeline</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Visual history of your problems and milestones</p>
      </div>

      <div className="flex gap-4">
        {[
          { color: '#3b82f6', label: 'Problem Created' },
          { color: '#22c55e', label: 'Milestone Completed' },
          { color: '#f59e0b', label: 'Target Date' },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
            <span className="text-xs text-gray-500 dark:text-gray-400">{item.label}</span>
          </div>
        ))}
      </div>

      <div
        ref={containerRef}
        className="relative bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-x-auto"
      >
        {!hasData ? (
          <div className="flex items-center justify-center h-48">
            <p className="text-gray-400 dark:text-gray-500">Create problems and milestones to see the timeline</p>
          </div>
        ) : (
          <svg ref={svgRef} className="min-w-full" />
        )}
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-blue-600">{problems.length}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">Problems</p>
        </div>
        <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-green-600">{completed}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">Milestones Completed</p>
        </div>
        <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-yellow-600">{allMilestones.length - completed}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">Milestones Pending</p>
        </div>
      </div>
    </div>
  );
};
