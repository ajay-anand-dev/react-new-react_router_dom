import { RouterProvider, createBrowserRouter } from 'react-router';
import HomePage from './pages/Home';
import EventsPage, { loader as eventsLoader } from './pages/Events';
import EventDetailPage, { loader as eventDetailLoader, action as deleteEventAction } from './pages/EventDetail';
import NewEventPage, { action as newEventAction } from './pages/NewEvent';
import EditEventPage from './pages/EditEvent';
import RootLayout from './pages/Root';
import EventsRootLayout from './pages/EventsRoot';
import { action as manipulateEventAction } from './components/EventForm';
import ErrorPage from './pages/Error';
import NewsletterPage, { action as newsletterAction } from './pages/NewsLetter';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />, // this will be parent and Outlet will be children
    errorElement: <ErrorPage />, // 404 error, anywhere error this will be displayed
    children: [
      // { path: '/', element: <HomePage /> },
      { index: true, element: <HomePage /> },
      // { path: '/events', element: <EventsPage /> }, 
      // // we can change /events to events because we are on / path
      {
        path: 'events',
        element: <EventsRootLayout />,
        children: [
          {
            index: true, element: <EventsPage />,
            // errorElement: '' // in case we need something else
            loader: eventsLoader
            // loader: async () => { },
          },
          {
            path: ':eventId',
            id: 'event-detail', // we have to specify id so that EventEventPage shouldn't look for loader just above it EventDetailPage but look at this loader i.e. eventDetailLoader
            loader: eventDetailLoader, // shared loader to whole children,  
            children: [
              { index: true, element: <EventDetailPage />, action: deleteEventAction },
              { path: 'edit', element: <EditEventPage />, action: manipulateEventAction }
            ]
          },
          // { path: 'new', element: <NewEventPage />, action: newEventAction },
          { path: 'new', element: <NewEventPage />, action: manipulateEventAction },
        ]
      },
      { path: 'newsletter', element: <NewsletterPage />, action: newsletterAction },
    ]
  }
])

function App() {
  return <RouterProvider router={router} />
}

export default App;
