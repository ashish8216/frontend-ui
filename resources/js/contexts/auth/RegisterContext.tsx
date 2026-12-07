import { Link, router, usePage } from '@inertiajs/react';
import type { JSX } from 'react';
import { useState } from 'react';
import GoogleLoginButton from '@/components/auth/GoogleLoginButton';
import { Button } from '@/components/auth/ui/button';
import { Card } from '@/components/auth/ui/card';
import { Input } from '@/components/auth/ui/input';
import { Label } from '@/components/auth/ui/label';
import { login, register } from '@/routes';

/* ---------------- Types ---------------- */

type PageProps = {
    status?: string;
    flash?: {
        error?: string;
    };
};

type FormErrors = {
    name?: string;
    email?: string;
    contact_number?: string;
    address?: string;
    password?: string;
    password_confirmation?: string;
};

/* ---------------- Component ---------------- */

export default function RegisterContext() {
    const { status, flash } = usePage<PageProps>().props;

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [contactNumber, setContactNumber] = useState('');

    const [address, setAddress] = useState('');

    const [password, setPassword] = useState('');

    const [passwordConfirmation, setPasswordConfirmation] = useState('');

    const [processing, setProcessing] = useState(false);

    const [errors, setErrors] = useState<FormErrors>({});

    const submit: JSX.IntrinsicElements['form']['onSubmit'] = (e) => {
        e.preventDefault();

        setProcessing(true);

        setErrors({});

        router.post(
            register(),
            {
                name,
                email,
                contact_number: contactNumber,
                address,
                password,
                password_confirmation: passwordConfirmation,
            },

            {
                onSuccess: () => {
                    setName('');
                    setEmail('');
                    setContactNumber('');
                    setAddress('');
                    setPassword('');
                    setPasswordConfirmation('');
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
            <div className="flex justify-center bg-gray-100 px-4 py-6">
                <Card>
                    {/* Tabs */}

                    <div className="mb-8 flex overflow-hidden rounded-lg bg-green-100">
                        <Link href={login()} className="w-1/2 py-2 text-center">
                            Sign In
                        </Link>

                        <Link
                            href={register()}
                            className="w-1/2 bg-green-600 py-2 text-center text-white"
                        >
                            Sign Up
                        </Link>
                    </div>

                    {/* Title */}

                    <h2 className="mb-6 text-center text-3xl font-bold">
                        Create Your Account
                    </h2>

                    {/* Status */}

                    {status && (
                        <div className="mb-4 rounded-lg bg-green-100 p-3 text-green-700">
                            {status}
                        </div>
                    )}

                    {/* Flash Error */}

                    {flash?.error && (
                        <div className="mb-4 text-red-600">{flash.error}</div>
                    )}

                    {/* Google */}

                    <div className="mb-5">
                        <GoogleLoginButton />
                    </div>

                    {/* Divider */}

                    <div className="mb-5 flex items-center gap-2">
                        <div className="h-px flex-1 bg-gray-300"></div>

                        <span className="text-sm text-gray-500">OR</span>

                        <div className="h-px flex-1 bg-gray-300"></div>
                    </div>

                    {/* Form */}

                    <form onSubmit={submit} className="space-y-5">
                        <div>
                            <Label>Full Name</Label>

                            <Input
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />

                            {errors.name && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.name}
                                </p>
                            )}
                        </div>

                        <div>
                            <Label>Email Address</Label>

                            <Input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />

                            {errors.email && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        <div>
                            <Label>Contact Number</Label>

                            <Input
                                value={contactNumber}
                                onChange={(e) =>
                                    setContactNumber(e.target.value)
                                }
                            />

                            {errors.contact_number && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.contact_number}
                                </p>
                            )}
                        </div>

                        <div>
                            <Label>Address</Label>

                            <Input
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                            />

                            {errors.address && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.address}
                                </p>
                            )}
                        </div>

                        <div>
                            <Label>Password</Label>

                            <Input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />

                            {errors.password && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        <div>
                            <Label>Confirm Password</Label>

                            <Input
                                type="password"
                                value={passwordConfirmation}
                                onChange={(e) =>
                                    setPasswordConfirmation(e.target.value)
                                }
                            />

                            {errors.password_confirmation && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.password_confirmation}
                                </p>
                            )}
                        </div>

                        <div className="flex items-center justify-between pt-2">
                            <Link
                                href={login()}
                                className="text-sm text-green-600"
                            >
                                Already registered?
                            </Link>

                            <Button type="submit" disabled={processing}>
                                {processing ? 'Creating...' : 'Create Account'}
                            </Button>
                        </div>
                    </form>
                </Card>
            </div>
        </>
    );
}
