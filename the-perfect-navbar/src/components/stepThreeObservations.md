# Decision Log

- In Part 1, I predicted that NavItem should own the state that tracks which submenu is open because I thought it oversaw all of them. In Part 3 though, I realized that each link has its own separate NavItem, so if one NavItem owned the state, the others wouldn't know when to close. Because only one SubMenu can be open at a time, I moved the open state up to Navbar since it is the parent component that oversees every NavItem.
