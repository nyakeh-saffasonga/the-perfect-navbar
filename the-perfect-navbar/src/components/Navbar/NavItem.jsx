import React, { Children } from 'react'


testItems = [
    {
        itemType: "link",
        link: "https://google.com",
        linkText: "Google" 
    },
    {
        itemType: "button",
        children: [
            {

            },
        ] 
    }  
]

function NavItem(itemType = "link", link = "#", linkText = "Link") {
    if (itemType = "link") {
        return (
            <a href={link}>{linkText}</a>
        )
    } 
    // else if (item.itemType = "button") {
    //     return (
    //         <SubMenu 
    //             item = item
    //         />
    //     )
    // }
}

export default NavItem
