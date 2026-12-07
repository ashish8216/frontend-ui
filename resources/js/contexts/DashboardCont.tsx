import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { faShoppingBag, faHeart, faClock, faEye } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { usePage } from '@inertiajs/react';
import { useState } from 'react';
import React from 'react';
import { formatPrice } from '@/lib/price';
import type { Order, OrderItem, Product, PageProps, UserRole } from '@/types';

type OrderItemWithPrices = OrderItem & Partial<Record<keyof Product, number>>;

export default function DashboardCont() {
    const { auth, totalOrders, pendingOrders, wishlistCount, orders } = usePage<
        PageProps & {
            totalOrders: number;
            pendingOrders: number;
            wishlistCount: number;
            orders: Order[];
        }
    >().props;

    const rolePriceMap: Record<UserRole, keyof Product> = {
        mrp: 'mrp_price',
        retailer: 'retailer_price',
        dealer: 'dealer_price',
        shareholder: 'share_holder_price',
        provincedealer: 'province_dealer_price',
    };

    const getItemPrice = (item: OrderItem): number => {
        const product = item.product;

        if (!product) {
            return 0;
        }

        const role: UserRole = (auth.user?.business_role as UserRole) || 'mrp';

        const priceKey = rolePriceMap[role] ?? 'mrp_price';

        const extendedItem = item as OrderItemWithPrices;

        return Number(extendedItem[priceKey] ?? product[priceKey] ?? 0);
    };

    const [expandedOrders, setExpandedOrders] = useState<number[]>([]);

    const toggleOrder = (orderId: number) => {
        setExpandedOrders((prev) =>
            prev.includes(orderId)
                ? prev.filter((id) => id !== orderId)
                : [...prev, orderId],
        );
    };

    // ✅ VAT CALCULATION (NEW CLEAN LOGIC)
    const calculateVat = (order: Order) => {
        return order.items.reduce((total, item) => {
            const product = item.product;

            if (!product) {
                return total;
            }

            const price = getItemPrice(item);
            const qty = Number(item.quantity ?? 0);
            const lineTotal = price * qty;

            if (product.vat_rate > 0) {
                return total + lineTotal * product.vat_rate;
            }

            return total;
        }, 0);
    };

    return (
        <>
            {/* STATS */}
            <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                <StatCard
                    title="Total Orders"
                    value={totalOrders}
                    icon={faShoppingBag}
                    color="green"
                />
                <StatCard
                    title="Wishlist Items"
                    value={wishlistCount}
                    icon={faHeart}
                    color="blue"
                />
                <StatCard
                    title="Pending Orders"
                    value={pendingOrders}
                    icon={faClock}
                    color="yellow"
                />
            </div>

            {/* ORDERS TABLE */}
            <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="p-3 text-left">Order</th>
                            <th className="p-3 text-left">Date</th>
                            <th className="p-3 text-left">Product</th>
                            <th className="p-3 text-center">Code</th>
                            <th className="p-3 text-center">Carton</th>
                            <th className="p-3 text-center">Qty</th>
                            <th className="p-3 text-center">Price</th>
                            <th className="p-3 text-center">Total</th>
                            <th className="p-3 text-center">Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {orders.length > 0 ? (
                            orders.map((order) => {
                                const subtotal = Number(
                                    order.total_amount ?? 0,
                                );

                                const vat = calculateVat(order);

                                const grandTotal = subtotal + vat;

                                const isExpanded = expandedOrders.includes(
                                    order.id,
                                );

                                return (
                                    <React.Fragment key={order.id}>
                                        {/* MAIN ROW */}
                                        <tr className="border-t hover:bg-gray-50">
                                            <td className="p-3 font-medium">
                                                #{order.id}
                                            </td>

                                            <td className="p-3">
                                                {order.created_at
                                                    ? new Date(
                                                        order.created_at,
                                                    ).toLocaleDateString()
                                                    : 'N/A'}
                                            </td>

                                            <td className="p-3">
                                                {order.items[0]?.product
                                                    ?.name ?? 'Deleted Product'}
                                            </td>

                                            <td className="p-3 text-center">
                                                {order.items[0]?.product
                                                    ?.code ?? 'N/A'}
                                            </td>

                                            <td className="p-3 text-center">
                                                {Number(
                                                    order.items[0]?.product
                                                        ?.carton_quantity_to_piece ??
                                                    1,
                                                )}
                                            </td>

                                            <td className="p-3 text-center">
                                                {order.items[0]?.quantity ?? 0}
                                            </td>

                                            <td className="p-3 text-center">
                                                {formatPrice(
                                                    getItemPrice(
                                                        order.items[0],
                                                    ),
                                                )}
                                            </td>

                                            {/* VAT BREAKDOWN */}
                                            <td className="p-3 text-center">
                                                <div className="text-sm">
                                                    <div>
                                                        Sub:{' '}
                                                        {formatPrice(subtotal)}
                                                    </div>

                                                    <div className="text-gray-500">
                                                        VAT: {formatPrice(vat)}
                                                    </div>

                                                    <div className="font-semibold">
                                                        {formatPrice(
                                                            grandTotal,
                                                        )}
                                                    </div>
                                                </div>
                                            </td>

                                            <td
                                                className="cursor-pointer p-3 text-center"
                                                onClick={() =>
                                                    toggleOrder(order.id)
                                                }
                                            >
                                                <FontAwesomeIcon
                                                    icon={faEye}
                                                    className="text-blue-500 hover:text-blue-700"
                                                />
                                            </td>
                                        </tr>

                                        {/* EXPANDED ITEMS */}
                                        {isExpanded &&
                                            order.items.map((item) => {
                                                const product = item.product;
                                                const price =
                                                    getItemPrice(item);
                                                const qty = Number(
                                                    item.quantity ?? 0,
                                                );
                                                const total = price * qty;

                                                return (
                                                    <tr
                                                        key={item.id}
                                                        className="bg-gray-50 text-sm"
                                                    >
                                                        <td
                                                            className="p-3 pl-8 font-medium"
                                                            colSpan={2}
                                                        >
                                                            <div className="flex items-center gap-3">
                                                                <img
                                                                    src={
                                                                        product?.image
                                                                            ? `/storage/${product.image}`
                                                                            : '/default-product.png'
                                                                    }
                                                                    width={48}
                                                                    height={48}
                                                                    loading="lazy"
                                                                    className="h-12 w-12 rounded object-cover"
                                                                    alt="product"
                                                                />

                                                                <span className="font-medium">
                                                                    {product?.name ??
                                                                        'Deleted Product'}
                                                                </span>
                                                            </div>
                                                        </td>

                                                        <td className="p-3 text-center">
                                                            {product?.code ??
                                                                'N/A'}
                                                        </td>

                                                        <td className="p-3 text-center">
                                                            {Number(
                                                                product?.carton_quantity_to_piece ??
                                                                1,
                                                            )}
                                                        </td>

                                                        <td className="p-3 text-center">
                                                            {qty}
                                                        </td>

                                                        <td className="p-3 text-center">
                                                            {formatPrice(price)}
                                                        </td>

                                                        <td className="p-3 text-center font-semibold">
                                                            {formatPrice(total)}
                                                        </td>

                                                        <td colSpan={2}></td>
                                                    </tr>
                                                );
                                            })}
                                    </React.Fragment>
                                );
                            })
                        ) : (
                            <tr>
                                <td
                                    colSpan={9}
                                    className="p-6 text-center text-gray-500"
                                >
                                    No orders found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </>
    );
}

/* ================= STAT CARD ================= */

function StatCard({
    title,
    value,
    icon,
    color,
}: {
    title: string;
    value: number;
    icon: IconDefinition;
    color: string;
}) {
    const colorClasses: Record<string, string> = {
        green: 'border-green-500 text-green-600',
        blue: 'border-blue-500 text-blue-600',
        yellow: 'border-yellow-500 text-yellow-600',
    };

    const classes = colorClasses[color] || '';

    return (
        <div
            className={`rounded-xl border-l-4 ${classes} bg-white p-6 shadow-sm`}
        >
            <div className="flex justify-between">
                <div>
                    <p className="text-sm text-gray-500">{title}</p>
                    <p className="text-2xl font-bold">{value}</p>
                </div>

                <FontAwesomeIcon
                    icon={icon}
                    className={`text-4xl ${classes.split(' ')[1]}`}
                />
            </div>
        </div>
    );
}
