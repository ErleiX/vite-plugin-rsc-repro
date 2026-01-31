import { CustomEvent } from '@repo/custom-event';

export function testCustomEvent() {
    const event = new CustomEvent('test', { detail: { foo: 'bar' } });
    console.log(`Event type: ${event.type}`);
}