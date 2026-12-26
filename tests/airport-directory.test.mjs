import {readFileSync} from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {parseAirportDirectory,classifyMonthly,classifyPack,matchesAirportFilter} from '../src/utils/airport-directory.mjs';
const records = parseAirportDirectory(readFileSync(new URL('../src/content/blog/vpn-recommendation.md',import.meta.url),'utf8'));
test('all original directory positions are present in order',()=>{
 assert.equal(records.length,69);
 assert.deepEqual(records.map(r=>r.id),Array.from({length:69},(_,i)=>i+1));
});
test('explicit price evidence is distinct from historic, trial, annual and record-only entries',()=>{
 for(const [s,expected] of [
  ['17元 100GB/月（12/26 官网）','verified'],
  ['19.9元 100G/月','record'],
  ['20元 100GB/30天（12/26 官网）','verified'],
  ['8元 168G/30天','excluded'],
  ['5元 80G/30天（历史资料，现价未确认）','excluded'],
  ['15元 128G/月（历史资料，现价未确认）','excluded'],
  ['6元 50GB（月付体验档，现价未确认）','excluded'],
  ['8 元60g/月(年付)','excluded'],
  ['85元/年，45GB/月；25元150GB/月（12/26 官网）','excluded'],
  ['21元 100GB/月（12/26 官网）','excluded'],
  ['9.99元100GB/月（11/23用户套餐图）','record'],
  ['20元 100GB（不限时）','excluded']
 ]) assert.equal(classifyMonthly(s),expected,s);
});
test('current monthly and unlimited filters are precise; legacy references remain available',()=>{
 assert.deepEqual(records.filter(r=>matchesAirportFilter(r,'monthly')).map(r=>r.id),[5]);
 assert.deepEqual(records.filter(r=>matchesAirportFilter(r,'pack')).map(r=>r.id),[67]);
 for(const i of [1,2,7,21,22,25,26,29,51,67])assert.equal(matchesAirportFilter(records[i-1],'monthly-records'),false,String(i));
 assert.equal(matchesAirportFilter(records[2],'monthly-records'),true);
 assert.equal(classifyPack('有（12/26 官网）','85元/年，45GB/月；25元150GB/月（12/26 官网）'),'verified');
 assert.equal(classifyPack('有','已停止推广'),'excluded');
 assert.equal(classifyPack('历史资料有，当前未确认','79.9元/年'),'excluded');
 assert.equal(records.filter(r=>matchesAirportFilter(r,'all')).length,69);
});
