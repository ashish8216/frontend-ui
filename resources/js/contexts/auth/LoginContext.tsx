import { Link, router, usePage } from '@inertiajs/react';
import type { JSX } from 'react';
import { useState } from 'react';
import GoogleLoginButton from '@/components/auth/GoogleLoginButton';
import { Button } from '@/components/auth/ui/button';
import { Card } from '@/components/auth/ui/card';
import { Checkbox } from '@/components/auth/ui/checkbox';
import { Input } from '@/components/auth/ui/input';
import { Label } from '@/components/auth/ui/label';
import { login, register } from '@/routes';
import { request } from '@/routes/password';

type FormErrors = {
    email?: string;
    password?: string;
};

type PageProps = {
    flash?: {
        error?: string;
    };
};

export default function LoginContext({
    status,
    canResetPassword,
}: {
    status?: string;
    canResetPassword: boolean;
}) {
    const { flash } = usePage<PageProps>().props;

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [remember, setRemember] = useState(false);
    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState<FormErrors>({});

    const submit: JSX.IntrinsicElements['form']['onSubmit'] = (e) => {
        e.preventDefault();

        setProcessing(true);
        setErrors({});

        router.post(
            login(),
            { email, password, remember },
            {
                onSuccess: () => {
                    setEmail('');
                    setPassword('');
                    setRemember(false);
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
                    <div className="mb-8 flex overflow-hidden rounded-lg bg-green-100">
                        <Link
                            href={login()}
                            className="w-1/2 bg-green-600 py-2 text-center text-white"
                        >
                            Sign In
                        </Link>

                        <Link
                            href={register()}
                            className="w-1/2 py-2 text-center"
                        >
                            Sign Up
                        </Link>
                    </div>

                    <h2 className="mb-6 text-center text-3xl font-bold">
                        Welcome Back
                    </h2>

                    {status && (
                        <div className="mb-4 text-green-600">{status}</div>
                    )}

                    {flash?.error && (
                        <div className="mb-4 text-red-600">{flash.error}</div>
                    )}

                    <div className="mb-5">
                        <GoogleLoginButton />
                    </div>

                    {/* Divider */}
                    <div className="mb-5 flex items-center gap-2">
                        <div className="h-px flex-1 bg-gray-300"></div>

                        <span className="text-sm text-gray-500">OR</span>

                        <div className="h-px flex-1 bg-gray-300"></div>
                    </div>

                    <form onSubmit={submit} className="space-y-5">
                        <div>
                            <Label htmlFor="email">Email</Label>

                            <Input
                                id="email"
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
                            <Label htmlFor="password">Password</Label>

                            <Input
                                id="password"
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

                        <div className="flex items-center gap-2">
                            <Checkbox
                                checked={remember}
                                onCheckedChange={setRemember}
                            />

                            <Label htmlFor="remember">Remember me</Label>
                        </div>

                        <div className="flex items-center justify-between">
                            {canResetPassword && (
                                <Link
                                    href={request()}
                                    className="text-sm text-green-600"
                                >
                                    Forgot password?
                                </Link>
                            )}

                            <Button type="submit" disabled={processing}>
                                {processing ? 'Logging in...' : 'Log In'}
                            </Button>
                        </div>
                    </form>
                </Card>
            </div>
        </>
    );
}
