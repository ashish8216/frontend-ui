import { router } from '@inertiajs/react';
import type { JSX } from 'react';
import React from 'react';
import { Button } from '@/components/auth/ui/button';
import { Card } from '@/components/auth/ui/card';
import { logout } from '@/routes';
import { send } from '@/routes/verification';
interface VerifyEmailProps {
    status?: string;
}

export default function VerifyEmailContext({ status }: VerifyEmailProps) {
    const [processing, setProcessing] = React.useState(false);

    const resendEmail: JSX.IntrinsicElements['form']['onSubmit'] = (e) => {
        e.preventDefault();

        setProcessing(true);

        router.post(
            send(),
            {},
            {
                preserveScroll: true,
                onFinish: () => setProcessing(false),
            },
        );
    };

    const handleLogout = () => {
        setProcessing(true);

        router.post(
            logout(),
            {},
            {
                preserveScroll: true,
                onFinish: () => setProcessing(false),
            },
        );
    };

    return (
        <div className="flex justify-center bg-gray-100 px-4 py-10">
            <Card>
                <h2 className="mb-4 text-center text-3xl font-bold text-green-800">
                    Verify Your Email
                </h2>

                <p className="mb-6 text-center text-sm text-gray-600">
                    Thanks for signing up! Please verify your email by clicking
                    the link we sent.
                    <br />
                    If you didn’t receive the email, we will send another.
                </p>

                {/* Status Message */}

                {status === 'verification-link-sent' && (
                    <div className="mb-4 text-center text-sm font-medium text-green-600">
                        A new verification link has been sent to your email.
                    </div>
                )}

                {/* Actions */}

                <div className="mt-6 flex items-center justify-between">
                    {/* Resend Email */}

                    <form onSubmit={resendEmail}>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Sending...' : 'Resend Email'}
                        </Button>
                    </form>

                    {/* Logout */}

                    <button
                        type="button"
                        onClick={handleLogout}
                        disabled={processing}
                        className="text-sm text-gray-600 underline hover:text-gray-900"
                    >
                        Log Out
                    </button>
                </div>
            </Card>
        </div>
    );
}
