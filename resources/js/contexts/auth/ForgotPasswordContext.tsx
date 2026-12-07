import { router } from '@inertiajs/react';
import type { JSX } from 'react';
import { useState } from 'react';
import { Button } from '@/components/auth/ui/button';
import { Card } from '@/components/auth/ui/card';
import { Input } from '@/components/auth/ui/input';
import { Label } from '@/components/auth/ui/label';
import { email } from '@/routes/password';

type FormErrors = {
    email?: string;
};

export default function ForgotPasswordContext({ status }: { status?: string }) {
    const [emailValue, setEmailValue] = useState('');

    const [processing, setProcessing] = useState(false);

    const [errors, setErrors] = useState<FormErrors>({});

    const submit: JSX.IntrinsicElements['form']['onSubmit'] = (e) => {
        e.preventDefault();

        setProcessing(true);

        setErrors({});

        router.post(
            email(),
            {
                email: emailValue,
            },
            {
                preserveScroll: true,

                onSuccess: () => {
                    setEmailValue('');
                },

                onError: (err: Record<string, string>) => {
                    setErrors(err);
                },

                onFinish: () => {
                    setProcessing(false);
                },
            },
        );
    };

    return (
        <>
            <div className="flex justify-center bg-gray-100 px-4 py-10">
                <Card>
                    <h2 className="mb-4 text-center text-3xl font-bold text-green-800">
                        Forgot Password
                    </h2>

                    <p className="mb-6 text-center text-sm text-gray-600">
                        Forgot your password? No problem. Enter your email and
                        we’ll send you a reset link.
                    </p>

                    {/* Status */}

                    {status && (
                        <div className="mb-4 rounded-lg bg-green-100 px-4 py-2 text-center text-sm text-green-700">
                            {status}
                        </div>
                    )}

                    <form onSubmit={submit} className="space-y-5">
                        <div>
                            <Label htmlFor="email">Email Address</Label>

                            <Input
                                id="email"
                                type="email"
                                value={emailValue}
                                onChange={(e) => setEmailValue(e.target.value)}
                                autoFocus
                                required
                            />

                            {errors.email && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        <div className="flex justify-end">
                            <Button type="submit" disabled={processing}>
                                {processing ? 'Sending...' : 'Email Reset Link'}
                            </Button>
                        </div>
                    </form>
                </Card>
            </div>
        </>
    );
}
