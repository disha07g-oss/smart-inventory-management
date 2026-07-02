function analyzeProduct(product) {
  let status = "STABLE";
  let recommendation = "OK";
  let reorderQty = 0;

  if (product.quantity <= 5) {
    status = "CRITICAL";
    recommendation = "Reorder Immediately";
    reorderQty = 20;
  } else if (product.quantity <= 10) {
    status = "LOW STOCK";
    recommendation = "Reorder Soon";
    reorderQty = 15;
  } else if (product.quantity <= 20) {
    status = "MODERATE";
    recommendation = "Monitor";
    reorderQty = 5;
  }

  return {
    ...product,
    status,
    recommendation,
    reorderQty,
  };
}

module.exports = { analyzeProduct };