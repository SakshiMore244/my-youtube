import logo from './logo.svg';
import './App.css';
import Head from './components/Head';
import Body from './components/Body';
import { Provider } from 'react-redux';
import store from './utilis/store';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import MainContainer from './components/MainContainer';
import WatchPage from './components/WatchPage';

const appRouter = createBrowserRouter([{
  path: "/",
  element: <Body />,
  children:[
    {
      path: "/",
      element: <MainContainer />
    },
    {
      path: "/watch",
      element: <WatchPage />
    }
  ]
}])
function App() {
  return ( 
  <Provider store={store}>
    <div className="App">
      {/* Head
      Body
      Sidebar
      menu items
      Main COntainer
      button list
      video container
      video card */}
      <Head />
      <RouterProvider router={appRouter}>
         <Body />
      </RouterProvider>
    </div>
    </Provider>
  );
}

export default App;
