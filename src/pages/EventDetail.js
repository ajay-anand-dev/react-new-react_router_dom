import { Await, redirect, useRouteLoaderData } from 'react-router'
import EventItem from '../components/EventItem';
import EventsList from '../components/EventsList';
import { Suspense } from 'react';

export default function EventDetailPage() {
  // const data = useLoaderData();
  const { event, events } = useRouteLoaderData('event-detail')

  return (
    <>
      <Suspense fallback={<p style={{ textAlign: 'center' }}>Loading event item...</p>}>
        <Await resolve={event}>
          {(loadedEvent) => <EventItem event={loadedEvent} />}
        </Await>
      </Suspense>
      <Suspense fallback={<p style={{ textAlign: 'center' }}>Loading events...</p>}>
        <Await resolve={events}>
          {(loadedEvents) => <EventsList events={loadedEvents} />}
        </Await>
      </Suspense>
    </>
  )
}

export async function loader({ params }) {
  //  request.url;
  const eventId = params.eventId;
  return {
    event: await loadEvent(eventId),
    events: loadEvents()
  }
}

async function loadEvent(eventId) {
  const response = await fetch('http://localhost:8080/events/' + eventId)
  if (!response.ok) {
    new Response(JSON.stringify({ message: 'Could not fetch details for selected event.' }), { status: 500 })
  } else {
    const resData = await response.json();
    return resData.event;
  }
}

async function loadEvents() {
  const response = await fetch('http://localhost:8080/events')
  if (!response.ok) {
    new Response(JSON.stringify({ message: 'Could not fetch details for selected event.' }), { status: 500 })
  } else {
    const resData = await response.json();
    return resData.events;
  }
}

export async function action({ request, params }) {
  const eventId = params.eventId;

  const response = await fetch('http://localhost:8080/events/' + eventId,
    { method: request.method }
    // request.method is delete method which we have pased
  );

  if (!response.ok) {
    throw new Response(JSON.stringify({ message: 'Could not delete event.' }), { status: 500 })
  }

  return redirect('/events');
}