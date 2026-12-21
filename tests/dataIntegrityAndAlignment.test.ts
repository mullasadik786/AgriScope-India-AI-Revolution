import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  IMAGES,
  HEADLINE_METRICS,
  SYSTEMIC_INEFFICIENCIES,
  REFERENCES,
  POST_HARVEST_LOSSES,
} from '../src/data/reportData.ts';
import {
  COMPETITORS,
  AI_PLATFORM_INITIAL,
  IRYS_TEST_PROMPTS,
  REGULATIONS,
  PRODUCT_OPPORTUNITIES,
  ROADMAP_QUARTERS,
  CUSTOMER_JOURNEY,
} from '../src/data/strategyData.ts';
import { isSafeHttpUrl } from '../src/utils/validation.ts';
import { rankOpportunities } from '../src/utils/scoring.ts';

describe('Problem Alignment & Data Integrity Verification', () => {
  it('covers at least 10 complete systemic inefficiencies with all 6 required analytical fields', () => {
    assert.ok(SYSTEMIC_INEFFICIENCIES.length >= 10);
    for (const item of SYSTEMIC_INEFFICIENCIES) {
      assert.ok(item.rootCause.length > 20, `missing rootCause for #${item.id}`);
      assert.ok(item.affected.length > 10, `missing affected for #${item.id}`);
      assert.ok(item.economicImpact.length > 20, `missing economicImpact for #${item.id}`);
      assert.ok(item.existingSolutions.length > 10, `missing existingSolutions for #${item.id}`);
      assert.ok(item.whyInsufficient.length > 20, `missing whyInsufficient for #${item.id}`);
      assert.ok(item.aiImprovements.length >= 2, `insufficient aiImprovements for #${item.id}`);
    }
  });

  it('validates all references have unique IDs and safe https URLs with zero dangling citations', () => {
    const refIds = new Set<string>();
    for (const ref of REFERENCES) {
      assert.equal(refIds.has(ref.id), false, `duplicate ref ID ${ref.id}`);
      refIds.add(ref.id);
      assert.equal(isSafeHttpUrl(ref.url), true, `unsafe URL for ${ref.id}: ${ref.url}`);
      assert.ok(ref.url.startsWith('https://'), `expected https URL for ${ref.id}`);
    }

    for (const m of HEADLINE_METRICS) {
      assert.equal(refIds.has(m.sourceRef), true, `dangling headline metric ref ${m.sourceRef}`);
    }
    for (const p of SYSTEMIC_INEFFICIENCIES) {
      assert.equal(refIds.has(p.sourceRef), true, `dangling inefficiency ref ${p.sourceRef}`);
    }
    for (const c of COMPETITORS) {
      assert.equal(refIds.has(c.sourceRef), true, `dangling competitor ref ${c.sourceRef}`);
    }
    for (const r of REGULATIONS) {
      assert.equal(refIds.has(r.sourceRef), true, `dangling regulation ref ${r.sourceRef}`);
    }
  });

  it('keeps Irys AI strictly untested (zero fabricated scores) with 6 standardized prompts', () => {
    const irys = AI_PLATFORM_INITIAL.find((p) => p.id === 'irys');
    assert.ok(irys, 'Irys AI platform entry must exist');
    assert.equal(irys.status, 'Pending Test');
    for (const [k, val] of Object.entries(irys.criteria)) {
      assert.equal(val, null, `expected null (unfabricated) score for Irys ${k}`);
    }
    assert.equal(IRYS_TEST_PROMPTS.length, 6);
  });

  it('ranks exactly 5 product opportunities cleanly and handles zero weights safely', () => {
    assert.equal(PRODUCT_OPPORTUNITIES.length, 5);
    const ranked = rankOpportunities(PRODUCT_OPPORTUNITIES, {
      feasibility: 25,
      marketPotential: 30,
      affordability: 25,
      socialImpact: 20,
    });
    assert.equal(ranked[0].id, 'mandimitra');
    for (let i = 1; i < ranked.length; i++) {
      assert.ok(ranked[i - 1].weightedScore >= ranked[i].weightedScore);
    }

    const zeroWeighted = rankOpportunities(PRODUCT_OPPORTUNITIES, {
      feasibility: 0,
      marketPotential: 0,
      affordability: 0,
      socialImpact: 0,
    });
    assert.ok(Number.isFinite(zeroWeighted[0].weightedScore));
  });

  it('includes complete roadmap, customer journey, post-harvest data, and all 6 HD images on disk', () => {
    assert.equal(ROADMAP_QUARTERS.length, 4);
    assert.equal(CUSTOMER_JOURNEY.length, 6);
    assert.ok(POST_HARVEST_LOSSES.length >= 7);
    assert.ok(COMPETITORS.length >= 6);

    const imagePaths = Object.values(IMAGES);
    assert.equal(imagePaths.length, 6, 'expected 6 HD editorial plates');
    for (const webPath of imagePaths) {
      const diskPath = path.resolve(process.cwd(), '.' + webPath);
      assert.equal(fs.existsSync(diskPath), true, `missing image asset: ${diskPath}`);
      const stats = fs.statSync(diskPath);
      assert.ok(stats.size >= 500 * 1024, `expected HD image >=500KB for ${webPath}, got ${stats.size}`);
    }
  });
});
