import { useFetcher } from 'react-router';
import classes from './NewsletterSignup.module.css';
import { useEffect } from 'react';

function NewsletterSignup() {
    const fetcher = useFetcher();
    // useFetcher will submit the data without a reload
    const { data, state } = fetcher;

    useEffect(() => {
        if (state === 'idle' && data && data.message) {
            window.alert(data.message);
            // after submitting this will alert
        }
    }, [data, state])

    return (
        <fetcher.Form method="post" action='/newsletter' className={classes.newsletter}>
            {/* define action here then it will know to where value has to passed on action */}
            <input
                type="email"
                placeholder="Sign up for newsletter..."
                aria-label="Sign up for newsletter"
                name="email"
            />
            <button>Sign up</button>
        </fetcher.Form>
    );
}

export default NewsletterSignup;