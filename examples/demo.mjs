import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {SettingsSection} from '../dist/settings-section.js';
import {ProductErrorState} from '../dist/product-error-state.js';
import {FormSubmitButton} from '../dist/form-submit-button.js';
import {ConfirmSubmit} from '../dist/confirm-submit.js';
const h=React.createElement;
const page=h('main',null,h('h1',null,'Generic UI example'),h(SettingsSection,{title:'Synthetic settings',description:'No account or backend'},h('p',null,'Example fixture')),h(ProductErrorState,{title:'Example error',description:'This is a fictional preview.'}),h('form',null,h(FormSubmitButton,{idleLabel:'Save',pendingLabel:'Saving',disabled:true}),h(ConfirmSubmit,{idleLabel:'Remove',confirmLabel:'Confirm',pendingLabel:'Working',className:'demo'})));
console.log('<!doctype html><html lang="en"><meta charset="utf-8"><title>Generic UI</title>'+renderToStaticMarkup(page)+'</html>');
