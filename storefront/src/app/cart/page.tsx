"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { capture } from "@/lib/analytics";
import { useCart, getAvailableItems, type CartItem } from "@/context/CartContext";
import { gtmViewCart, gtmBeginCheckout } from "@/lib/gtm";
import { formatPrice } from "@/lib/shopify";
import { beforeChristmasLastOrder } from "@/config/promo";
import {
  DELIVERY_CONFIG,
  qualifiesForFreeDelivery,
  calculateDeliveryCost,
  amountToFreeDelivery,
} from "@/config/delivery";
import siteConfig from "@/config/site.json";
import { PROMISES } from "@/config/promises";

// Shown under the checkout button when /api/checkout fails. The retry copy
// covers Shopify being unreachable; the item copy covers a cartCreate user
// error (e.g. a variant that went out of stock between cart and checkout).
const CHECKOUT_RETRY_MESSAGE =
  "We couldn't connect to checkout just now. Please try again in a moment.";
const CHECKOUT_ITEM_MESSAGE =
  "One of the items in your cart couldn't be added to checkout. Please review your cart and try again.";

export default function CartPage() {
  const {
    items,
    itemCount,
    subtotal,
    bundleSavings,
    currencyCode,
    isHydrated,
    updateQuantity,
    removeItem,
  } = useCart();

  const lineTotal = (item: CartItem) =>
    item.price * item.quantity - (bundleSavings.get(item.variantId)?.amount ?? 0);

  const totalDiscount = getAvailableItems(items).reduce((sum, item) => {
    const saleSaving =
      item.compareAtPrice && item.compareAtPrice > item.price
        ? (item.compareAtPrice - item.price) * item.quantity
        : 0;
    return sum + saleSaving + (bundleSavings.get(item.variantId)?.amount ?? 0);
  }, 0);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [claimCourse, setClaimCourse] = useState(false);
  const viewCartFired = useRef(false);

  const giveaway = siteConfig.giveaway?.inspireAfricaCourse;
  const showCourseGiveaway = giveaway?.enabled && subtotal >= (giveaway?.threshold ?? Infinity);

  const availableItems = getAvailableItems(items);
  const allDigital = availableItems.length > 0 && availableItems.every((item) => item.digital);
  const physicalSubtotal = availableItems
    .filter((item) => !item.digital)
    .reduce((sum, item) => sum + lineTotal(item), 0);
  const deliveryCost = allDigital ? 0 : calculateDeliveryCost(physicalSubtotal);
  // Christmas order-by reminder: only for carts with something to deliver, and
  // not when an item is on back-order (7-14 days), which wouldn't make it.
  const physicalItems = availableItems.filter((item) => !item.digital);
  const showChristmasOrderBy =
    beforeChristmasLastOrder() &&
    physicalItems.length > 0 &&
    !physicalItems.some((item) => item.currentlyNotInStock);

  // Reset the checkout button if the user returns via the browser's bfcache
  // (e.g. clicking back from Shopify checkout) — otherwise it stays stuck on
  // "Redirecting to Checkout..."
  useEffect(() => {
    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        setIsCheckingOut(false);
      }
    };
    window.addEventListener("pageshow", handlePageShow);
    return () => window.removeEventListener("pageshow", handlePageShow);
  }, []);

  useEffect(() => {
    if (isHydrated && items.length > 0 && !viewCartFired.current) {
      viewCartFired.current = true;
      const available = getAvailableItems(items);
      gtmViewCart(
        available.map((item, index) => ({
          item_id: item.handle,
          item_name: item.title,
          price: item.price,
          currency: item.currencyCode,
          quantity: item.quantity,
          index,
        })),
        subtotal,
        currencyCode,
      );
      capture("cart_viewed", {
        item_count: available.length,
        subtotal,
        currency_code: currencyCode,
        qualifies_for_free_delivery: qualifiesForFreeDelivery(subtotal),
        product_handles: available.map((item) => item.handle),
      });
    }
  }, [isHydrated, items, subtotal, currencyCode]);

  // Sort items: available first, then unavailable
  const sortedItems = [...items].sort((a, b) => {
    const aUnavailable = a.available === false ? 1 : 0;
    const bUnavailable = b.available === false ? 1 : 0;
    return aUnavailable - bUnavailable;
  });

  const handleCheckout = async () => {
    const available = getAvailableItems(items);
    if (available.length === 0) return;

    capture("checkout_initiated", {
      item_count: available.length,
      subtotal,
      currency_code: currencyCode,
      qualifies_for_free_delivery: qualifiesForFreeDelivery(subtotal),
      product_handles: available.map((item) => item.handle),
      $value: subtotal,
    });

    gtmBeginCheckout(
      available.map((item, index) => ({
        item_id: item.handle,
        item_name: item.title,
        price: item.price,
        currency: item.currencyCode,
        quantity: item.quantity,
        index,
      })),
      subtotal,
      currencyCode,
    );
    setCheckoutError(null);
    setIsCheckingOut(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lines: available.map((item) => ({
            variantId: item.variantId,
            quantity: item.quantity,
            handle: item.handle,
          })),
          claimCourse: showCourseGiveaway && claimCourse,
        }),
      });
      const data = await res.json();
      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
      } else {
        console.error("Checkout error:", data.error);
        capture("checkout_failed", { status: res.status, reason: data.error });
        setCheckoutError(res.status === 400 ? CHECKOUT_ITEM_MESSAGE : CHECKOUT_RETRY_MESSAGE);
        setIsCheckingOut(false);
      }
    } catch (e) {
      // Network failure, or a non-JSON body from an unhandled server error.
      console.error("Checkout failed:", e);
      capture("checkout_failed", { status: "network" });
      setCheckoutError(CHECKOUT_RETRY_MESSAGE);
      setIsCheckingOut(false);
    }
  };

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex text-sm text-gray-500">
            <Link href="/" className="hover:text-cs-orange">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-navy font-medium">Your Shopping Cart</span>
          </nav>
        </div>
      </div>

      {/* Cart Content */}
      <section className="py-8 pb-24 lg:pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-semibold text-navy mb-6">Your Shopping Cart</h1>

          {!isHydrated ? (
            /* Loading State */
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg
                  className="animate-spin h-10 w-10 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
              </div>
              <p className="text-gray-500">Loading your cart...</p>
            </div>
          ) : items.length === 0 ? (
            /* Empty Cart State */
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg
                  className="w-12 h-12 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"
                  />
                </svg>
              </div>
              <h2 className="text-xl font-medium text-gray-900 mb-2">
                Your cart is currently empty.
              </h2>
              <p className="text-gray-600 mb-8">
                Continue browsing{" "}
                <Link href="/shop" className="text-cs-orange hover:underline">
                  here
                </Link>
                .
              </p>
              <Link
                href="/shop"
                className="inline-flex items-center px-6 py-3 bg-navy hover:bg-navy/90 text-white rounded-lg font-semibold transition-colors"
              >
                Continue Shopping
                <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </Link>
            </div>
          ) : (
            /* Cart with Items */
            <div className="lg:grid lg:grid-cols-12 lg:gap-12">
              {/* Cart Items — first in DOM so products appear above summary on mobile */}
              <div className="lg:col-span-8">
                {/* Table Header */}
                <div className="hidden md:grid md:grid-cols-12 gap-4 pb-4 border-b border-gray-200 text-sm font-medium text-gray-500">
                  <div className="col-span-6">Product</div>
                  <div className="col-span-2 text-center">Price</div>
                  <div className="col-span-2 text-center">Quantity</div>
                  <div className="col-span-2 text-right">Total</div>
                </div>

                {/* Cart Items List */}
                <div className="divide-y divide-gray-200">
                  {sortedItems.map((item) => {
                    const isUnavailable = item.available === false;
                    const onSale =
                      !isUnavailable && !!item.compareAtPrice && item.compareAtPrice > item.price;
                    const handleRemove = () => {
                      capture("product_removed_from_cart", {
                        product_handle: item.handle,
                        product_title: item.title,
                        price: item.price,
                        currency_code: item.currencyCode,
                        quantity: item.quantity,
                      });
                      removeItem(item.variantId);
                    };
                    const changeQuantity = (delta: 1 | -1) => {
                      capture("cart_quantity_changed", {
                        product_handle: item.handle,
                        product_title: item.title,
                        previous_quantity: item.quantity,
                        new_quantity: item.quantity + delta,
                        direction: delta > 0 ? "increase" : "decrease",
                      });
                      updateQuantity(item.variantId, item.quantity + delta);
                    };
                    const trashIcon = (
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                        />
                      </svg>
                    );
                    // Mobile buttons are slightly narrower so the stepper, bin and
                    // line total fit in the column beside the image.
                    const stepperButton = "w-9 md:w-11 h-10 md:h-11";
                    const stepper = isUnavailable ? null : (
                      <div className="flex items-center border rounded-lg">
                        <button
                          onClick={() => changeQuantity(-1)}
                          disabled={item.quantity <= 1}
                          className={`${stepperButton} flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors`}
                          aria-label="Decrease quantity"
                        >
                          <svg
                            className="w-3 h-3"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M20 12H4"
                            />
                          </svg>
                        </button>
                        <span className="w-8 md:w-10 text-center text-sm font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => changeQuantity(1)}
                          className={`${stepperButton} flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors`}
                          aria-label="Increase quantity"
                        >
                          <svg
                            className="w-3 h-3"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 4v16m8-8H4"
                            />
                          </svg>
                        </button>
                      </div>
                    );
                    const bundleSaving = isUnavailable
                      ? undefined
                      : bundleSavings.get(item.variantId);
                    const lineTotalEl = (
                      <span
                        className={
                          isUnavailable ? "text-gray-400 line-through" : "font-semibold text-navy"
                        }
                      >
                        {formatPrice(
                          isUnavailable ? item.price * item.quantity : lineTotal(item),
                          item.currencyCode,
                          { showCents: true },
                        )}
                      </span>
                    );
                    return (
                      <div
                        key={item.variantId}
                        className={`py-6 grid grid-cols-[5rem_minmax(0,1fr)] gap-x-4 gap-y-3 md:gap-4 md:grid-cols-12 md:items-center${isUnavailable ? " opacity-50" : ""}`}
                      >
                        {/* Product Image & Info */}
                        <div className="contents md:col-span-6 md:flex md:items-center md:gap-4">
                          <Link
                            href={`/product/${item.handle}`}
                            className="flex-shrink-0 w-20 h-20 row-span-2 max-[389px]:row-span-1 bg-gray-100 rounded-lg overflow-hidden"
                          >
                            {item.image ? (
                              <Image
                                src={item.image}
                                alt={item.title}
                                width={80}
                                height={80}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <svg
                                  className="w-8 h-8 text-gray-300"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={1.5}
                                    d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                                  />
                                </svg>
                              </div>
                            )}
                          </Link>
                          <div className="flex-1 min-w-0">
                            <Link
                              href={`/product/${item.handle}`}
                              className="text-navy font-medium hover:text-cs-orange transition-colors line-clamp-2"
                            >
                              {item.title}
                            </Link>
                            <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                              {/* Unit price on mobile (desktop has its own Price column) */}
                              <span className="md:hidden text-sm">
                                {onSale && (
                                  <span className="text-gray-400 line-through mr-1">
                                    {formatPrice(item.compareAtPrice!, item.currencyCode, {
                                      showCents: true,
                                    })}
                                  </span>
                                )}
                                <span
                                  className={
                                    onSale
                                      ? "text-cs-red font-medium"
                                      : isUnavailable
                                        ? "text-gray-400 line-through"
                                        : "text-gray-700"
                                  }
                                >
                                  {formatPrice(item.price, item.currencyCode, { showCents: true })}
                                </span>
                              </span>
                              {isUnavailable ? (
                                <span className="inline-flex items-center gap-1 text-xs text-cs-red">
                                  <span className="w-1.5 h-1.5 rounded-full bg-cs-red" />
                                  Out of Stock — excluded from order
                                </span>
                              ) : item.digital ? (
                                <span className="inline-flex items-center gap-1 text-xs text-cs-green">
                                  <span className="w-1.5 h-1.5 rounded-full bg-cs-green" />
                                  Online Course
                                </span>
                              ) : item.currentlyNotInStock ? (
                                <span className="inline-flex items-center gap-1 text-xs text-cs-orange">
                                  <span className="w-1.5 h-1.5 rounded-full bg-cs-orange" />
                                  Delivery in {siteConfig.leadTime.estimatedDays}
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 text-xs text-cs-green">
                                  <span className="w-1.5 h-1.5 rounded-full bg-cs-green" />
                                  In Stock
                                </span>
                              )}
                            </div>
                            {bundleSaving && (
                              <p className="mt-1 text-xs font-medium text-cs-red">
                                {bundleSaving.units === item.quantity
                                  ? "Bundle saving"
                                  : `Bundle saving on ${bundleSaving.units} of ${item.quantity}`}
                                : -
                                {formatPrice(bundleSaving.amount, item.currencyCode, {
                                  showCents: true,
                                })}
                              </p>
                            )}

                            {/* Desktop: text Remove link under the status */}
                            <button
                              onClick={handleRemove}
                              className="hidden md:flex mt-1 text-sm text-gray-500 hover:text-cs-red transition-colors items-center gap-1"
                            >
                              {trashIcon}
                              Remove
                            </button>
                          </div>
                        </div>

                        {/* Mobile: stepper + bin on the left, line total on the right.
                            Sits in the column beside the image, or spans the full row on
                            narrow phones where the column is too tight. */}
                        <div className="md:hidden col-start-2 max-[389px]:col-span-2 max-[389px]:col-start-1 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                          <div className="flex items-center gap-1">
                            {stepper}
                            <button
                              onClick={handleRemove}
                              className="w-10 h-10 flex items-center justify-center rounded-lg text-gray-500 hover:text-cs-red hover:bg-gray-100 transition-colors"
                              aria-label={`Remove ${item.title}`}
                            >
                              {trashIcon}
                            </button>
                          </div>
                          <span className="ml-auto">{lineTotalEl}</span>
                        </div>

                        {/* Price (desktop) */}
                        <div className="hidden md:block md:col-span-2 text-center">
                          {onSale ? (
                            <span className="flex flex-col items-center gap-0.5">
                              <span className="text-gray-400 line-through text-sm">
                                {formatPrice(item.compareAtPrice!, item.currencyCode, {
                                  showCents: true,
                                })}
                              </span>
                              <span className="text-cs-red font-medium">
                                {formatPrice(item.price, item.currencyCode, { showCents: true })}
                              </span>
                            </span>
                          ) : (
                            <span
                              className={
                                isUnavailable ? "text-gray-400 line-through" : "text-gray-700"
                              }
                            >
                              {formatPrice(item.price, item.currencyCode, { showCents: true })}
                            </span>
                          )}
                        </div>

                        {/* Quantity (desktop) */}
                        <div className="hidden md:flex md:col-span-2 justify-center">
                          {stepper ?? <span className="text-sm text-gray-400">—</span>}
                        </div>

                        {/* Line Total (desktop) */}
                        <div className="hidden md:block md:col-span-2 text-right">
                          {lineTotalEl}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Cart Summary — second in DOM, below items on mobile; right column on desktop */}
              <div className="lg:col-span-4 mt-6 lg:mt-0">
                <div className="bg-gray-50 rounded-2xl p-6 sticky top-24">
                  <h2 className="text-lg font-semibold text-navy mb-4">Order Summary</h2>

                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-gray-600">
                      <span>Subtotal ({itemCount} items)</span>
                      <span>
                        {formatPrice(subtotal + totalDiscount, currencyCode, { showCents: true })}
                      </span>
                    </div>
                    {totalDiscount > 0 && (
                      <div className="flex justify-between text-cs-red">
                        <span>Discount</span>
                        <span>
                          -{formatPrice(totalDiscount, currencyCode, { showCents: true })}
                        </span>
                      </div>
                    )}
                    {allDigital ? (
                      <div className="flex justify-between text-gray-600">
                        <span>Delivery</span>
                        <span className="text-cs-green font-semibold">Not required</span>
                      </div>
                    ) : (
                      <>
                        <div className="flex justify-between text-gray-600">
                          <span className="flex items-center gap-1">
                            Delivery
                            <span className="relative group">
                              <svg
                                className="w-4 h-4 text-gray-400 cursor-help"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                              </svg>
                              <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-navy text-white text-xs rounded-lg whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                                We dispatch your order today, or tomorrow if placed after 3PM.
                                <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-navy"></span>
                              </span>
                            </span>
                          </span>
                          {qualifiesForFreeDelivery(physicalSubtotal) ? (
                            <span className="text-cs-green font-semibold">FREE</span>
                          ) : (
                            <span>
                              {formatPrice(DELIVERY_CONFIG.standardDeliveryCost, currencyCode, {
                                showCents: true,
                              })}
                            </span>
                          )}
                        </div>
                        {!qualifiesForFreeDelivery(physicalSubtotal) && physicalSubtotal > 0 && (
                          <p className="text-xs text-cs-orange">
                            Add{" "}
                            {formatPrice(amountToFreeDelivery(physicalSubtotal), currencyCode, {
                              showCents: true,
                            })}{" "}
                            more for FREE delivery!
                          </p>
                        )}
                        {showChristmasOrderBy && (
                          <p className="flex items-center gap-1.5 text-xs font-medium text-navy">
                            <svg
                              className="h-4 w-4 shrink-0 text-cs-red"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={2}
                              aria-hidden="true"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 8v13m0-13V6a2 2 0 1 1 2 2h-2Zm0 0V5.5A2.5 2.5 0 1 0 9.5 8H12Zm-7 4h14M5 12a2 2 0 1 1 0-4h14a2 2 0 1 1 0 4M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"
                              />
                            </svg>
                            Last orders on the 17th for Christmas delivery.
                          </p>
                        )}
                      </>
                    )}
                  </div>

                  <div className="border-t pt-4 mb-6">
                    <div className="flex justify-between text-lg font-semibold text-navy">
                      <span>Total</span>
                      <span>
                        {formatPrice(subtotal + deliveryCost, currencyCode, {
                          showCents: true,
                        })}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">VAT included.</p>
                  </div>

                  {/* Inspire Africa Course Giveaway */}
                  {showCourseGiveaway && (
                    <div className="mb-4 p-4 bg-purple-50 border border-purple-200 rounded-xl">
                      <p className="text-xs font-semibold text-purple-700 uppercase tracking-wide mb-1">
                        Educator Giveaway — Limited Spots
                      </p>
                      <p className="text-sm text-gray-700 mb-3">
                        Are you a teacher or school educator? Claim your free online teaching course{" "}
                        <em>How to get started: Coding &amp; Robotics</em> with your order.
                      </p>
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={claimCourse}
                          onChange={(e) => setClaimCourse(e.target.checked)}
                          className="mt-0.5 h-4 w-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500 cursor-pointer"
                        />
                        <span className="text-sm font-medium text-navy leading-snug">
                          Yes, I am an educator — claim my free Inspire Africa course
                        </span>
                      </label>
                    </div>
                  )}

                  {/* Checkout Button — hidden on mobile (sticky bar handles it) */}
                  <button
                    onClick={handleCheckout}
                    disabled={isCheckingOut || itemCount === 0}
                    className="hidden lg:flex w-full py-4 bg-cs-orange hover:bg-cs-orange/90 text-white font-semibold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors items-center justify-center gap-2"
                  >
                    {isCheckingOut ? (
                      <>
                        <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                          />
                        </svg>
                        Redirecting to Checkout...
                      </>
                    ) : (
                      <>
                        {checkoutError ? "Try Again" : "Proceed to Checkout"}
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17 8l4 4m0 0l-4 4m4-4H3"
                          />
                        </svg>
                      </>
                    )}
                  </button>

                  {checkoutError && (
                    <div
                      role="alert"
                      className="hidden lg:block mt-3 rounded-lg border border-cs-red/30 bg-red-50 px-4 py-3 text-sm text-navy"
                    >
                      {checkoutError}{" "}
                      <Link href="/contact" className="font-medium underline hover:text-cs-orange">
                        Get in touch
                      </Link>{" "}
                      if it keeps happening and we&apos;ll sort it out.
                    </div>
                  )}

                  {/* Continue Shopping */}
                  <Link
                    href="/shop"
                    className="hidden lg:flex w-full mt-3 py-3 border border-navy text-navy font-medium rounded-lg hover:bg-navy hover:text-white transition-colors items-center justify-center gap-2"
                  >
                    Continue Shopping
                  </Link>

                  {/* Trust promises + security reassurance */}
                  <div className="mt-4 lg:mt-6 pt-6 border-t border-gray-200">
                    <ul className="space-y-2.5">
                      {PROMISES.map((promise) => (
                        <li key={promise} className="flex items-center gap-2 text-sm text-gray-600">
                          <svg
                            className="w-5 h-5 text-cs-green flex-shrink-0"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={1.5}
                              d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
                            />
                          </svg>
                          <span>{promise}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <div className="flex items-center gap-2 text-sm">
                        <svg
                          className="w-5 h-5 text-cs-green flex-shrink-0"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
                          />
                        </svg>
                        <span>
                          <span className="font-medium text-navy">Secure Checkout</span>
                          <span className="text-gray-500">
                            {" "}
                            &middot; Protected by Stitch Payments
                          </span>
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 mt-3 ml-7">
                        {[
                          "Mastercard",
                          "Visa",
                          "Apple Pay",
                          "Google Pay",
                          "Capitec Pay",
                          "Buy Now Pay Later",
                        ].map((method) => (
                          <span
                            key={method}
                            className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded"
                          >
                            {method}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
      {/* Mobile sticky checkout bar — hidden on desktop */}
      {isHydrated && availableItems.length > 0 && (
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-white border-t border-gray-200 shadow-lg px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs text-gray-500">Total</p>
              <p className="text-lg font-bold text-navy">
                {formatPrice(subtotal + deliveryCost, currencyCode, { showCents: true })}
              </p>
            </div>
            <button
              onClick={handleCheckout}
              disabled={isCheckingOut}
              className="flex-1 max-w-xs py-3.5 bg-cs-orange hover:bg-cs-orange/90 text-white font-semibold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
            >
              {isCheckingOut ? (
                <>
                  <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Redirecting...
                </>
              ) : (
                <>
                  Proceed to Checkout
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </>
              )}
            </button>
          </div>
          {checkoutError && <p className="text-xs text-cs-red mt-2 text-center">{checkoutError}</p>}
        </div>
      )}
    </>
  );
}
