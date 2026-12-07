import { router, useForm } from '@inertiajs/react';
import type { JSX } from 'react';
import { update } from '@/routes/profile';
import type { User } from '@/types';

type ProfileForm = {
    name: string;
    email: string;
    company_name: string;
    pan: string;
    company_registration: string;
    latest_tax_clearance: File | null;
    pan_vat_certificate: File | null;
    contact_number: string;
    contact_number_2: string;
    address: string;
    website: string;
    password: string;
    password_confirmation: string;
};

export default function ProfileCont({ user }: { user: User }) {
    const { data, setData, processing, errors, reset } = useForm<ProfileForm>({
        name: user.name || '',
        email: user.email || '',
        company_name: user.company_name || '',
        pan: user.pan || '',
        company_registration: user.company_registration || '',
        latest_tax_clearance: null,
        pan_vat_certificate: null,
        contact_number: user.contact_number || '',
        contact_number_2: user.contact_number_2 || '',
        address: user.address || '',
        website: user.website || '',
        password: '',
        password_confirmation: '',
    });

    // ✅ CLEAN SUBMIT HANDLER
    const submit: JSX.IntrinsicElements['form']['onSubmit'] = (e) => {
        e.preventDefault();

        router.post(update(), data, {
            forceFormData: true, // 🔥 required for file upload
            preserveScroll: true,

            onSuccess: () => {
                reset('password', 'password_confirmation');
            },
        });
    };

    return (
        <>
            <div className="container py-4">
                <form onSubmit={submit} className="space-y-4">
                    {/* Name */}
                    <div>
                        <label className="mb-1 block font-medium">Name</label>
                        <input
                            type="text"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            className="w-full rounded border px-3 py-2"
                        />
                        {errors.name && (
                            <p className="text-red-600">{errors.name}</p>
                        )}
                    </div>

                    {/* Email */}
                    <div>
                        <label className="mb-1 block font-medium">Email</label>
                        <input
                            type="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            className="w-full rounded border px-3 py-2"
                        />
                        {errors.email && (
                            <p className="text-red-600">{errors.email}</p>
                        )}
                    </div>

                    {/* Company */}
                    <div>
                        <label className="mb-1 block font-medium">
                            Company Name
                        </label>
                        <input
                            type="text"
                            value={data.company_name}
                            onChange={(e) =>
                                setData('company_name', e.target.value)
                            }
                            className="w-full rounded border px-3 py-2"
                        />
                    </div>

                    {/* PAN */}
                    <div>
                        <label className="mb-1 block font-medium">PAN</label>
                        <input
                            type="text"
                            value={data.pan}
                            onChange={(e) => setData('pan', e.target.value)}
                            className="w-full rounded border px-3 py-2"
                        />
                    </div>

                    {/* Company Registration */}
                    <div>
                        <label className="mb-1 block font-medium">
                            Company Registration
                        </label>
                        <input
                            type="text"
                            value={data.company_registration}
                            onChange={(e) =>
                                setData('company_registration', e.target.value)
                            }
                            className="w-full rounded border px-3 py-2"
                        />
                    </div>

                    {/* Tax Clearance */}
                    <div>
                        <label className="mb-1 block font-medium">
                            Latest Tax Clearance
                        </label>
                        <input
                            type="file"
                            onChange={(e) =>
                                setData(
                                    'latest_tax_clearance',
                                    e.target.files?.[0] || null,
                                )
                            }
                            className="w-full"
                        />
                        {errors.latest_tax_clearance && (
                            <p className="text-red-600">
                                {errors.latest_tax_clearance}
                            </p>
                        )}
                    </div>

                    {/* PAN/VAT */}
                    <div>
                        <label className="mb-1 block font-medium">
                            PAN / VAT Certificate
                        </label>
                        <input
                            type="file"
                            onChange={(e) =>
                                setData(
                                    'pan_vat_certificate',
                                    e.target.files?.[0] || null,
                                )
                            }
                            className="w-full"
                        />
                        {errors.pan_vat_certificate && (
                            <p className="text-red-600">
                                {errors.pan_vat_certificate}
                            </p>
                        )}
                    </div>

                    {/* Contact */}
                    <div>
                        <label className="mb-1 block font-medium">
                            Contact Number
                        </label>
                        <input
                            type="text"
                            value={data.contact_number}
                            onChange={(e) =>
                                setData('contact_number', e.target.value)
                            }
                            className="w-full rounded border px-3 py-2"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block font-medium">
                            Contact Number 2
                        </label>
                        <input
                            type="text"
                            value={data.contact_number_2}
                            onChange={(e) =>
                                setData('contact_number_2', e.target.value)
                            }
                            className="w-full rounded border px-3 py-2"
                        />
                    </div>

                    {/* Address */}
                    <div>
                        <label className="mb-1 block font-medium">
                            Address
                        </label>
                        <input
                            type="text"
                            value={data.address}
                            onChange={(e) => setData('address', e.target.value)}
                            className="w-full rounded border px-3 py-2"
                        />
                    </div>

                    {/* Website */}
                    <div>
                        <label className="mb-1 block font-medium">
                            Website
                        </label>
                        <input
                            type="text"
                            value={data.website}
                            onChange={(e) => setData('website', e.target.value)}
                            className="w-full rounded border px-3 py-2"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="mb-1 block font-medium">
                            Password
                        </label>
                        <input
                            type="password"
                            value={data.password}
                            onChange={(e) =>
                                setData('password', e.target.value)
                            }
                            className="w-full rounded border px-3 py-2"
                            placeholder="Leave blank to keep current password"
                        />
                        {errors.password && (
                            <p className="text-red-600">{errors.password}</p>
                        )}
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <label className="mb-1 block font-medium">
                            Confirm Password
                        </label>
                        <input
                            type="password"
                            value={data.password_confirmation}
                            onChange={(e) =>
                                setData('password_confirmation', e.target.value)
                            }
                            className="w-full rounded border px-3 py-2"
                        />
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full rounded bg-green-700 px-4 py-2 text-white hover:bg-green-800 disabled:opacity-50"
                        aria-label="Profile"
                    >
                        {processing ? 'Updating...' : 'Update Profile'}
                    </button>
                </form>
            </div>
        </>
    );
}
