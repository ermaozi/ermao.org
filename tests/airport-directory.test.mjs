import {readFileSync} from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {parseAirportDirectory,classifyMonthly,classifyPack,matchesAirportFilter} from '../src/utils/airport-directory.mjs';
const records = parseAirportDirectory(readFileSync(new URL('../src/content/blog/vpn-recommendation.md',import.meta.url),'utf8'));
test('all original directory positions are present and the default order excludes archived rows',()=>{
 assert.equal(records.length,69);
 assert.deepEqual(records.map(r=>r.id),Array.from({length:69},(_,i)=>i+1));
 assert.deepEqual(records.filter(r=>!r.archived).map(r=>r.name),["flybit","XSUS","xxyun","网际快车","cocoduck","阿达西","百变小樱","冲上云霄","龙猫云","青云梯","智联网络","Edge-X","大哥云","星岛梦","随便云","u1s1","影子云","GW云洞","灯塔cloud","uuone","Runway","加速啦","锦云","TNT","全球云","无忧链接","环球梯","闪狐云","闪电鼠","灵猫网络","极连云","纵云梯","梯子云（LadderCloud）","速界","Lumo","跨界云","榴莲云","暮光加速","山水云","光年梯","神行加速","云图高速","秒秒云","隐形人","Firefly","梦想云","二猫云","一翻云","寰宇云","superbiu","浪网","可信云","sogo云","边缘节点","掌中世界","光速云"]);
 assert.deepEqual(records.filter(r=>r.archived).map(r=>r.name),["老头vpn","迅达","唯兔云","Danke","CyberGuard","白羊星","瞬云","ssone","99吧","Aladdin","好鸭云","xxai","快狸"]);
 assert.equal(new Set(records.map(r=>r.href)).size,69);
 assert.equal(records.find(r=>r.name==='老头vpn').archived,true);
 assert.equal(records.find(r=>r.name==='老头vpn').offer,'https://www.chattous.net/register?code=3OWtZ9Bi');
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
 assert.deepEqual(records.filter(r=>matchesAirportFilter(r,'monthly')).map(r=>r.name),['cocoduck']);
 assert.deepEqual(records.filter(r=>matchesAirportFilter(r,'pack')).map(r=>r.name),['灵猫网络']);
 for(const name of ['flybit','XSUS','冲上云霄','智联网络','灯塔cloud','唯兔云','Danke','锦云','ssone','灵猫网络'])assert.equal(matchesAirportFilter(records.find(r=>r.name===name),'monthly-records'),false,name);
 assert.equal(matchesAirportFilter(records[2],'monthly-records'),true);
 assert.equal(classifyPack('有（12/26 官网）','85元/年，45GB/月；25元150GB/月（12/26 官网）'),'verified');
 assert.equal(classifyPack('有','已停止推广'),'excluded');
 assert.equal(classifyPack('历史资料有，当前未确认','79.9元/年'),'excluded');
 assert.equal(records.filter(r=>matchesAirportFilter(r,'all')).length,69);
});
