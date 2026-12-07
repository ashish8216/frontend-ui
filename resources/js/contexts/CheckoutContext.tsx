import { router, usePage, useForm } from '@inertiajs/react';
import type { JSX } from 'react';
import { useState } from 'react';
import { formatPrice } from '@/lib/price';
import { dashboard } from '@/routes';
import type { CheckoutPageProps, OrderItem, PaymentMethod, UserRole } from '@/types';

export default function CheckoutContext() {
    const { props } = usePage<CheckoutPageProps>();
    const { order, auth } = props;

    const [loading, setLoading] = useState(false);
    const [payment, setPayment] = useState<PaymentMethod>('bank');

    const { data, setData, errors } = useForm({
        name: auth.user?.name ?? '',
        email: auth.user?.email ?? '',
        phone: auth.user?.contact_number ?? '',
        address: auth.user?.address ?? '',
        note: '',
        receipt: null as File | null,
    });

    // ================= PRICE LOGIC =================
    const getPrice = (item: OrderItem) => {
        if (!item.product) {
            return 0;
        }

        const priceMap: Record<UserRole, number> = {
            mrp: item.product.mrp_price,
            retailer: item.product.retailer_price,
            dealer: item.product.dealer_price,
            shareholder: item.product.share_holder_price,
            provincedealer: item.product.province_dealer_price,
        };

        const role = auth?.user?.business_role ?? 'mrp';
        const userRole = role in priceMap ? (role as UserRole) : 'mrp';

        return priceMap[userRole];
    };

    // ================= VAT LOGIC =================
    const getVatRate = (item: OrderItem): number => {
        return Number(item.product?.vat_rate ?? 0);
    };

    // ================= TOTALS =================
    const subtotal =
        order?.items?.reduce((sum, item) => {
            return sum + getPrice(item) * item.quantity;
        }, 0) ?? 0;

    const vatAmount =
        order?.items?.reduce((sum, item) => {
            const price = getPrice(item);
            const qty = item.quantity;

            const lineTotal = price * qty;
            const vatRate = getVatRate(item);

            return sum + lineTotal * vatRate;
        }, 0) ?? 0;

    const grandTotal = subtotal + vatAmount;

    // ================= SUBMIT =================
    const handleSubmit: JSX.IntrinsicElements['form']['onSubmit'] = async (
        e,
    ) => {
        e.preventDefault();

        if (loading) {
            return;
        }

        if (!data.name || !data.phone || !data.address) {
            alert('Please fill required fields');

            return;
        }

        if (payment === 'bank' && !data.receipt) {
            alert('Upload bank receipt');

            return;
        }

        setLoading(true);

        try {
            const response = await fetch('/dashboard/checkout', {
                method: 'POST',
                headers: {
                    'X-CSRF-TOKEN':
                        document
                            .querySelector('meta[name="csrf-token"]')
                            ?.getAttribute('content') || '',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: data.name,
                    email: data.email,
                    phone: data.phone,
                    address: data.address,
                    note: data.note,
                    payment_method: payment,
                    subtotal,
                    vat: vatAmount,
                    total: grandTotal,
                }),
            });

            if (!response.ok) {
                throw new Error('Checkout failed');
            }

            const res = await response.json();
            const orderId = res?.order_id;

            if (!orderId) {
                throw new Error('Invalid order response');
            }

            if (payment === 'bank') {
                const formData = new FormData();
                formData.append('order_id', String(orderId));

                if (data.receipt) {
                    formData.append('receipt', data.receipt);
                }

                const bankRes = await fetch('/dashboard/payment/bank', {
                    method: 'POST',
                    headers: {
                        'X-CSRF-TOKEN':
                            document
                                .querySelector('meta[name="csrf-token"]')
                                ?.getAttribute('content') || '',
                    },
                    body: formData,
                });

                if (!bankRes.ok) {
                    throw new Error('Bank upload failed');
                }

                router.visit(dashboard(), { replace: true });

                return;
            }
        } catch (err: unknown) {
            console.error(err);
            alert(err instanceof Error ? err.message : 'Error occurred');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <form
                onSubmit={handleSubmit}
                className="mx-auto grid max-w-5xl gap-6 p-4 md:grid-cols-2"
            >
                {/* BILLING */}
                <div className="space-y-3 rounded-xl bg-white p-6 shadow">
                    <h2 className="text-lg font-semibold">Billing Info</h2>

                    {/* Name */}
                    <div>
                        <label className="mb-1 block font-medium">Name</label>
                        <input
                            type="text"
                            placeholder="Enter your name"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            className="input w-full rounded border px-3 py-2"
                        />
                        {errors.name && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.name}
                            </p>
                        )}
                    </div>

                    {/* Email */}
                    <div>
                        <label className="mb-1 block font-medium">Email</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            className="input w-full rounded border px-3 py-2"
                        />
                    </div>

                    {/* Phone */}
                    <div>
                        <label className="mb-1 block font-medium">Phone</label>
                        <input
                            type="text"
                            placeholder="Enter your phone number"
                            value={data.phone}
                            onChange={(e) => setData('phone', e.target.value)}
                            className="input w-full rounded border px-3 py-2"
                        />
                    </div>

                    {/* Address */}
                    <div>
                        <label className="mb-1 block font-medium">
                            Address
                        </label>
                        <textarea
                            placeholder="Enter your address"
                            value={data.address}
                            onChange={(e) => setData('address', e.target.value)}
                            className="input w-full rounded border px-3 py-2"
                        />
                    </div>

                    {/* Bank Receipt */}
                    {payment === 'bank' && (
                        <div>
                            <label className="mb-1 block font-medium">
                                Bank Payment Receipt
                            </label>
                            <input
                                type="file"
                                accept="image/*"
                                className="w-full rounded border px-3 py-2"
                                onChange={(e) =>
                                    setData(
                                        'receipt',
                                        e.target.files?.[0] || null,
                                    )
                                }
                            />
                        </div>
                    )}
                </div>

                {/* ORDER SUMMARY */}
                <div className="space-y-4 rounded-xl bg-white p-6 shadow">
                    <h2 className="text-lg font-semibold">Order Summary</h2>

                    {order?.items?.map((item) => (
                        <div
                            key={item.id}
                            className="flex items-center justify-between gap-3 border-b py-2"
                        >
                            {/* LEFT: IMAGE + NAME */}
                            <div className="flex items-center gap-3">
                                <img
                                    src={
                                        item.product?.image
                                            ? `/storage/${item.product.image}`
                                            : '/default-product.png'
                                    }
                                    width={40}
                                    height={40}
                                    loading="lazy"
                                    className="h-10 w-10 rounded object-cover"
                                    alt={item.product?.name ?? 'Product'}
                                />

                                <div className="flex flex-col">
                                    <span className="text-sm font-medium">
                                        {item.product?.name}
                                    </span>
                                    <span className="text-xs text-gray-500">
                                        Qty: {item.quantity}
                                    </span>
                                </div>
                            </div>

                            {/* RIGHT: PRICE */}
                            <span className="text-sm font-semibold">
                                {formatPrice(getPrice(item) * item.quantity)}
                            </span>
                        </div>
                    ))}

                    <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                            <span>Subtotal</span>
                            <span>{formatPrice(subtotal)}</span>
                        </div>

                        <div className="flex justify-between">
                            <span>VAT</span>
                            <span>{formatPrice(vatAmount)}</span>
                        </div>

                        <div className="flex justify-between text-base font-bold">
                            <span>Grand Total</span>
                            <span>{formatPrice(grandTotal)}</span>
                        </div>
                    </div>

                    {/* PAYMENT */}
                    <div className="space-y-2">
                        <h3 className="font-medium">Payment Method</h3>

                        {(['bank'] as PaymentMethod[]).map((m) => (
                            <label key={m} className="flex gap-2">
                                <input
                                    type="radio"
                                    checked={payment === m}
                                    onChange={() => setPayment(m)}
                                />
                                {m.toUpperCase()}
                            </label>
                        ))}

                        {/* BANK QR IMAGE */}
                        {payment === 'bank' && (
                            <div className="mt-3 rounded border p-4 text-center">
                                {/* Bank Name */}
                                <p className="mb-2 text-base font-semibold md:text-lg">
                                    Global IME Bank
                                </p>

                                {/* QR Image */}
                                <img
                                    src="/bank.png"
                                    alt="Global IME Bank QR"
                                    className="mx-auto h-48 w-48 object-contain"
                                />

                                {/* Account Info */}
                                <div className="mt-3 space-y-1 text-xs text-gray-600 md:text-sm">
                                    <p>
                                        Bindabasini Krishi Company Private
                                        Limited
                                    </p>
                                    <p>
                                        <span className="font-medium">
                                            Terminal:
                                        </span>{' '}
                                        2222030020715376
                                    </p>
                                    <p>
                                        <span className="font-medium">
                                            Branch:
                                        </span>{' '}
                                        Tripureshwor Branch
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={loading || !order?.items?.length}
                        className="w-full rounded bg-green-600 py-3 text-white"
                        aria-label="pay"
                    >
                        {loading ? 'Processing...' : 'Place Order'}
                    </button>
                </div>
            </form>
        </>
    );
}
