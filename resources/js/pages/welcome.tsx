import Main from '@/containers/Main';
import { Head } from '@inertiajs/react';

export default function Welcome() {
    return (
        <>
            <Head title="Welcome" />
            <Main>
                hello, world!
            </Main>
        </>
    );
}
