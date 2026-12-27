import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {JSDOM} from 'jsdom';
import {ConfirmSubmit} from '../dist/confirm-submit.js';
import {FormSubmitButton} from '../dist/form-submit-button.js';
import {ProductErrorState} from '../dist/product-error-state.js';
const h=React.createElement;

test('generic client actions preserve intent, disabled state, and two-stage confirmation',async()=>{
 const dom=new JSDOM('<!doctype html><div id="mount"></div>',{url:'https://example.invalid/'});
 const globals=['window','document','navigator','HTMLElement','Event','MouseEvent','IS_REACT_ACT_ENVIRONMENT'];
 const prior=new Map(globals.map(k=>[k,Object.getOwnPropertyDescriptor(globalThis,k)]));
 for(const k of globals){Object.defineProperty(globalThis,k,{value:k==='IS_REACT_ACT_ENVIRONMENT'?true:dom.window[k],configurable:true,writable:true});}
 let root;
 try{
  const {createRoot}=await import('react-dom/client');root=createRoot(document.getElementById('mount'));
  let submitted=0,retried=0;
  await React.act(async()=>{root.render(h('main',null,h('form',{onSubmit:e=>{e.preventDefault();submitted++;}},h(ConfirmSubmit,{idleLabel:'Remove',confirmLabel:'Confirm',pendingLabel:'Working',className:'demo',confirmClassName:'armed',resetMs:120,name:'intent',value:'remove'}),h(FormSubmitButton,{idleLabel:'Save',pendingLabel:'Saving',name:'intent',value:'save',disabled:true})),h(ProductErrorState,{title:'Unavailable',description:'Synthetic',retryAction:{label:'Retry',onClick:()=>retried++}})));});
  let confirm=document.querySelector('button[value="remove"]'), save=document.querySelector('button[value="save"]');
  assert.equal(save.disabled,true);assert.equal(save.type,'submit');assert.equal(save.name,'intent');
  assert.equal(confirm.textContent,'Remove');
  await React.act(async()=>{confirm.click();});
  assert.equal(submitted,0);assert.equal(confirm.textContent,'Confirm');assert.equal(confirm.dataset.armed,'true');assert.equal(confirm.className,'armed');assert.equal(confirm.getAttribute('aria-live'),'polite');
  await React.act(async()=>{confirm.click();});
  assert.equal(submitted,1);
  await React.act(async()=>{await new Promise(r=>setTimeout(r,150));});
  assert.equal(confirm.textContent,'Remove');assert.equal(confirm.hasAttribute('data-armed'),false);
  await React.act(async()=>{document.querySelector('[role="alert"] button').click();});
  assert.equal(retried,1);
 } finally {
  if(root)await React.act(async()=>root.unmount());
  dom.window.close();
  for(const [k,d] of prior){if(d)Object.defineProperty(globalThis,k,d);else delete globalThis[k];}
 }
});
