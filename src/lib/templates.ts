import { Node } from './store'

export interface Template {
  id: string
  name: string
  description: string
  category: 'PERSONAL' | 'FAMILY' | 'BUSINESS'
  nodes: Omit<Node, 'id'>[]
}

export const templates: Template[] = [
  {
    id: 'personal-goals',
    name: 'Personal Goals',
    description: 'A template for personal development and life goals',
    category: 'PERSONAL',
    nodes: [
      {
        type: 'VISION',
        title: 'My Life Vision',
        description: 'Where I want to be in 5 years',
        position: { x: 400, y: 100 },
        data: {},
      },
      {
        type: 'MILESTONE',
        title: 'Career Growth',
        description: 'Professional development milestones',
        position: { x: 200, y: 250 },
        data: {},
      },
      {
        type: 'MILESTONE',
        title: 'Health & Wellness',
        description: 'Physical and mental health goals',
        position: { x: 400, y: 250 },
        data: {},
      },
      {
        type: 'MILESTONE',
        title: 'Relationships',
        description: 'Personal relationships and connections',
        position: { x: 600, y: 250 },
        data: {},
      },
      {
        type: 'TASK',
        title: 'Learn New Skill',
        description: 'Pick up a new professional skill',
        position: { x: 100, y: 400 },
        data: { parentId: 'milestone-1' },
      },
      {
        type: 'TASK',
        title: 'Get Promotion',
        description: 'Advance to next career level',
        position: { x: 300, y: 400 },
        data: { parentId: 'milestone-1' },
      },
      {
        type: 'TASK',
        title: 'Exercise Regularly',
        description: 'Establish consistent workout routine',
        position: { x: 300, y: 400 },
        data: { parentId: 'milestone-2' },
      },
      {
        type: 'TASK',
        title: 'Meditation Practice',
        description: 'Daily mindfulness practice',
        position: { x: 500, y: 400 },
        data: { parentId: 'milestone-2' },
      },
    ],
  },
  {
    id: 'family-planning',
    name: 'Family Planning',
    description: 'A template for family goals and planning',
    category: 'FAMILY',
    nodes: [
      {
        type: 'VISION',
        title: 'Family Vision',
        description: 'Our family goals and dreams',
        position: { x: 400, y: 100 },
        data: {},
      },
      {
        type: 'MILESTONE',
        title: 'Financial Security',
        description: 'Family financial goals',
        position: { x: 200, y: 250 },
        data: {},
      },
      {
        type: 'MILESTONE',
        title: 'Education',
        description: 'Children\'s education planning',
        position: { x: 400, y: 250 },
        data: {},
      },
      {
        type: 'MILESTONE',
        title: 'Family Time',
        description: 'Quality time and experiences',
        position: { x: 600, y: 250 },
        data: {},
      },
      {
        type: 'TASK',
        title: 'Emergency Fund',
        description: 'Build 6-month emergency fund',
        position: { x: 100, y: 400 },
        data: { parentId: 'milestone-1' },
      },
      {
        type: 'TASK',
        title: 'College Savings',
        description: 'Start 529 college savings plan',
        position: { x: 300, y: 400 },
        data: { parentId: 'milestone-2' },
      },
      {
        type: 'TASK',
        title: 'Family Vacation',
        description: 'Plan annual family trip',
        position: { x: 500, y: 400 },
        data: { parentId: 'milestone-3' },
      },
    ],
  },
  {
    id: 'business-strategy',
    name: 'Business Strategy',
    description: 'A template for business planning and strategy',
    category: 'BUSINESS',
    nodes: [
      {
        type: 'VISION',
        title: 'Company Vision',
        description: 'Where we want to be in 3 years',
        position: { x: 400, y: 100 },
        data: {},
      },
      {
        type: 'MILESTONE',
        title: 'Revenue Growth',
        description: 'Financial milestones and targets',
        position: { x: 200, y: 250 },
        data: {},
      },
      {
        type: 'MILESTONE',
        title: 'Market Expansion',
        description: 'New markets and customer segments',
        position: { x: 400, y: 250 },
        data: {},
      },
      {
        type: 'MILESTONE',
        title: 'Product Development',
        description: 'New products and features',
        position: { x: 600, y: 250 },
        data: {},
      },
      {
        type: 'TASK',
        title: 'Increase Sales',
        description: 'Grow revenue by 50%',
        position: { x: 100, y: 400 },
        data: { parentId: 'milestone-1' },
      },
      {
        type: 'TASK',
        title: 'Enter New Market',
        description: 'Expand to European market',
        position: { x: 300, y: 400 },
        data: { parentId: 'milestone-2' },
      },
      {
        type: 'TASK',
        title: 'Launch Mobile App',
        description: 'Develop and launch mobile application',
        position: { x: 500, y: 400 },
        data: { parentId: 'milestone-3' },
      },
    ],
  },
]

export function getTemplateById(id: string): Template | undefined {
  return templates.find(template => template.id === id)
}

export function getTemplatesByCategory(category: 'PERSONAL' | 'FAMILY' | 'BUSINESS'): Template[] {
  return templates.filter(template => template.category === category)
}

export function createNodesFromTemplate(template: Template): Node[] {
  return template.nodes.map((node, index) => ({
    ...node,
    id: `node-${Date.now()}-${index}`,
  }))
}

