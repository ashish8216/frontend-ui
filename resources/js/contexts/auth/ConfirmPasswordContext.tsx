import { router } from '@inertiajs/react';
import type { JSX } from 'react';
import { useState } from 'react';
import { Button } from '@/components/auth/ui/button';
import { Card } from '@/components/auth/ui/card';
import { Input } from '@/components/auth/ui/input';
import { Label } from '@/components/auth/ui/label';
import { confirm } from '@/routes/password';

type FormErrors = {
    password?: string;
};

export default function ConfirmPasswordContext() {
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState<FormErrors>({});
    const [processing, setProcessing] = useState(false);
    const submit: JSX.IntrinsicElements['form']['onSubmit'] = (e) => {
        e.preventDefault();

        setProcessing(true);

        setErrors({});

        router.post(
            confirm(),
            {
                password,
            },
            {
                preserveScroll: true,

                onSuccess: () => {
                    setPassword('');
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
                    <h2 className="mb-4 text-center text-3xl font-bold">
                        Confirm Password
                    </h2>

                    <p className="mb-6 text-center text-sm text-gray-600">
                        This is a secure area of the application. Please confirm
                        your password before continuing.
                    </p>

                    <form onSubmit={submit} className="space-y-5">
                        <div>
                            <Label>Password</Label>

                            <Input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />

                            {errors.password && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        <div className="flex justify-end pt-2">
                            <Button type="submit" disabled={processing}>
                                {processing ? 'Confirming...' : 'Confirm'}
                            </Button>
                        </div>
                    </form>
                </Card>
            </div>
        </>
    );
}
