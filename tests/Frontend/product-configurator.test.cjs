const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const blade = fs.readFileSync(path.join(
    __dirname, '../../resources/views/storefront/show.blade.php'
), 'utf8');

function element(dataset = {}) {
    const classes = new Set();
    const attributes = {};
    const children = [];
    return {
        dataset, children, attributes, textContent: '', className: '', value: '', disabled: false,
        classList: {
            add: name => classes.add(name),
            remove: name => classes.delete(name),
            toggle: (name, on) => (on ? classes.add(name) : classes.delete(name)),
        },
        setAttribute(name, value) { attributes[name] = value; },
        appendChild(child) { children.push(child); },
        replaceChildren() { children.length = 0; },
        scrollIntoView() {},
        querySelector: () => null,
    };
}

// Only ids present in the Blade markup resolve, exactly as in a browser.
function page() {
    const [markup, rest] = blade.split('<script>');
    const script = rest.split('</script>')[0]
        .replace('@json((int) $product->id)', '1')
        .replace('@json($product->name)', '"Caldo de gallina"')
        .replace('@json($basePriceCents)', '700')
        .replace('@json($extrasJson)', JSON.stringify([
            { id: 5, name: 'Pepsi 355 ml', priceCents: 200 },
            { id: 6, name: 'Inca Kola 600 ml', priceCents: 350 },
        ]))
        .replace('@json($recommendationsJson)', JSON.stringify([
            { id: 9, name: 'Con gaseosa', extras: { 6: 1 } },
        ]));
    assert.equal(/@json/.test(script), false, 'all Blade expressions must be substituted');

    const elements = Object.fromEntries(
        [...markup.matchAll(/\bid="([\w-]+)"/g)].map(([, id]) => [id, element()])
    );
    const outputs = ['5', '6'].map(id => element({ extraQuantity: id }));
    const minus = ['5', '6'].map(id => element({ extraId: id }));
    const plus = ['5', '6'].map(id => element({ extraId: id }));
    const cards = ['base', '9'].map(id => element({ recommendation: id }));
    const lists = {
        '.recommendation-card': cards,
        '[data-extra-quantity]': outputs,
        '[data-action="extra-minus"]': minus,
        '[data-action="extra-plus"]': plus,
    };
    const listeners = {};
    const root = elements['product-configurator'];
    root.contains = () => true;
    root.addEventListener = (name, callback) => { listeners[name] = callback; };
    root.querySelectorAll = selector => lists[selector] ?? [];
    root.querySelector = () => element();
    elements['product-form'].addEventListener = () => {};

    vm.runInNewContext(script, {
        document: {
            addEventListener: (_, callback) => callback(),
            getElementById: id => elements[id] ?? null,
            createElement: () => element(),
        },
    });

    return {
        elements, outputs, minus, cards,
        click(action, data = {}) {
            const button = element({ action, ...data });
            listeners.click({ target: { closest: () => button } });
        },
    };
}

test('the summary lists the original plate on first load', () => {
    const { elements } = page();
    assert.equal(elements['order-total'].textContent, 'S/ 7.00');
    assert.equal(elements['order-summary-items'].children.length, 1);
});

test('adding and removing an extra keeps counter, subtotal and order total in sync', () => {
    const x = page();
    x.click('extra-plus', { extraId: '5' });
    assert.equal(x.outputs[0].textContent, 1);
    assert.equal(x.minus[0].disabled, false);
    for (const id of ['active-plate-price', 'active-subtotal', 'order-total']) {
        assert.equal(x.elements[id].textContent, 'S/ 9.00', id);
    }

    x.click('extra-minus', { extraId: '5' });
    assert.equal(x.outputs[0].textContent, 0);
    for (const id of ['active-plate-price', 'active-subtotal', 'order-total']) {
        assert.equal(x.elements[id].textContent, 'S/ 7.00', id);
    }
});

test('a recommendation and a second plate are reflected in the order total', () => {
    const x = page();
    x.click('recommendation', { recommendation: '9' });
    assert.equal(x.outputs[1].textContent, 1);
    assert.equal(x.elements['order-total'].textContent, 'S/ 10.50');

    x.click('quantity-plus');
    assert.equal(x.elements['order-summary-items'].children.length, 2);
    assert.equal(x.elements['summary-quantity'].textContent, '2 platos seleccionados');
    assert.equal(x.elements['order-total'].textContent, 'S/ 17.50');
});
