# Bug Log

| # | Function | What the user sees | Cause in the code | Fix | How I found it |
|---|---|---|---|---|---|
| 1 | addToCart | Adding a known product could create incorrect cart matching | `item.id = product.id` assigned a value instead of comparing IDs | Changed it to `item.id === product.id` | Reviewed `addToCart` and tested matching the same product ID |
| 2 | addToCart | Adding the same product more than once did not increase its quantity | `existing.qty + 1` calculated but did not store the new quantity | Changed it to `existing.qty += 1` | Tested by adding the same product twice and checking quantity |
| 3 | removeFromCart | Removing one item could also remove items after it | `cart.splice(index)` removed every item from the matching index onward | Changed it to `cart.splice(index, 1)` and checked for `index !== -1` | Tested by removing one item while another item remained |
| 4 | getCartTotal | Total calculation could try to read an item after the final valid item | The loop used `i <= cart.length`, allowing one extra iteration | Changed it to `i < cart.length` | Tested the total after adding at least one product |
| 5 | renderCart | The header showed the number of unique cart entries instead of total units | `cart.length` counted product rows, not quantities | Added a loop that adds each item's `qty` | Tested by adding one product twice and checking the count |
| 6 | removeFromCart | Removing an item did not update the visible count or total | The cart array changed, but `renderCart()` was not called | Added `renderCart()` after successful removal | Tested by removing an item and checking the cart summary |
