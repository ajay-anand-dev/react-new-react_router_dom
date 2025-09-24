import { useRouteLoaderData } from 'react-router';
import EventForm from '../components/EventForm';

export default function EditEventPage() {
  const data = useRouteLoaderData('event-detail');
  // use same route loader, which you have used above

  return <EventForm method="patch" event={data?.event} />
}
