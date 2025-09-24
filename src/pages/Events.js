// import { useLoaderData } from 'react-router';
// closer loader data

import { Await, useLoaderData } from 'react-router';
import EventsList from '../components/EventsList';
import { Suspense, useEffect } from 'react';

function EventsPage() {
  const data = useLoaderData();

  // if (data?.isError) {
  //   return <p>{data.message}</p>
  // } 
  const events = data.events;

  // async is used but it returns value with Promise so directly can be used

  // this will helps to render this before we have the data, fallback will display untit data is their

  return (
    <Suspense fallback={<p style={{ textAlign: 'center' }}>Loading from fallback...</p>}>
      <Await resolve={events}>
        {(loadedEvent) => <EventsList events={loadedEvent} />}
      </Await>
    </Suspense>
  )

  // return (
  //   <EventsList events={events} />
  //   // <EventsList />
  // );
}

export default EventsPage;

async function loadEvents() { // loadEvents
  // it will start working when we start loading this page
  const response = await fetch('http://localhost:8080/events');

  if (!response.ok) {
    // return { isError: true, message: 'Could not fetch events.' };
    // throw new Error({ message: 'Could not fetch events.' });
    new Response(JSON.stringify({ message: 'Could not fetch events.' }), { status: 500 });
    // return json({ message: 'Could not fetch events.' }, { status: 500 }); // don't need to JSON.parse
  } else {
    // return response;
    const resData = await response.json();
    return resData.events;
  }
}

export async function loader() {
  return ({ events: loadEvents() }) // events will used inside resolve of Await
}