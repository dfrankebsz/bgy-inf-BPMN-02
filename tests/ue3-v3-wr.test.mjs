import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,readdir,stat} from 'node:fs/promises';
import {TASKS,TEST,CHAPTERS,ALL_TASKS,grade,expectedValue,COURSE_VERSION} from '../course-data.js';
const root=new URL('../',import.meta.url);
const read=path=>readFile(new URL(path,root),'utf8');

test('Version und WR-Brücken aller fünf Kapitel stimmen',()=>{
 assert.match(COURSE_VERSION,/ue3-v3-wr/);
 assert.equal(CHAPTERS.length,5);
 for(const c of CHAPTERS){assert.ok(c.wrBridge?.length>130,c.id);assert.match(c.wrBridge,/WR|Wirtschaftslehre|CampusPrint/)}
});
test('Alle 46 Aufgaben besitzen individuelle lösungsneutrale Hinweise',()=>{
 assert.equal(ALL_TASKS.length,46);
 for(const t of ALL_TASKS)assert.ok(t.hint?.length>=45,`Hinweis fehlt: ${t.id}`);
 assert.equal(new Set(ALL_TASKS.map(t=>t.hint)).size,46);
});
test('Sämtliche Antwortschlüssel bleiben technisch erreichbar',()=>{
 for(const t of ALL_TASKS)if(t.type!=='text')assert.equal(grade(t,expectedValue(t)),true,t.id);
});
test('Keine irreführende Angabe zu angeblich übrig bleibenden Symbolen',()=>{
 const t=TASKS.find(t=>t.id==='u4-3');
 assert.ok(!t.prompt.includes('Ablenkersymbole'));
 assert.deepEqual(new Set(t.correct),new Set(['start','end','task','xor','and']));
});
test('UE 3 trainiert nicht versehentlich neue UE-4-Pools oder Nachrichtengateways',()=>{
 const cases=TASKS.filter(x=>x.drawio);
 for(const t of cases){assert.doesNotMatch(t.prompt,/Nachrichtenfluss|Ereignisbasiertes Gateway|inklusives Gateway|Pool modellieren/)}
});
test('Neue Abrechnungsaufgabe enthält vollständige zwei Entscheidungen, AND und Schleife',async()=>{
 const t=TASKS.find(t=>t.id==='u5-9');
 assert.match(t.prompt,/Lieferantenrechnung/);assert.match(t.prompt,/Rechnungsnummer/);
 assert.match(t.prompt,/parallel|unabhängig/);assert.match(t.solution,/Rechnung gesperrt/);
 assert.match(t.solution,/2|XOR/);assert.match(t.solution,/AND-Join/);
 assert.match(t.solutionDiagram,/loesung-rechnungspruefung\.svg/);
 const source=await read('assets/diagramme/loesung-rechnungspruefung.drawio');
 for(const task of ['Rechnungsangaben prüfen','Angaben nachfordern','Lieferung sachlich prüfen','Rechnungsbetrag rechnerisch prüfen','Rechnung zur Zahlung freigeben','Rechnung zur Klärung sperren']) assert.ok(source.includes(task),task);
 const vertex=[...source.matchAll(/<mxCell\b[^>]*\bvertex="1"/g)].map(m=>m[0]);
 assert.equal(vertex.filter(x=>x.includes('rhombus')&&x.includes('fillColor=#FFF3D8')).length,2,'XOR-Entscheidungen');
 assert.equal(vertex.filter(x=>x.includes('rhombus')&&x.includes('fillColor=#EAF8EF')).length,2,'AND-Split und AND-Join');
 for(const dest of ['c','x','r','split','t1','t2','join','x2','ok','good','bad','stop'])assert.ok(source.includes(`target="${dest}"`),dest);
});
test('Prüfungsfall, Vorlage und Mustermodell stimmen inhaltlich überein',async()=>{
 const p=TASKS.find(t=>t.id==='u3-6');
 assert.match(p.prompt,/Druckmaschine/);assert.match(p.prompt,/Hoodie-Rohlinge/);
 const diagram=await read('assets/diagramme/loesung-parallel.drawio');
 for(const phrase of ['Druckmaschine prüfen','Hoodie-Bestand prüfen','Probedruck herstellen'])assert.ok(diagram.includes(phrase),phrase);
 const tt=TEST.find(t=>t.id==='t10');
 assert.match(tt.prompt,/Maschine/);
 const td=await read('assets/diagramme/loesung-test.drawio');
 for(const phrase of ['Druckdatei prüfen','Datei korrigieren','Hoodie-Bestand prüfen','Druckmaschine prüfen','Probedruck anfertigen'])assert.ok(td.includes(phrase),phrase);
});
test('Sämtliche Musterdiagramme sind als SVG, editierbare draw.io und PNG vorhanden',async()=>{
 for(const t of ALL_TASKS.filter(x=>x.solutionDiagram)){
  const base=t.solutionDiagram.replace(/\.svg$/,'');
  for(const ending of ['.svg','.drawio','.png']){const f=new URL(base+ending,root);const meta=await stat(f);assert.ok(meta.size>2000,`${t.id}: ${base+ending}`)}
 }
});
test('Hilfen, Selbstkontrolle und vergrößerte Muster sind technisch verfügbar',async()=>{
 const app=await read('app.js'),css=await read('styles.css');
 for(const phrase of ['task-hint','Hinweis & Begriffe anzeigen','model-check','data-model-check','Diagramm groß öffnen','PNG herunterladen','WR-Transfer']){ assert.ok((app+css).includes(phrase),phrase)}
 assert.match(app,/checks\.every\(c=>c\.checked\)/);
 assert.match(app,/data-slot-answer/,'Zuordnung bleibt mit Tastatur/Touch möglich');
 assert.match(css,/\.task-hint summary/);
});
test('Netlify-Cloud-Kennung und Aufgaben-IDs bleiben rückwärtskompatibel',async()=>{
 const ids=new Set(ALL_TASKS.map(t=>t.id));assert.equal(ids.size,46);
 assert.equal(ids.has('u5-9'),true);assert.equal(ids.has('b4'),true);
 const api=await read('netlify/functions/api.mjs');assert.ok(api.includes('ue3')||api.includes('UE3'));
});
