import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {SettingsSection} from '../dist/settings-section.js';
import {ProductErrorState} from '../dist/product-error-state.js';
import {FormSubmitButton} from '../dist/form-submit-button.js';
import {ConfirmSubmit} from '../dist/confirm-submit.js';
const h=React.createElement;
test('section semantic layout and host class names',()=>{
 const s=renderToStaticMarkup(h(SettingsSection,{title:'Example',description:'Synthetic',className:'fixture'},h('p',null,'Content')));
 assert.match(s,/<section class="fixture">/);assert.match(s,/<h2>Example<\/h2>/);assert.match(s,/<p>Synthetic<\/p>/);assert.match(s,/<p>Content<\/p>/);
});
test('error safe markup and accessibility',()=>{
 const s=renderToStaticMarkup(h(ProductErrorState,{title:'Unavailable',description:'<script>unsafe</script>',correlationId:'demo-1',retryAction:{label:'Retry'}}));
 assert.match(s,/role="alert"/);assert.match(s,/aria-labelledby=/);assert.match(s,/&lt;script&gt;unsafe&lt;\/script&gt;/);assert.match(s,/demo-1/);assert.match(s,/<button type="button">Retry<\/button>/);
});
test('submit button preserves name/value and disabled',()=>{
 const s=renderToStaticMarkup(h(FormSubmitButton,{idleLabel:'Save',pendingLabel:'Saving',name:'intent',value:'save',disabled:true}));
 assert.match(s,/type="submit"/);assert.match(s,/name="intent"/);assert.match(s,/value="save"/);assert.match(s,/disabled/);assert.match(s,/>Save<\/button>/);
});
test('confirm starts unarmed and exposes polite live region',()=>{
 const s=renderToStaticMarkup(h(ConfirmSubmit,{idleLabel:'Remove',confirmLabel:'Confirm',pendingLabel:'Working',className:'button',name:'intent',value:'remove'}));
 assert.match(s,/aria-live="polite"/);assert.match(s,/type="submit"/);assert.doesNotMatch(s,/data-armed/);assert.match(s,/>Remove<\/button>/);
});
