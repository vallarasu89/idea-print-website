import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import {
  CheckCircle2,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  ArrowLeft,
  Calculator,
} from 'lucide-react';
import { apiRequest } from '../lib/api';
import type {
  ArtworkFile,
  FinishingOption,
  MaterialOption,
  PriceCalculationResult,
  Product,
} from '../types';
import { ArtworkUploader } from '../components/configurator/ArtworkUploader';
import { addToCart } from '../store/cartSlice';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [product, setProduct] = useState<Product | null>(null);
  const [materials, setMaterials] = useState<MaterialOption[]>([]);
  const [finishings, setFinishings] = useState<FinishingOption[]>([]);
  const [activeImage, setActiveImage] = useState(0);

  // Configurator state
  const [isCustomSize, setIsCustomSize] = useState(false);
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(0);
  const [customWidth, setCustomWidth] = useState(36);
  const [customHeight, setCustomHeight] = useState(72);
  const [materialCode, setMaterialCode] = useState('');
  const [selectedFinishings, setSelectedFinishings] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [productionSpeed, setProductionSpeed] = useState<'STANDARD' | 'EXPRESS' | 'RUSH'>('STANDARD');
  const [artwork, setArtwork] = useState<ArtworkFile | null>(null);
  const [pricing, setPricing] = useState<PriceCalculationResult | null>(null);

  useEffect(() => {
    Promise.all([
      apiRequest<Product>(`/products/${slug}`),
      apiRequest<MaterialOption[]>('/materials'),
      apiRequest<FinishingOption[]>('/finishings'),
    ])
      .then(([prod, mats, fins]) => {
        setProduct(prod);
        setMaterials(mats);
        setFinishings(fins);
        setQuantity(prod.minQuantity || 1);
        setMaterialCode(prod.allowedMaterials[0] || mats[0]?.code || '');
        if (prod.standardSizes[0]) {
          setCustomWidth(prod.standardSizes[0].widthIn);
          setCustomHeight(prod.standardSizes[0].heightIn);
        }
      })
      .catch(() => {});
  }, [slug]);

  const widthIn = isCustomSize
    ? customWidth
    : product?.standardSizes[selectedSizeIdx]?.widthIn || customWidth;
  const heightIn = isCustomSize
    ? customHeight
    : product?.standardSizes[selectedSizeIdx]?.heightIn || customHeight;

  useEffect(() => {
    if (!product || !materialCode) return;
    apiRequest<PriceCalculationResult>('/pricing/calculate', {
      method: 'POST',
      body: JSON.stringify({
        productId: product.id,
        widthIn: Math.max(1, widthIn),
        heightIn: Math.max(1, heightIn),
        isCustomSize,
        materialCode,
        finishingCodes: selectedFinishings,
        quantity: Math.max(1, quantity),
        productionSpeed,
      }),
    })
      .then(setPricing)
      .catch(() => {});
  }, [
    product,
    widthIn,
    heightIn,
    isCustomSize,
    materialCode,
    selectedFinishings,
    quantity,
    productionSpeed,
  ]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="text-ink-500">Loading product specifications...</p>
      </div>
    );
  }

  const availableMaterials = materials.filter(
    (m) => product.allowedMaterials.length === 0 || product.allowedMaterials.includes(m.code),
  );
  const availableFinishings = finishings.filter(
    (f) => product.allowedFinishings.length === 0 || product.allowedFinishings.includes(f.code),
  );

  const toggleFinishing = (code: string) => {
    setSelectedFinishings((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code],
    );
  };

  const handleAddToCart = () => {
    const mat = materials.find((m) => m.code === materialCode);
    const finNames = finishings
      .filter((f) => selectedFinishings.includes(f.code))
      .map((f) => f.name);
    const sizeLabel = isCustomSize
      ? `Custom ${widthIn}" x ${heightIn}"`
      : product.standardSizes[selectedSizeIdx]?.label || `${widthIn}" x ${heightIn}"`;

    dispatch(
      addToCart({
        id: `${product.id}-${Date.now()}`,
        productId: product.id,
        productName: product.name,
        productSlug: product.slug,
        productImage: product.images[0],
        sizeLabel,
        widthIn,
        heightIn,
        materialCode,
        materialName: mat?.name || materialCode,
        finishingCodes: selectedFinishings,
        finishingNames: finNames,
        quantity,
        productionSpeed,
        unitPrice: pricing?.unitPrice || product.basePrice,
        totalPrice: pricing?.subtotal || product.basePrice * quantity,
        artwork,
      }),
    );
  };

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/products"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-500 hover:text-brand-600 mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Print Catalog
        </Link>

        <div className="grid lg:grid-cols-12 gap-10">
          {/* Left: Gallery & Specs */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
              <img
                src={product.images[activeImage] || product.images[0]}
                alt={product.name}
                className="w-full aspect-[4/3] object-cover"
              />
            </div>

            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    className={`w-20 h-16 rounded-lg overflow-hidden border-2 ${
                      activeImage === i ? 'border-brand-600' : 'border-gray-200'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-4">
              <h2 className="font-display font-bold text-base text-ink-900">
                Technical Print Specifications
              </h2>
              <dl className="divide-y divide-gray-100 text-sm">
                <div className="py-2.5 flex justify-between">
                  <dt className="text-ink-500">SKU</dt>
                  <dd className="font-mono font-medium text-ink-900">{product.sku}</dd>
                </div>
                {product.specifications.map((spec) => (
                  <div key={spec.key} className="py-2.5 flex justify-between gap-4">
                    <dt className="text-ink-500">{spec.key}</dt>
                    <dd className="font-medium text-ink-900 text-right">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right: Interactive Configurator */}
          <div className="lg:col-span-7 bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 space-y-7">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
                  {product.categoryName}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink-700">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  {product.rating.toFixed(1)} ({product.reviewCount} reviews)
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-ink-900 mt-1">
                {product.name}
              </h1>
              <p className="text-sm text-ink-500 mt-2 leading-relaxed">{product.description}</p>
            </div>

            {/* Step: Dimensions */}
            <div className="space-y-3 pt-4 border-t border-gray-100">
              <div className="flex items-center justify-between">
                <label className="text-sm font-bold text-ink-900">1. Select Dimensions</label>
                <button
                  type="button"
                  onClick={() => setIsCustomSize(!isCustomSize)}
                  className="text-xs font-semibold text-brand-600 hover:underline"
                >
                  {isCustomSize ? 'Use Standard Sizes' : '+ Enter Custom Dimensions'}
                </button>
              </div>

              {!isCustomSize ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {product.standardSizes.map((sz, idx) => (
                    <button
                      key={sz.label}
                      type="button"
                      onClick={() => setSelectedSizeIdx(idx)}
                      className={`p-3 rounded-xl border text-left text-sm transition ${
                        selectedSizeIdx === idx
                          ? 'border-brand-600 bg-brand-50/70 text-brand-800 font-semibold'
                          : 'border-gray-200 hover:border-gray-300 text-ink-700'
                      }`}
                    >
                      {sz.label}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-xl border border-gray-200">
                  <div>
                    <label className="block text-xs font-semibold text-ink-700 mb-1">
                      Width (inches)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={600}
                      value={customWidth}
                      onChange={(e) => setCustomWidth(Number(e.target.value))}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-700 mb-1">
                      Height (inches)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={600}
                      value={customHeight}
                      onChange={(e) => setCustomHeight(Number(e.target.value))}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Step: Material */}
            <div className="space-y-3">
              <label className="block text-sm font-bold text-ink-900">2. Select Material</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {availableMaterials.map((mat) => (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => setMaterialCode(mat.code)}
                    className={`p-3.5 rounded-xl border text-left transition ${
                      materialCode === mat.code
                        ? 'border-brand-600 bg-brand-50/60'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-sm text-ink-900">{mat.name}</span>
                      <span className="text-xs font-mono text-brand-600">{mat.thickness}</span>
                    </div>
                    <p className="text-xs text-ink-500 mt-1">{mat.description}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step: Finishing */}
            <div className="space-y-3">
              <label className="block text-sm font-bold text-ink-900">
                3. Select Finishing Options
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {availableFinishings.map((fin) => {
                  const active = selectedFinishings.includes(fin.code);
                  return (
                    <button
                      key={fin.id}
                      type="button"
                      onClick={() => toggleFinishing(fin.code)}
                      className={`p-3 rounded-xl border text-left text-xs transition flex items-start gap-2.5 ${
                        active
                          ? 'border-brand-600 bg-brand-50/60 text-ink-900'
                          : 'border-gray-200 text-ink-700 hover:border-gray-300'
                      }`}
                    >
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          active ? 'text-brand-600' : 'text-gray-300'
                        }`}
                      />
                      <div>
                        <p className="font-semibold">{fin.name}</p>
                        <p className="text-ink-500 mt-0.5">
                          {fin.chargeAmount === 0
                            ? 'Included'
                            : `+$${fin.chargeAmount.toFixed(2)} (${fin.chargeType.toLowerCase()})`}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step: Quantity & Production Speed */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-ink-900 mb-2">4. Quantity</label>
                <input
                  type="number"
                  min={product.minQuantity}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(product.minQuantity, Number(e.target.value)))}
                  className="w-full px-4 py-2.5 text-sm font-mono font-semibold border border-gray-300 rounded-xl"
                />
                <span className="text-[11px] text-ink-500 mt-1 block">
                  Min order: {product.minQuantity} units
                </span>
              </div>
              <div>
                <label className="block text-sm font-bold text-ink-900 mb-2">
                  5. Production Speed
                </label>
                <select
                  value={productionSpeed}
                  onChange={(e) =>
                    setProductionSpeed(e.target.value as 'STANDARD' | 'EXPRESS' | 'RUSH')
                  }
                  className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-xl bg-white"
                >
                  <option value="STANDARD">Standard (3–5 Business Days)</option>
                  <option value="EXPRESS">Express (48 Hours • +{product.pricingRule?.expressSurchargePct || 35}%)</option>
                  <option value="RUSH">Same-Day / 24hr Rush (+{product.pricingRule?.rushSurchargePct || 60}%)</option>
                </select>
              </div>
            </div>

            {/* Step: Artwork Upload */}
            <div className="space-y-2">
              <label className="block text-sm font-bold text-ink-900">
                6. Upload Print-Ready Artwork
              </label>
              <ArtworkUploader artwork={artwork} onUploaded={setArtwork} />
            </div>

            {/* Live Price Breakdown */}
            <div className="bg-ink-900 text-white rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-white/15 pb-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-200">
                  <Calculator className="w-4 h-4" /> Backend-Verified Price Calculation
                </div>
                {pricing && pricing.discountPct > 0 && (
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold">
                    {pricing.discountPct}% Volume Discount Applied
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                <div>
                  <span className="text-gray-400 block">Print Area</span>
                  <span className="font-mono font-semibold text-sm">
                    {pricing?.areaSqFt.toFixed(2) || '0.00'} sq.ft
                  </span>
                </div>
                <div>
                  <span className="text-gray-400 block">Unit Price</span>
                  <span className="font-mono font-semibold text-sm">
                    ${pricing?.unitPrice.toFixed(2) || product.basePrice.toFixed(2)}
                  </span>
                </div>
                <div>
                  <span className="text-gray-400 block">Finishing</span>
                  <span className="font-mono font-semibold text-sm">
                    ${pricing?.finishingCharge.toFixed(2) || '0.00'}
                  </span>
                </div>
                <div>
                  <span className="text-gray-400 block">Subtotal</span>
                  <span className="font-display font-bold text-xl text-white">
                    ${pricing?.subtotal.toFixed(2) || (product.basePrice * quantity).toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="flex-1 py-3.5 px-6 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm flex items-center justify-center gap-2 transition"
                >
                  <ShoppingBag className="w-4 h-4" /> Add Configured Print to Cart
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="py-3.5 px-5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm transition"
                >
                  Request Custom Quote
                </button>
              </div>

              <div className="flex flex-wrap gap-4 text-[11px] text-gray-300 pt-1">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Free Prepress Check
                </span>
                <span className="flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-blue-300" /> Commercial Freight Available
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
