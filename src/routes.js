import Home from'./pages/home/Home'
import UserList from'./pages/users/UserList.tsx'
import NewUser from'./pages/new-user/NewUser'
import Products from'./pages/products/Products'

let routes = [
    {path: '/', element: <Home />},
    {path: '/analytics', element: <Home />},
    {path: '/sales', element: <Home />},
    {path: '/users', element: <UserList />},
    {path: '/newUser', element: <NewUser />},
    {path: '/products', element: <Products />},
    {path: '/transactions', element: <Home />},
    {path: '/trades', element: <Home />},
    {path: '/mails', element: <Home />},
    {path: '/feedbacks', element: <Home />},
    {path: '/messages', element: <Home />},
    {path: '/reportBugs', element: <Home />},
]

export default routes