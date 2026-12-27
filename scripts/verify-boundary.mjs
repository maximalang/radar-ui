import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const src=path.join(root,'src');
const leaves=['confirm-submit','form-submit-button','product-error-state','settings-section'];
assert.deepEqual(fs.readdirSync(src).sort(),leaves.map(x=>x+'.tsx'));
const pkg=JSON.parse(fs.readFileSync(path.join(root,'package.json'),'utf8'));
assert.deepEqual(Object.keys(pkg.exports).sort(),leaves.map(x=>'./'+x));
assert.deepEqual(pkg.typesVersions,{'*':Object.fromEntries(leaves.map(x=>[x,['src/'+x+'.tsx']]))});
assert.deepEqual(pkg.peerDependencies,{react:'19.2.4','react-dom':'19.2.4'});
assert.equal(pkg.private,true);assert.equal(pkg.license,'LicenseRef-MAX-NC-NC-1.0');
const modules=new Set(['react','react-dom']);
const forbidden=new Set(['fetch','XMLHttpRequest','WebSocket','EventSource','localStorage','sessionStorage','indexedDB','document','window','navigator','process','globalThis','eval','Function','require','importScripts']);
for(const leaf of leaves){
 const file=path.join(src,leaf+'.tsx'),st=fs.lstatSync(file);
 assert(st.isFile()&&!st.isSymbolicLink(),leaf+' must be a regular source file');
 const content=fs.readFileSync(file,'utf8');
 const unit=ts.createSourceFile(file,content,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
 assert.equal(unit.parseDiagnostics.length,0,leaf+' parse errors');
 function visit(n){
  if(ts.isImportDeclaration(n)||ts.isExportDeclaration(n)){
   if(n.moduleSpecifier)assert(ts.isStringLiteral(n.moduleSpecifier)&&modules.has(n.moduleSpecifier.text),leaf+' external/private import denied');
  }
  if(ts.isCallExpression(n))assert(n.expression.kind!==ts.SyntaxKind.ImportKeyword,leaf+' dynamic import denied');
  if(ts.isImportEqualsDeclaration(n))assert.fail(leaf+' import-equals denied');
  if(ts.isIdentifier(n)&&forbidden.has(n.text))assert.fail(leaf+' forbidden ambient capability '+n.text);
  if(ts.isStringLiteralLike(n))assert(!/https?:\/\/|\/api\/|BEGIN [A-Z ]*PRIVATE KEY|(?:^|_)SECRET(?:_|$)/i.test(n.text),leaf+' endpoint/key-like literal denied');
  ts.forEachChild(n,visit);
 }
 visit(unit);
 const client=content.trimStart().startsWith('"use client";');
 assert.equal(client,leaf!=='settings-section',leaf+' client directive mismatch');
}
console.log('PASS: four exact leaf files; explicit public exports; no private/ambient capabilities');
