## Prop List

# Side
    - TYPE: String
    - REQUIRED: No
    - DEFAULT VALUE: "top"
    - PURPOSE: This decides what side of the screen the navbar is on. It can be set to top, bottom, left, or right.

# Brand
    - TYPE: String
    - REQUIRED: Yes
    - DEFAULT VALUE: N/A
    - PURPOSE: This will be the site's name displayed.

# Items
    - TYPE: Array
    - REQUIRED: No
    - DEFAULT VALUE: [] (just an empty array)
    - PURPOSE: These are going to be the items displayed in the menu along with its links.

# Color
    - TYPE: Array
    - REQUIRED: No
    - DEFAULT VALUE: ["#1a1a1a", "#ffffff"]
    - PURPOSE: This sets the background and text colors of the navbar.

# Component Tree
    - Navbar > NavItem > SubMenu

# Part 1 Question
    - NavItem should own the state that tracks which sub menu is open because it oversees all of them. It would be harder to keep track of what SubMenu is item from the actual SubMenu component because that would require communication bteween every one of them, and depending on your navbar size, that can get harder with its scaling.

