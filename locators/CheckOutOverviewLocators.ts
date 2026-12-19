export const CheckOutOverviewLocators = {
    pageInfo: {role: 'testid',name: 'title'},
    productName : { role : 'testid', name : 'inventory-item-name' },
    productDescription : { role : 'testid', name : 'inventory-item-desc' },
    productPrice : { role : 'testid', name : 'inventory-item-price' },
    cancelButton : { role : 'button', name : 'Cancel' },
    finishButton : { role : 'button', name : 'finish' },
    itemTotal : { role : 'testid', name : 'subtotal-label' },
    tax : { role : 'testid', name : 'tax-label' },
    total : { role : 'testid', name : 'total-label' },

} as const;