import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Home as LayoutHome } from './layout/home/home';
import { Login } from './auth/login/login';
import { Notfound } from './notfound/notfound';
import { Dashboard } from './dashboard/dashboard';
import { Home } from './dashboard/home/home';
import { Users } from './dashboard/users/users';
import { Category } from './dashboard/category/category';
import { Product } from './dashboard/product/product';
import { Purchase } from './dashboard/purchase/purchase';
import { Cart } from './dashboard/cart/cart';
import { Cart as LayoutCart } from './layout/cart/cart';
import { Reviews } from './dashboard/reviews/reviews';
import { About as AboutDashboard } from './dashboard/about/about';
import { Contact as ContactDashboard } from './dashboard/contact/contact';
import { FAQ as FAQDashboard } from './dashboard/faq/faq';
import { Signup } from './auth/signup/signup';
import { ProductDetails } from './layout/product-details/product-details';
import { MenCollection } from './layout/men-collection/men-collection';
import { adminGuard } from './core/guard/admin-guard';
import { accountMatchGuard } from './core/guard/account-match-guard';
import { loginGuard } from './core/guard/login-guard';
import { AccountProfile } from './layout/account/account-profile/account-profile';
import { AccountOrder } from './layout/account/account-order/account-order';
import { AccountAddress } from './layout/account/account-address/account-address';
import { AccountSetting } from './layout/account/account-setting/account-setting';
import { AddressModel } from './layout/account/account-address/address-model/address-model';
import { Checkout } from './layout/checkout/checkout/checkout';
import { ModelProduct } from './dashboard/product/model-product/model-product';
import { AddProduct } from './dashboard/product/add-product/add-product';
import { Contact } from './layout/contact/contact';
import { About } from './layout/about/about';
import { AddCategory } from './dashboard/category/add-category/add-category';
import { EditCategory } from './dashboard/category/edit-category/edit-category';
import { EditSubCategory } from './dashboard/category/edit-sub-category/edit-sub-category';
import { AddSubCategory } from './dashboard/category/add-sub-category/add-sub-category';
import { PurchaseDetails } from './dashboard/purchase/purchase-details/purchase-details';
import { AddAdmin } from './dashboard/users/add-admin/add-admin';
import { SearchResults } from './layout/search/search-results/search-results';
import { OrderDetails } from './layout/account/account-order/order-details/order-details/order-details';
import { AddFaq } from './dashboard/faq/add-faq/add-faq';
import { EditFaq } from './dashboard/faq/edit-faq/edit-faq';
import { EditAdmin } from './dashboard/users/edit-admin/edit-admin';

export const routes: Routes = [
  {
    path: 'dashboard',
    canActivate: [adminGuard],
    component: Dashboard,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: Home },

      { path: 'categories', component: Category },
      { path: 'addCategory', component: AddCategory },
      { path: 'editCategory/:slug', component: EditCategory },
      { path: 'editSubCategory/:slug', component: EditSubCategory },
      { path: 'addSubCategory/:id', component: AddSubCategory },

      { path: 'products', component: Product },
      { path: 'productModel/:slug', component: ModelProduct },
      { path: 'addProduct', component: AddProduct },

      { path: 'purchases', component: Purchase },
      { path: 'purchases/:id', component: PurchaseDetails },

      { path: 'cart', component: Cart },
      { path: 'users', component: Users },
      { path: 'addAdmin', component: AddAdmin },
      { path: 'editAdmin/:id', component: EditAdmin },

      { path: 'reviews', component: Reviews },
      { path: 'about', component: AboutDashboard },
      { path: 'contact', component: ContactDashboard },
      { path: 'FAQ', component: FAQDashboard },
      { path: 'addFAQ', component: AddFaq },
      { path: 'FAQ/:id', component: EditFaq },
    ],
  },
  {
    path: '',
    component: Layout,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: LayoutHome },
      {
        path: 'account',
        loadComponent: () => import('././layout/account/account').then((com) => com.Account),
        canMatch: [accountMatchGuard],
        children: [
          { path: '', redirectTo: 'profile', pathMatch: 'full' },
          { path: 'profile', component: AccountProfile },
          { path: 'order', component: AccountOrder },
          {
            path: 'address',
            component: AccountAddress,
            children: [{ path: 'model', component: AddressModel }],
          },
          { path: 'setting', component: AccountSetting },
        ],
      },

      { path: 'product/:slug', component: ProductDetails },
      { path: ':id/products', component: MenCollection },
      { path: 'cart', component: LayoutCart },
      { path: 'checkout', component: Checkout },
      { path: 'contact', component: Contact },
      { path: 'about', component: About },
      { path: 'search', component: SearchResults },
      { path: 'orderDetails/:id', component: OrderDetails },
    ],
  },
  { path: 'login', canActivate: [loginGuard], component: Login },
  { path: 'signup', component: Signup },

  { path: '**', component: Notfound },
];
