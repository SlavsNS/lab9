const factorial = require('../src/factorial');

test('factorial of 5 should be 120', () => {
    expect(factorial(5)).toBe(120);
});

test('factorial of 0 should be 1', () => {
    expect(factorial(0)).toBe(1);
});

test('factorial of 1 should be 1', () => {
    expect(factorial(1)).toBe(1);
});

test('factorial of negative number should return null', () => {
    expect(factorial(-1)).toBeNull();
});