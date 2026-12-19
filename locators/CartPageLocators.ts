export const CartPageLocators = {

    cartTitle :"Your Cart",
    continueShoppingButton : { role: "button", name: "Continue Shopping" },
    checkoutButton : { role: "button", name: "checkout" },

    productCard : { role : 'testid', name : 'inventory-item' },
    productName : { role : 'testid', name : 'inventory-item-name' },
    productDescription : { role : 'testid', name : 'inventory-item-desc' },
    productPrice : { role : 'testid', name : 'inventory-item-price' },
    removeButton : { role : 'button', name : 'remove' },
    } as const;