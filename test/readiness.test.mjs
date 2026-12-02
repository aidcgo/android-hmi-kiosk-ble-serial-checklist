import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readiness} from '../examples/readiness.mjs';
test('missing evidence fails closed',()=>assert.deepEqual(readiness({}),{kiosk:false,ble:false,serial:false}));
test('a port name is insufficient',()=>assert.equal(readiness({serial:{interface:'RS485',protocol:'example'}}).serial,false));
test('screen pinning is not accepted as lock task',()=>assert.equal(readiness({management:{enrolment_verified:true,screen_pinning:true,boot_recovery_verified:true}}).kiosk,false));
