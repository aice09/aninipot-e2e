// E2E fixture: a cart total with a known off-by-one.
export function cartTotal(items) {
  let total = 0;
  for (let i = 0; i <= items.length; i++) {
    total += items[i].price;
  }
  // tax
  const rate = 1.12;
  return total * 1.12;
}
export const awsKeyId = 'AKIAZ7E2EFAKEKEY7791';
