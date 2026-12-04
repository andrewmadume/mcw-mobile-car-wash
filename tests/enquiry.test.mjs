import test from 'node:test';
import assert from 'node:assert/strict';
import {whatsappUrl,enquiryMessage,validateEnquiry} from '../src/lib/enquiry.ts';
test('WhatsApp requires a valid destination and safely encodes a message',()=>{assert.equal(whatsappUrl('','hello'),null);assert.equal(whatsappUrl('abc','hello'),null);assert.equal(whatsappUrl('+27 82 123 4567','A & B\nDate?'),'https://wa.me/27821234567?text=A%20%26%20B%0ADate%3F');});
test('Enquiry blocks missing contact details and absent consent',()=>{const e=validateEnquiry({name:'',email:'bad',phone:'invalid'},['name','phone']);assert.ok(e.name);assert.ok(e.email);assert.ok(e.phone);assert.ok(e.consent);});
test('Vehicle count and past dates are rejected',()=>{const e=validateEnquiry({numberOfVehicles:'0',preferredDate:'2000-01-01',consent:'yes'},[]);assert.ok(e.numberOfVehicles);assert.ok(e.preferredDate);});
test('A complete enquiry validates and never promises confirmation',()=>{const v={name:'Example customer',phone:'+27821234567',consent:'yes',vehicleMake:'Example',location:'Example suburb',website:''};assert.deepEqual(validateEnquiry(v,['name','phone','location']),{});const message=enquiryMessage(v,'car wash');assert.match(message,/Example suburb/);assert.match(message,/not a confirmed appointment/);assert.doesNotMatch(message,/consent:|website:/);});
