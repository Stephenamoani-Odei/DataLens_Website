import { describe, expect, it } from 'vitest';
import { industries } from '../site/data/industries.js';
import { products } from '../site/data/products.js';
import { projects } from '../site/data/content.js';

describe('Industry recommendations', () => {
  it('does not include healthcare', () => {
    expect(industries.some(industry =>
      industry.title.toLowerCase().includes('healthcare') ||
      industry.title.toLowerCase().includes('health care')
    )).toBe(false);
  });

  it.each(industries)('$title links to existing products and portfolio projects', (industry) => {
    expect(industry.productIds.length).toBeGreaterThan(0);
    expect(industry.projectIds.length).toBeGreaterThan(0);
    for (const id of industry.productIds) {
      expect(products.some(product => product.id === id)).toBe(true);
    }
    for (const id of industry.projectIds) {
      expect(projects.some(project => project.id === id)).toBe(true);
    }
  });

  it('uses unique stable project targets', () => {
    expect(new Set(projects.map(project => project.id)).size).toBe(projects.length);
  });
});