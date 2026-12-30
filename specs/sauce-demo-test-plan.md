# Sauce Demo End-User Test Plan

**Application:** https://www.saucedemo.com  
**Coverage:** Five core operations observed in the live demo UI.  
**Test account:** **standard_user** / **secret_sauce** (demo credentials displayed on the login page).

## 1. Signing In

**Precondition:** User is logged out.

**Steps:**
1. Open the Sauce Demo login page.
2. Enter username **standard_user** and password **secret_sauce**.
3. Select **Login**.

**Expected results:**
- Login succeeds and navigates to the inventory page.
- The page shows the **Products** heading and six products.
- The cart starts empty.

## 2. Browsing and Sorting Products

**Precondition:** Sign in as the standard demo user.

**Steps:**
1. Open the product sort control.
2. Select **Price (low to high)**.
3. Review the displayed product order and prices.

**Expected results:**
- The inventory remains visible and displays all six products.
- Products are in ascending price order: Sauce Labs Onesie ($7.99), Sauce Labs Bike Light ($9.99), Sauce Labs Bolt T-Shirt ($15.99), Test.allTheThings() T-Shirt (Red) ($15.99), Sauce Labs Backpack ($29.99), Sauce Labs Fleece Jacket ($49.99).
- The sort control shows **Price (low to high)**.

## 3. Managing the Shopping Cart

**Precondition:** Sign in as the standard demo user; cart is empty.

**Steps:**
1. Add **Sauce Labs Onesie** to the cart.
2. Open the cart.
3. Verify the cart line item, quantity, and price.
4. Select **Remove** for the Onesie.

**Expected results:**
- The cart badge increments to one after adding the product.
- The cart shows Sauce Labs Onesie with quantity 1 and price $7.99.
- After removal, the cart has no line items and the cart badge is absent.

## 4. Completing a Purchase

**Precondition:** Sign in as the standard demo user; cart is empty.

**Steps:**
1. Add **Sauce Labs Backpack** to the cart and open the cart.
2. Select **Checkout**.
3. Enter first name **Alex**, last name **Smith**, and postal code **10001**.
4. Select **Continue**.
5. Review the order overview and select **Finish**.

**Expected results:**
- The checkout information form accepts the entered details and advances to the overview.
- The overview shows one Sauce Labs Backpack ($29.99), item total $29.99, tax $2.40, and total $32.39.
- Finishing the order displays **Thank you for your order!** and the order-dispatched confirmation.
- The cart is empty after order completion.

## 5. Signing Out

**Precondition:** Sign in as the standard demo user and be on the inventory page.

**Steps:**
1. Open the navigation menu.
2. Select **Logout**.

**Expected results:**
- The session ends and the login page is displayed.
- Username and password fields and the **Login** button are visible.
