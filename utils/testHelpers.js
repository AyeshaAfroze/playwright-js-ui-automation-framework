async function clearCartIfPossible(page) {
  const cartLink = page.locator('[data-test="shopping-cart-link"]');
  if (await cartLink.isVisible().catch(() => false)) {
    await cartLink.click();
    const removeButtons = page.locator('button:has-text("Remove")');
    while (await removeButtons.count()) {
      await removeButtons.first().click();
    }
  }
}

module.exports = { clearCartIfPossible };
