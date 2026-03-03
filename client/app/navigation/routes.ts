import Home from "@/components/screens/home/Home";
import { IRoute } from "./navigation.types";
import Search from "@/components/screens/search/Search";
import Favorites from "@/components/screens/favorites/Favorites";
import Explorer from "@/components/screens/explorer/Explorer";
import Profile from "@/components/screens/profile/Profile";
import Cart from "@/components/screens/cart/Cart";
import Categories from "@/components/screens/home/categories/Categories";
import Category from "@/components/screens/category/Category";
import Product from "@/components/screens/product/Product";
import Thanks from "@/components/screens/thanks/Thanks";

export const routes: IRoute[] = [
    {
        name: 'Home',
        component: Home
    },
    {
        name: 'Favorites',
        component: Favorites
    },
    {
        name: 'Search',
        component: Search
    },
    {
        name: 'Explorer',
        component: Explorer
    },
    {
        name: 'Profile',
        component: Profile
    },
    {
        name: 'Cart',
        component: Cart
    },
    {
        name: 'Category',
        component: Category
    },
    {
        name: 'Product',
        component: Product
    },
    {
        name: 'Thanks',
        component: Thanks
    }
]