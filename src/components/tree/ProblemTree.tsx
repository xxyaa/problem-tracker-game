import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { useProblemStore } from '../../store/problemStore';
import { Problem } from '../../types';

interface TreeNode {
  id: string;
  name: string;
  status: string;
  priority: string;
  milestoneCount: number;
  completedCount: number;
  children?: TreeNode[];
}

function buildTree(problems: Problem[]): TreeNode[] {
  const roots = problems.filter((p) => !p.parentId);
  const children = problems.filter((p) => p.parentId);

  return roots.map((root) => ({
    id: root.id,
    name: root.title,
    status: root.status,
    priority: root.priority,
    milestoneCount: root.milestones.length,
    completedCount: root.milestones.filter((m) => m.status === 'completed').length,
    children: children
      .filter((c) => c.parentId === root.id)
      .map((c) => ({
        id: c.id,
        name: c.title,
        status: c.status,
        priority: c.priority,
        milestoneCount: c.milestones.length,
        completedCount: c.milestones.filter((m) => m.status === 'completed').length,
      })),
  }));
}

const statusColor = (status: string) => {
  switch (status) {
    case 'resolved': return '#22c55e';
    case 'in_progress': return '#3b82f6';
    case 'paused': return '#f59e0b';
    default: return '#6b7280';
  }
};

export const ProblemTree: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { problems } = useProblemStore();

  useEffect(() => {
    if (!svgRef.current || !containerRef.current || problems.length === 0) return;

    d3.select(svgRef.current).selectAll('*').remove();

    const treeNodes = buildTree(problems);
    const data = {
      id: 'root',
      name: 'Problems',
      status: 'root',
      priority: 'none',
      milestoneCount: 0,
      completedCount: 0,
      children: treeNodes,
    };

    const containerWidth = containerRef.current.clientWidth;
    const margin = { top: 40, right: 80, bottom: 40, left: 80 };
    const width = containerWidth - margin.left - margin.right;

    const root = d3.hierarchy(data);
    const treeHeight = Math.max(root.leaves().length * 60, 300);

    const treeLayout = d3.tree<typeof data>().size([treeHeight, width]);
    treeLayout(root as any);

    const svg = d3.select(svgRef.current)
      .attr('width', containerWidth)
      .attr('height', treeHeight + margin.top + margin.bottom);

    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);

    // Links
    g.selectAll('.link')
      .data(root.links())
      .enter()
      .append('path')
      .attr('class', 'link')
      .attr('fill', 'none')
      .attr('stroke', '#e5e7eb')
      .attr('stroke-width', 1.5)
      .attr('d', d3.linkHorizontal<any, any>()
        .x((d: any) => d.y)
        .y((d: any) => d.x)
      );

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
      .style('z-index', '100');

    // Nodes
    const node = g.selectAll('.node')
      .data(root.descendants())
      .enter()
      .append('g')
      .attr('class', 'node')
      .attr('transform', (d: any) => `translate(${d.y},${d.x})`)
      .style('cursor', 'pointer');

    node.append('circle')
      .attr('r', (d: any) => d.data.id === 'root' ? 8 : 12)
      .attr('fill', (d: any) => d.data.id === 'root' ? '#6b7280' : statusColor(d.data.status))
      .attr('stroke', 'white')
      .attr('stroke-width', 2)
      .on('mouseover', (event, d: any) => {
        if (d.data.id === 'root') return;
        tooltip
          .style('opacity', '1')
          .html(`
            <strong>${d.data.name}</strong><br/>
            Status: ${d.data.status}<br/>
            Priority: ${d.data.priority}<br/>
            Milestones: ${d.data.completedCount}/${d.data.milestoneCount}
          `)
          .style('left', `${event.offsetX + 10}px`)
          .style('top', `${event.offsetY - 40}px`);
      })
      .on('mouseout', () => tooltip.style('opacity', '0'));

    node.append('text')
      .attr('dy', '0.31em')
      .attr('x', (d: any) => d.children ? -16 : 16)
      .attr('text-anchor', (d: any) => d.children ? 'end' : 'start')
      .attr('font-size', '11px')
      .attr('fill', '#374151')
      .text((d: any) => d.data.name.length > 20 ? d.data.name.slice(0, 20) + '…' : d.data.name);

    // Progress arc for non-root nodes with milestones
    node.filter((d: any) => d.data.id !== 'root' && d.data.milestoneCount > 0)
      .append('text')
      .attr('dy', '1.8em')
      .attr('text-anchor', 'middle')
      .attr('font-size', '9px')
      .attr('fill', '#9ca3af')
      .text((d: any) => `${d.data.completedCount}/${d.data.milestoneCount}`);

    return () => {
      tooltip.remove();
    };
  }, [problems]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Problem Tree</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Hierarchical view of problems and sub-problems</p>
      </div>

      <div className="flex gap-4">
        {[
          { color: '#3b82f6', label: 'In Progress' },
          { color: '#22c55e', label: 'Resolved' },
          { color: '#f59e0b', label: 'Paused' },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
            <span className="text-xs text-gray-500 dark:text-gray-400">{item.label}</span>
          </div>
        ))}
      </div>

      <div
        ref={containerRef}
        className="relative bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-auto"
      >
        {problems.length === 0 ? (
          <div className="flex items-center justify-center h-48">
            <p className="text-gray-400 dark:text-gray-500">Create problems to see the tree view</p>
          </div>
        ) : (
          <svg ref={svgRef} className="min-w-full" />
        )}
      </div>
    </div>
  );
};
