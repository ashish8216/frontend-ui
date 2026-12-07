import { router, useForm } from '@inertiajs/react';
import type { JSX } from 'react';
import { useState } from 'react';
import { Button } from '@/components/auth/ui/button';
import { Card } from '@/components/auth/ui/card';
import { Input } from '@/components/auth/ui/input';
import { Label } from '@/components/auth/ui/label';
import { store } from '@/routes/password';

interface ResetPasswordProps {
    token: string;
    email: string;
}

type FormErrors = {
    email?: string;
    password?: string;
    password_confirmation?: string;
};

export default function ResetPasswordContext({
    token,
    email,
}: ResetPasswordProps) {
    const { data, setData, processing, reset } = useForm({
        token,
        email,
        password: '',
        password_confirmation: '',
    });

    const [errors, setErrors] = useState<FormErrors>({});

    const submit: JSX.IntrinsicElements['form']['onSubmit'] = (e) => {
        e.preventDefault();

        setErrors({});

        router.post(store(), data, {
            preserveScroll: true,

            onFinish: () => {
                reset('password', 'password_confirmation');
            },

            onError: (err: Record<string, string>) => {
                setErrors(err);
            },
        });
    };

    const getError = (key: string) => errors[key as keyof FormErrors];

    return (
        <>
            <div className="flex justify-center bg-gray-100 px-4 py-10">
                <Card>
                    <h2 className="mb-4 text-center text-3xl font-bold text-green-800">
                        Reset Your Password
                    </h2>

                    <p className="mb-6 text-center text-sm text-gray-600">
                        Enter your email and new password to reset your account.
                    </p>

                    <form onSubmit={submit} className="space-y-5">
                        {/* Hidden Token */}

                        <input type="hidden" value={data.token} />

                        {/* Email */}

                        <div>
                            <Label htmlFor="email">Email Address</Label>

                            <Input
                                id="email"
                                type="email"
                                value={data.email}
                                onChange={(e) =>
                                    setData('email', e.target.value)
                                }
                                autoFocus
                                autoComplete="username"
                                required
                            />

                            {getError('email') && (
                                <p className="mt-1 text-sm text-red-600">
                                    {getError('email')}
                                </p>
                            )}
                        </div>

                        {/* Password */}

                        <div>
                            <Label htmlFor="password">New Password</Label>

                            <Input
                                id="password"
                                type="password"
                                value={data.password}
                                onChange={(e) =>
                                    setData('password', e.target.value)
                                }
                                autoComplete="new-password"
                                required
                            />

                            {getError('password') && (
                                <p className="mt-1 text-sm text-red-600">
                                    {getError('password')}
                                </p>
                            )}
                        </div>

                        {/* Confirm Password */}

                        <div>
                            <Label htmlFor="password_confirmation">
                                Confirm Password
                            </Label>

                            <Input
                                id="password_confirmation"
                                type="password"
                                value={data.password_confirmation}
                                onChange={(e) =>
                                    setData(
                                        'password_confirmation',
                                        e.target.value,
                                    )
                                }
                                autoComplete="new-password"
                                required
                            />

                            {getError('password_confirmation') && (
                                <p className="mt-1 text-sm text-red-600">
                                    {getError('password_confirmation')}
                                </p>
                            )}
                        </div>

                        {/* Submit */}

                        <div className="flex justify-end">
                            <Button type="submit" disabled={processing}>
                                {processing ? 'Resetting...' : 'Reset Password'}
                            </Button>
                        </div>
                    </form>
                </Card>
            </div>
        </>
    );
}
