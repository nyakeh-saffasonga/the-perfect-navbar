# Decision Log

## PART 2

- In Part 1, I predicted that NavItem should own the state that tracks which submenu is open because I thought it oversaw all of them. In Part 3 though, I realized that each link has its own separate NavItem, so if one NavItem owned the state, the others wouldn't know when to close. Because only one SubMenu can be open at a time, I moved the open state up to Navbar since it is the parent component that oversees every NavItem.

### Test Table

- Test | What I expected | What actually happened
- Click "Classes" twice | It appears on the first click, and then goes away on the second | The same thing
- Open one sub menu, then open a different one | Both SubMenus show up | You can only see one at a time
- Open a sub menu, press Escape | It dissapears | The same thing
- Open a sub menu, click the page background | It dissapears | The same thing
- Tab to a sub menu button with the keyboard only, press Enter | The SubMenu dissapears | The same thing
- Inspect the button in DevTools: does aria-expanded change? | YEs | Yes

## PART 3

- I had to change the classes in Navbar.jsx and CSS styling for it because I realized that there were a lot of problems regarding how the dropdown menus were showing. If you had connecting navbars, it would sometimes cover existing items inside its own or other navbars, and it did not look very good as a result.

- The SubMenus interfere with each other because of the way i built the event listeners for the dropdown menus. I added a keydown and a click even listener to each navbar, so whenever i clicked on something or presssed a key, both navbars would check what happened and plan accordingly. Because of this, only one SubMenu can show up at a time.