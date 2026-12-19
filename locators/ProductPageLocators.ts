export const ProductPageLocators = {
    settingIcon : { role: "button", name: "Open Menu" },
    logoutButton : { role: "button", name: "Logout" },
    aboutButton : { role: "link", name: "About" },
    bookADemo : { role: "link", name: "Book A Demo" },

    productName : { role : 'testid', name : 'inventory-item-name' },
    productDescription : { role : 'testid', name : 'inventory-item-desc' },
    productPrice : { role : 'testid', name : 'inventory-item-price' },
    addToCartButton : { role : 'button', name : 'Add to cart' },
    

    //css locators
    productCard :".inventory_item ",

    productSortDropdown : { role: "combobox", name: "Sort products" },
    productSortOption : { nameAZ: 'az',
                          nameZA: 'za',
                          priceLowHigh: 'lohi',
                          priceHighLow: 'hilo'
     },


     cartLink : {role : "button", name : /^cart/i},
} as const;